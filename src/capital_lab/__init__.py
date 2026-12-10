"""Product-vs-location two-way fixed-effects attribution and capital allocation diagnostics."""

from __future__ import annotations

__all__ = [
    "AttributionModel",
    "CapitalSimulation",
    "FloorDataset",
    "UnitDiagnostic",
    "evaluate_capital_methods",
    "fit_two_way_fixed_effects",
    "simulate_floor",
]


def __getattr__(name: str):
    if name in ("FloorDataset", "simulate_floor"):
        from . import simulator

        return getattr(simulator, name)
    if name in ("AttributionModel", "UnitDiagnostic", "fit_two_way_fixed_effects"):
        from . import attribution

        return getattr(attribution, name)
    if name in ("CapitalSimulation", "evaluate_capital_methods"):
        from . import economics

        return getattr(economics, name)
    raise AttributeError(f"module 'capital_lab' has no attribute {name!r}")
