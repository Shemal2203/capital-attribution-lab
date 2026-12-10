"""Two-way (+ period) fixed-effects OLS attribution solver and 4-quadrant classifier."""

from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass
import math
from typing import Literal

from .simulator import FloorDataset

Quadrant = Literal[
    "RETAIN_EXPAND",
    "MOVE_TEST",
    "RECONFIGURE_REPLACE",
    "TEST_BEFORE_REPLACE",
]


@dataclass(frozen=True)
class UnitDiagnostic:
    unit_id: str
    title_id: str
    title_name: str
    zone_id: str
    zone_name: str
    avg_weekly_win: float
    first_half_avg: float
    second_half_avg: float
    persistence_ratio: float
    est_title_effect: float
    est_zone_effect: float
    residual_alpha: float
    quadrant: Quadrant
    recommended_action: str


@dataclass(frozen=True)
class AttributionModel:
    grand_mean: float
    title_effects: dict[str, float]
    zone_effects: dict[str, float]
    week_effects: dict[int, float]
    iterations: int
    max_delta: float
    r_squared: float
    title_correlation: float
    zone_correlation: float
    unit_diagnostics: tuple[UnitDiagnostic, ...]
    quadrant_counts: dict[str, int]


def _pearson(xs: list[float], ys: list[float]) -> float:
    n = len(xs)
    if n < 2:
        return 0.0
    mx = sum(xs) / n
    my = sum(ys) / n
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    dx = math.sqrt(sum((x - mx) ** 2 for x in xs))
    dy = math.sqrt(sum((y - my) ** 2 for y in ys))
    if dx <= 1e-12 or dy <= 1e-12:
        return 0.0
    return num / (dx * dy)


def _classify_quadrant(est_title: float, est_zone: float) -> tuple[Quadrant, str]:
    if est_title >= 0.0 and est_zone >= 0.0:
        return "RETAIN_EXPAND", "Protect placement & evaluate measured title expansion"
    if est_title >= 0.0 and est_zone < 0.0:
        return "MOVE_TEST", "Strong title constrained by weak location -> relocate before capex"
    if est_title < 0.0 and est_zone >= 0.0:
        return "RECONFIGURE_REPLACE", "Proven strong bank -> reconfigure math/denom first, replace if gap persists"
    return "TEST_BEFORE_REPLACE", "Confounded weak/weak -> cheap move or reconfig test before capital"


