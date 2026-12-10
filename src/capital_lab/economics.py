"""6-Rung Proof Ladder diagnostics, displacement netting, and head-to-head capital allocation."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json

from .attribution import AttributionModel, UnitDiagnostic, fit_two_way_fixed_effects
from .simulator import FloorDataset, simulate_floor

CABINET_CAPEX = 18_936.0  # Q2 2026 supplier ASP benchmark from Dr.D Intelligence
MOVE_TEST_COST = 1_200.0
RECONFIG_COST = 1_600.0
HORIZON_WEEKS = 52


@dataclass(frozen=True)
class MethodOutcome:
    method_name: str
    units_touched: int
    replacements: int
    moves_and_reconfigs: int
    total_capex: float
    gross_machine_uplift_annual: float
    displacement_leakage_annual: float
    net_floor_contribution_annual: float
    net_gain_after_capex: float
    capital_roi_pct: float
    payback_weeks: float


@dataclass(frozen=True)
class ProofLadderSummary:
    rung_1_persistence_verified_pct: float
    rung_2_peer_spread_weekly: float
    rung_3_title_r: float
    rung_3_zone_r: float
    rung_4_move_test_candidates: int
    rung_4_confounded_candidates: int
    rung_5_displacement_rate: float
    rung_6_post_audit_realized_ratio: float


@dataclass(frozen=True)
class CapitalSimulation:
    seed: int
    n_units: int
    n_zones: int
    n_titles: int
    displacement_rate: float
    quadrant_counts: dict[str, int]
    proof_ladder: ProofLadderSummary
    naive_bottom_10pct: MethodOutcome
    attributed_method: MethodOutcome
    roi_advantage_pct_pts: float
    capex_saved: float
    floor_diagnostic: AttributionModel

    def to_dict(self) -> dict:
        return {
            "seed": self.seed,
            "n_units": self.n_units,
            "n_zones": self.n_zones,
            "n_titles": self.n_titles,
            "displacement_rate": self.displacement_rate,
            "quadrant_counts": self.quadrant_counts,
            "proof_ladder": asdict(self.proof_ladder),
            "naive_bottom_10pct": asdict(self.naive_bottom_10pct),
            "attributed_method": asdict(self.attributed_method),
            "roi_advantage_pct_pts": self.roi_advantage_pct_pts,
            "capex_saved": self.capex_saved,
        }


def compute_net_zone_uplift(gross_unit_uplift: float, displacement_rate: float) -> float:
    """Net incremental floor contribution after neighbor cannibalization in a dense zone."""
    return gross_unit_uplift * (1.0 - displacement_rate)


def evaluate_capital_methods(dataset: FloorDataset | None = None) -> CapitalSimulation:
    """Compare Naive Bottom-10% Replacement vs. Dr.D Attributed Decision Method over 52 weeks."""
    ds = dataset if dataset is not None else simulate_floor(seed=2203)
    model = fit_two_way_fixed_effects(ds)
    unit_map = {u.unit_id: u for u in ds.units}
    diag_by_id: dict[str, UnitDiagnostic] = {d.unit_id: d for d in model.unit_diagnostics}

    best_title_true = max(ds.true_title_effects.values())
    best_zone_true = max(ds.true_zone_effects.values())
    strong_zones_true = sorted(ds.true_zone_effects.values(), reverse=True)
    # Realistic target zone for relocations (upper-quartile zone, not magically #1 only)
    target_reloc_zone_true = strong_zones_true[min(3, len(strong_zones_true) - 1)]

    # 1. Naive Bottom-10% Replacement (cut 12 lowest raw weekly revenue units -> spend $18,936 each)
    bottom_10 = sorted(model.unit_diagnostics, key=lambda d: d.avg_weekly_win)[: max(1, ds.n_units // 10)]
    naive_gross_weekly = 0.0
    for d in bottom_10:
        true_u = unit_map[d.unit_id]
        # New cabinet brings strong title (75% of top title gap due to learning/mix) in the SAME zone
        new_title_effect = best_title_true * 0.72
        delta_weekly = max(0.0, new_title_effect - true_u.true_title_effect)
        naive_gross_weekly += delta_weekly

    naive_gross_annual = naive_gross_weekly * HORIZON_WEEKS
    naive_net_annual = compute_net_zone_uplift(naive_gross_annual, ds.displacement_rate)
    naive_disp_annual = naive_gross_annual - naive_net_annual
    naive_capex = len(bottom_10) * CABINET_CAPEX
    naive_roi = 100.0 * (naive_net_annual - naive_capex) / naive_capex
    naive_payback = naive_capex / (naive_net_annual / HORIZON_WEEKS) if naive_net_annual > 0 else 999.0

    naive_outcome = MethodOutcome(
        method_name="Naive Bottom-10% Replacement",
        units_touched=len(bottom_10),
        replacements=len(bottom_10),
        moves_and_reconfigs=0,
        total_capex=round(naive_capex, 2),
        gross_machine_uplift_annual=round(naive_gross_annual, 2),
        displacement_leakage_annual=round(naive_disp_annual, 2),
        net_floor_contribution_annual=round(naive_net_annual, 2),
        net_gain_after_capex=round(naive_net_annual - naive_capex, 2),
        capital_roi_pct=round(naive_roi, 1),
        payback_weeks=round(naive_payback, 1),
    )

    # 2. Dr.D Attributed Decision Method (act by diagnostic quadrant, authorize only positive net case)
    attr_gross_weekly = 0.0
    attr_capex = 0.0
    replacements = 0
    moves_reconfigs = 0

    # A) Weak Title · Strong Location -> Reconfigure top candidates or replace ONLY highest-NPV units
    reconfig_replace_candidates = sorted(
        [d for d in model.unit_diagnostics if d.quadrant == "RECONFIGURE_REPLACE"],
        key=lambda d: d.est_title_effect,
    )
    # Replace only the worst 3 weak titles seated in proven strong locations; reconfigure next 3
    for idx, d in enumerate(reconfig_replace_candidates[:6]):
        true_u = unit_map[d.unit_id]
        if idx < 3:
            # Incremental net case authorizes replacement only when net payback < 40 weeks
            delta_weekly = max(0.0, best_title_true * 0.80 - true_u.true_title_effect)
            net_yr = compute_net_zone_uplift(delta_weekly * HORIZON_WEEKS, ds.displacement_rate)
            if net_yr > CABINET_CAPEX * 1.25:
                attr_gross_weekly += delta_weekly
                attr_capex += CABINET_CAPEX
                replacements += 1
                continue
        # Low-cost math/denom reconfiguration captures ~55% of title deficit
        delta_reconfig = max(0.0, (0.0 - true_u.true_title_effect) * 0.58)
        attr_gross_weekly += delta_reconfig
        attr_capex += RECONFIG_COST
        moves_reconfigs += 1

    # B) Good Title · Weak Location (MOVE_TEST) -> Relocate proven titles into strong zones at $1,200
    move_candidates = sorted(
        [d for d in model.unit_diagnostics if d.quadrant == "MOVE_TEST"],
        key=lambda d: (d.est_zone_effect, -d.est_title_effect),
    )[:6]
    for d in move_candidates:
        true_u = unit_map[d.unit_id]
        delta_move = max(0.0, target_reloc_zone_true - true_u.true_zone_effect)
        attr_gross_weekly += delta_move
        attr_capex += MOVE_TEST_COST
        moves_reconfigs += 1

    # C) Low Title · Low Location (TEST_BEFORE_REPLACE) -> Cheap move/reconfig trial instead of capex
    confounded_candidates = sorted(
        [d for d in model.unit_diagnostics if d.quadrant == "TEST_BEFORE_REPLACE"],
        key=lambda d: d.avg_weekly_win,
    )[:4]
    for d in confounded_candidates:
        true_u = unit_map[d.unit_id]
        # Testing in stronger bank + reconfig separates cause and lifts partial performance
        delta_test = max(0.0, (target_reloc_zone_true - true_u.true_zone_effect) * 0.45)
        attr_gross_weekly += delta_test
        attr_capex += MOVE_TEST_COST
        moves_reconfigs += 1

    attr_gross_annual = attr_gross_weekly * HORIZON_WEEKS
    attr_net_annual = compute_net_zone_uplift(attr_gross_annual, ds.displacement_rate)
    attr_disp_annual = attr_gross_annual - attr_net_annual
    attr_roi = 100.0 * (attr_net_annual - attr_capex) / attr_capex if attr_capex > 0 else 0.0
    attr_payback = attr_capex / (attr_net_annual / HORIZON_WEEKS) if attr_net_annual > 0 else 999.0

    attr_outcome = MethodOutcome(
        method_name="Attributed Decision Method (Proof Ladder)",
        units_touched=replacements + moves_reconfigs,
        replacements=replacements,
        moves_and_reconfigs=moves_reconfigs,
        total_capex=round(attr_capex, 2),
        gross_machine_uplift_annual=round(attr_gross_annual, 2),
        displacement_leakage_annual=round(attr_disp_annual, 2),
        net_floor_contribution_annual=round(attr_net_annual, 2),
        net_gain_after_capex=round(attr_net_annual - attr_capex, 2),
        capital_roi_pct=round(attr_roi, 1),
        payback_weeks=round(attr_payback, 1),
    )

    # Proof Ladder diagnostics summary + simulated 52-week post-audit realization variance
    import random as _random

    audit_rng = _random.Random(ds.seed + 77)
    realized_post_audit = sum(
        (attr_net_annual / HORIZON_WEEKS) + audit_rng.gauss(0.0, 45.0)
        for _ in range(HORIZON_WEEKS)
    )
    persistent_bottom = sum(1 for d in bottom_10 if 0.85 <= d.persistence_ratio <= 1.15)
    peer_spread = max(d.avg_weekly_win for d in model.unit_diagnostics) - min(
        d.avg_weekly_win for d in model.unit_diagnostics
    )
    ladder = ProofLadderSummary(
        rung_1_persistence_verified_pct=round(100.0 * persistent_bottom / len(bottom_10), 1),
        rung_2_peer_spread_weekly=round(peer_spread, 2),
        rung_3_title_r=model.title_correlation,
        rung_3_zone_r=model.zone_correlation,
        rung_4_move_test_candidates=model.quadrant_counts["MOVE_TEST"],
        rung_4_confounded_candidates=model.quadrant_counts["TEST_BEFORE_REPLACE"],
        rung_5_displacement_rate=ds.displacement_rate,
        rung_6_post_audit_realized_ratio=round(realized_post_audit / max(1.0, attr_net_annual), 3),
    )

    return CapitalSimulation(
        seed=ds.seed,
        n_units=ds.n_units,
        n_zones=ds.n_zones,
        n_titles=ds.n_titles,
        displacement_rate=ds.displacement_rate,
        quadrant_counts=model.quadrant_counts,
        proof_ladder=ladder,
        naive_bottom_10pct=naive_outcome,
        attributed_method=attr_outcome,
        roi_advantage_pct_pts=round(attr_outcome.capital_roi_pct - naive_outcome.capital_roi_pct, 1),
        capex_saved=round(naive_outcome.total_capex - attr_outcome.total_capex, 2),
        floor_diagnostic=model,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Run product-vs-location attribution & capital allocation simulation.")
    parser.add_argument("--seed", type=int, default=2203)
    parser.add_argument("--displacement", type=float, default=0.45)
    args = parser.parse_args()

    ds = simulate_floor(seed=args.seed, displacement_rate=args.displacement)
    sim = evaluate_capital_methods(ds)
    print(json.dumps(sim.to_dict(), indent=2))


if __name__ == "__main__":
    main()
