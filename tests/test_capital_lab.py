"""Unit tests for two-way fixed effects, quadrant classification, displacement netting, and ROI."""

from __future__ import annotations

import unittest

from capital_lab.attribution import fit_two_way_fixed_effects
from capital_lab.economics import CABINET_CAPEX, compute_net_zone_uplift, evaluate_capital_methods
from capital_lab.simulator import FloorDataset, Observation, UnitSpec, simulate_floor


class CapitalAttributionLabTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.dataset = simulate_floor(seed=2203)
        cls.model = fit_two_way_fixed_effects(cls.dataset)
        cls.sim = evaluate_capital_methods(cls.dataset)

    def test_simulator_shape_and_connectedness(self) -> None:
        self.assertEqual(len(self.dataset.units), 120)
        self.assertEqual(len(self.dataset.observations), 120 * 26)
        self.assertEqual(len(self.dataset.true_title_effects), 15)
        self.assertEqual(len(self.dataset.true_zone_effects), 12)

    def test_fixed_effects_solver_converges_cleanly(self) -> None:
        self.assertLess(self.model.max_delta, 1e-8)
        self.assertGreater(self.model.r_squared, 0.90)

    def test_fixed_effects_recovers_ground_truth_title_and_zone_effects(self) -> None:
        self.assertGreater(self.model.title_correlation, 0.90)
        self.assertGreater(self.model.zone_correlation, 0.90)

    def test_centered_fixed_effects_have_zero_mean(self) -> None:
        self.assertAlmostEqual(sum(self.model.title_effects.values()), 0.0, places=1)
        self.assertAlmostEqual(sum(self.model.zone_effects.values()), 0.0, places=1)
        self.assertAlmostEqual(sum(self.model.week_effects.values()), 0.0, places=1)

    def test_all_four_diagnostic_quadrants_are_populated(self) -> None:
        for quad in ("RETAIN_EXPAND", "MOVE_TEST", "RECONFIGURE_REPLACE", "TEST_BEFORE_REPLACE"):
            self.assertGreater(self.model.quadrant_counts[quad], 10)
        self.assertEqual(sum(self.model.quadrant_counts.values()), 120)

    def test_quadrant_classification_matches_ground_truth_archetypes(self) -> None:
        unit_true = {u.unit_id: u for u in self.dataset.units}
        exact = sum(
            1 for d in self.model.unit_diagnostics if d.quadrant == unit_true[d.unit_id].true_quadrant
        )
        # Should classify >=90% of units identically to true quadrant
        self.assertGreaterEqual(exact, 108)

    def test_displacement_netting_reduces_gross_machine_uplift(self) -> None:
        gross = 100_000.0
        net = compute_net_zone_uplift(gross, 0.45)
        self.assertLess(net, gross)
        self.assertAlmostEqual(net, 55_000.0, places=2)

    def test_zero_displacement_equals_gross_uplift(self) -> None:
        self.assertAlmostEqual(compute_net_zone_uplift(50_000.0, 0.0), 50_000.0, places=2)

    def test_naive_method_experiences_45pct_displacement_leakage(self) -> None:
        naive = self.sim.naive_bottom_10pct
        self.assertEqual(naive.replacements, 12)
        self.assertAlmostEqual(naive.total_capex, 12 * CABINET_CAPEX, places=2)
        self.assertAlmostEqual(
            naive.net_floor_contribution_annual + naive.displacement_leakage_annual,
            naive.gross_machine_uplift_annual,
            places=1,
        )
        self.assertAlmostEqual(
            naive.displacement_leakage_annual / naive.gross_machine_uplift_annual,
            0.45,
            places=3,
        )

    def test_attributed_method_delivers_higher_roi_and_lower_capex_than_naive(self) -> None:
        self.assertGreater(self.sim.attributed_method.capital_roi_pct, self.sim.naive_bottom_10pct.capital_roi_pct)
        self.assertGreater(self.sim.roi_advantage_pct_pts, 100.0)
        self.assertGreater(self.sim.capex_saved, 150_000.0)
        self.assertLess(self.sim.attributed_method.payback_weeks, self.sim.naive_bottom_10pct.payback_weeks)

    def test_attributed_method_captures_positive_net_floor_gain_after_capex(self) -> None:
        self.assertGreater(self.sim.attributed_method.net_gain_after_capex, 0.0)
        self.assertGreater(self.sim.attributed_method.capital_roi_pct, 100.0)

    def test_proof_ladder_tracks_all_six_rungs(self) -> None:
        pl = self.sim.proof_ladder
        self.assertGreater(pl.rung_1_persistence_verified_pct, 50.0)
        self.assertGreater(pl.rung_2_peer_spread_weekly, 500.0)
        self.assertGreater(pl.rung_3_title_r, 0.90)
        self.assertGreater(pl.rung_3_zone_r, 0.90)
        self.assertGreater(pl.rung_4_move_test_candidates, 0)
        self.assertGreater(pl.rung_4_confounded_candidates, 0)
        self.assertEqual(pl.rung_5_displacement_rate, 0.45)
        self.assertGreater(pl.rung_6_post_audit_realized_ratio, 0.90)

    def test_higher_displacement_rate_reduces_net_floor_contribution(self) -> None:
        low_disp = evaluate_capital_methods(simulate_floor(seed=2203, displacement_rate=0.15))
        high_disp = evaluate_capital_methods(simulate_floor(seed=2203, displacement_rate=0.60))
        self.assertGreater(
            low_disp.naive_bottom_10pct.net_floor_contribution_annual,
            high_disp.naive_bottom_10pct.net_floor_contribution_annual,
        )

    def test_move_test_units_have_positive_title_and_negative_zone_estimates(self) -> None:
        move_units = [d for d in self.model.unit_diagnostics if d.quadrant == "MOVE_TEST"]
        self.assertTrue(all(d.est_title_effect >= 0 and d.est_zone_effect < 0 for d in move_units))

    def test_reconfigure_replace_units_have_negative_title_and_nonnegative_zone_estimates(self) -> None:
        rr_units = [d for d in self.model.unit_diagnostics if d.quadrant == "RECONFIGURE_REPLACE"]
        self.assertTrue(all(d.est_title_effect < 0 and d.est_zone_effect >= 0 for d in rr_units))

    def test_empty_dataset_raises_value_error(self) -> None:
        empty = FloorDataset(
            seed=1,
            n_units=0,
            n_zones=0,
            n_titles=0,
            n_weeks=0,
            base_mean=0.0,
            displacement_rate=0.0,
            units=(),
            observations=(),
            true_title_effects={},
            true_zone_effects={},
            true_week_effects={},
        )
        with self.assertRaises(ValueError):
            fit_two_way_fixed_effects(empty)


if __name__ == "__main__":
    unittest.main()