def fit_two_way_fixed_effects(
    dataset: FloorDataset,
    *,
    tol: float = 1e-8,
    max_iter: int = 500,
) -> AttributionModel:
    """Solve y_{u,w} = mu + alpha_{title(u)} + gamma_{zone(u)} + tau_w + eps via Gauss-Seidel."""
    obs = dataset.observations
    if not obs:
        raise ValueError("Dataset has no observations.")

    grand_mean = sum(o.net_win for o in obs) / len(obs)
    title_ids = sorted(dataset.true_title_effects.keys())
    zone_ids = sorted(dataset.true_zone_effects.keys())
    week_ids = list(range(dataset.n_weeks))

    # Index observations by factor for fast O(N) projections
    by_title: dict[str, list[int]] = defaultdict(list)
    by_zone: dict[str, list[int]] = defaultdict(list)
    by_week: dict[int, list[int]] = defaultdict(list)
    for idx, o in enumerate(obs):
        by_title[o.title_id].append(idx)
        by_zone[o.zone_id].append(idx)
        by_week[o.week].append(idx)

    alpha = {t: 0.0 for t in title_ids}
    gamma = {z: 0.0 for z in zone_ids}
    tau = {w: 0.0 for w in week_ids}

    iterations = 0
    max_delta = 0.0
    for it in range(1, max_iter + 1):
        iterations = it
        max_delta = 0.0

        # Update title effects holding zone & week fixed
        for t in title_ids:
            idxs = by_title[t]
            new_val = sum(
                obs[i].net_win - grand_mean - gamma[obs[i].zone_id] - tau[obs[i].week]
                for i in idxs
            ) / len(idxs)
            max_delta = max(max_delta, abs(new_val - alpha[t]))
            alpha[t] = new_val
        mean_a = sum(alpha.values()) / len(alpha)
        for t in title_ids:
            alpha[t] -= mean_a

        # Update zone effects holding title & week fixed
        for z in zone_ids:
            idxs = by_zone[z]
            new_val = sum(
                obs[i].net_win - grand_mean - alpha[obs[i].title_id] - tau[obs[i].week]
                for i in idxs
            ) / len(idxs)
            max_delta = max(max_delta, abs(new_val - gamma[z]))
            gamma[z] = new_val
        mean_g = sum(gamma.values()) / len(gamma)
        for z in zone_ids:
            gamma[z] -= mean_g

        # Update week effects holding title & zone fixed
        for w in week_ids:
            idxs = by_week[w]
            new_val = sum(
                obs[i].net_win - grand_mean - alpha[obs[i].title_id] - gamma[obs[i].zone_id]
                for i in idxs
            ) / len(idxs)
            max_delta = max(max_delta, abs(new_val - tau[w]))
            tau[w] = new_val
        mean_t = sum(tau.values()) / len(tau)
        for w in week_ids:
            tau[w] -= mean_t

        # Re-adjust grand_mean to absorb centering shifts
        pred_mean = sum(
            grand_mean + alpha[o.title_id] + gamma[o.zone_id] + tau[o.week] for o in obs
        ) / len(obs)
        grand_mean += (sum(o.net_win for o in obs) / len(obs)) - pred_mean

        if max_delta < tol:
            break

    # Goodness of fit (R^2)
    ss_tot = sum((o.net_win - grand_mean) ** 2 for o in obs)
    ss_res = sum(
        (o.net_win - (grand_mean + alpha[o.title_id] + gamma[o.zone_id] + tau[o.week])) ** 2
        for o in obs
    )
    r_squared = 1.0 - (ss_res / ss_tot) if ss_tot > 1e-12 else 0.0

    # Ground-truth recovery correlations
    t_corr = _pearson([dataset.true_title_effects[t] for t in title_ids], [alpha[t] for t in title_ids])
    z_corr = _pearson([dataset.true_zone_effects[z] for z in zone_ids], [gamma[z] for z in zone_ids])

    # Per-unit diagnostics + persistence check (first half vs second half)
    unit_obs: dict[str, list[tuple[int, float]]] = defaultdict(list)
    for o in obs:
        unit_obs[o.unit_id].append((o.week, o.net_win))

    half_cut = dataset.n_weeks // 2
    diagnostics: list[UnitDiagnostic] = []
    q_counts = {
        "RETAIN_EXPAND": 0,
        "MOVE_TEST": 0,
        "RECONFIGURE_REPLACE": 0,
        "TEST_BEFORE_REPLACE": 0,
    }

    for u in dataset.units:
        series = unit_obs[u.unit_id]
        avg_win = sum(v for _, v in series) / len(series)
        h1 = [v for w, v in series if w < half_cut]
        h2 = [v for w, v in series if w >= half_cut]
        avg_h1 = sum(h1) / len(h1)
        avg_h2 = sum(h2) / len(h2)
        te = alpha[u.title_id]
        ze = gamma[u.zone_id]
        resid_alpha = avg_win - (grand_mean + te + ze)
        quad, action = _classify_quadrant(te, ze)
        q_counts[quad] += 1
        diagnostics.append(
            UnitDiagnostic(
                unit_id=u.unit_id,
                title_id=u.title_id,
                title_name=u.title_name,
                zone_id=u.zone_id,
                zone_name=u.zone_name,
                avg_weekly_win=round(avg_win, 2),
                first_half_avg=round(avg_h1, 2),
                second_half_avg=round(avg_h2, 2),
                persistence_ratio=round(avg_h2 / max(avg_h1, 1.0), 4),
                est_title_effect=round(te, 2),
                est_zone_effect=round(ze, 2),
                residual_alpha=round(resid_alpha, 2),
                quadrant=quad,
                recommended_action=action,
            )
        )

    return AttributionModel(
        grand_mean=round(grand_mean, 2),
        title_effects={k: round(v, 3) for k, v in alpha.items()},
        zone_effects={k: round(v, 3) for k, v in gamma.items()},
        week_effects={k: round(v, 3) for k, v in tau.items()},
        iterations=iterations,
        max_delta=max_delta,
        r_squared=round(r_squared, 4),
        title_correlation=round(t_corr, 4),
        zone_correlation=round(z_corr, 4),
        unit_diagnostics=tuple(diagnostics),
        quadrant_counts=q_counts,
    )
