"""Deterministic multi-zone floor simulator with ground-truth title, zone, and displacement effects."""

from __future__ import annotations

from dataclasses import dataclass
import math
import random


@dataclass(frozen=True)
class UnitSpec:
    unit_id: str
    title_id: str
    title_name: str
    zone_id: str
    zone_name: str
    true_title_effect: float
    true_zone_effect: float
    true_quadrant: str


@dataclass(frozen=True)
class Observation:
    week: int
    unit_id: str
    title_id: str
    zone_id: str
    net_win: float


@dataclass(frozen=True)
class FloorDataset:
    seed: int
    n_units: int
    n_zones: int
    n_titles: int
    n_weeks: int
    base_mean: float
    displacement_rate: float
    units: tuple[UnitSpec, ...]
    observations: tuple[Observation, ...]
    true_title_effects: dict[str, float]
    true_zone_effects: dict[str, float]
    true_week_effects: dict[int, float]


def _centered(values: list[float]) -> list[float]:
    mean = sum(values) / len(values)
    return [v - mean for v in values]


def simulate_floor(
    *,
    seed: int = 2203,
    n_units: int = 120,
    n_zones: int = 12,
    n_titles: int = 15,
    n_weeks: int = 26,
    displacement_rate: float = 0.45,
) -> FloorDataset:
    """Simulate 120 floor units across 12 zones and 15 titles with connected bipartite placement."""
    rng = random.Random(seed)
    base_mean = 1050.0

    # Generate balanced title effects (-290 .. +315 $/wk) & zone traffic effects (-275 .. +305 $/wk)
    raw_titles = [
        -290.0 + (605.0 * i / max(1, n_titles - 1)) + rng.uniform(-14.0, 14.0)
        for i in range(n_titles)
    ]
    raw_zones = [
        -275.0 + (580.0 * j / max(1, n_zones - 1)) + rng.uniform(-14.0, 14.0)
        for j in range(n_zones)
    ]
    # Center ground truth so sum = 0 across titles and zones
    title_vals = _centered(raw_titles)
    zone_vals = _centered(raw_zones)
    week_vals = _centered([55.0 * math.sin(2.0 * math.pi * w / n_weeks) for w in range(n_weeks)])

    title_ids = [f"TTL-{i + 1:02d}" for i in range(n_titles)]
    title_names = [
        "Dragon Vault", "Gold Horizon", "Emerald Reels", "Thunder Link", "Royal Keno",
        "Ruby Spin", "Neon Pulse", "Crimson Stack", "Apex Multiplier", "Silver Wheel",
        "Lotus Cascade", "Summit Jackpot", "Copper Classic", "Vortex 777", "Starburst Trio",
    ]
    zone_ids = [f"ZN-{j + 1:02d}" for j in range(n_zones)]
    zone_names = [
        "Back Alcove", "Service Corridor", "North Perimeter", "Side Mezzanine",
        "West Lounge", "East Wing", "Center Island", "Bar Adjacency",
        "High-Traffic Crosswalk", "Main Promenade", "VIP Rotunda", "Grand Entrance",
    ]

    true_title_effects = {tid: round(val, 4) for tid, val in zip(title_ids, title_vals)}
    true_zone_effects = {zid: round(val, 4) for zid, val in zip(zone_ids, zone_vals)}
    true_week_effects = {w: round(val, 4) for w, val in enumerate(week_vals)}

    # Assign 10 units per zone across well-connected mixed titles so all 4 quadrants appear
    # and bipartite graph connects every title to both weak and strong zones.
    units: list[UnitSpec] = []
    for u_idx in range(n_units):
        z_idx = u_idx % n_zones
        slot = u_idx // n_zones
        # Overlapping sliding window guarantees one fully connected bipartite graph across all zones & titles
        t_idx = (slot + z_idx * 2) % n_titles
        tid = title_ids[t_idx]
        zid = zone_ids[z_idx]
        te = true_title_effects[tid]
        ze = true_zone_effects[zid]
        if te >= 0 and ze >= 0:
            quad = "RETAIN_EXPAND"
        elif te >= 0 and ze < 0:
            quad = "MOVE_TEST"
        elif te < 0 and ze >= 0:
            quad = "RECONFIGURE_REPLACE"
        else:
            quad = "TEST_BEFORE_REPLACE"
        units.append(
            UnitSpec(
                unit_id=f"U-{u_idx + 1:03d}",
                title_id=tid,
                title_name=title_names[t_idx % len(title_names)],
                zone_id=zid,
                zone_name=zone_names[z_idx % len(zone_names)],
                true_title_effect=te,
                true_zone_effect=ze,
                true_quadrant=quad,
            )
        )

    observations: list[Observation] = []
    for w in range(n_weeks):
        tau_w = true_week_effects[w]
        for unit in units:
            expected = base_mean + unit.true_title_effect + unit.true_zone_effect + tau_w
            noise = rng.gauss(0.0, 36.0)
            observations.append(
                Observation(
                    week=w,
                    unit_id=unit.unit_id,
                    title_id=unit.title_id,
                    zone_id=unit.zone_id,
                    net_win=round(max(80.0, expected + noise), 2),
                )
            )

    return FloorDataset(
        seed=seed,
        n_units=n_units,
        n_zones=n_zones,
        n_titles=n_titles,
        n_weeks=n_weeks,
        base_mean=base_mean,
        displacement_rate=displacement_rate,
        units=tuple(units),
        observations=tuple(observations),
        true_title_effects=true_title_effects,
        true_zone_effects=true_zone_effects,
        true_week_effects=true_week_effects,
    )
