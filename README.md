# Capital Attribution & Displacement Lab

[![CI](https://github.com/Shemal2203/capital-attribution-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/Shemal2203/capital-attribution-lab/actions/workflows/ci.yml)
![Python 3.12](https://img.shields.io/badge/Python-3.12%20Stdlib-306998?style=flat-square&logo=python&logoColor=white)
![Fixed Effects OLS](https://img.shields.io/badge/Attribution-Two--Way%20Fixed%20Effects-176A73?style=flat-square)
![License MIT](https://img.shields.io/badge/License-MIT-E5B45B?style=flat-square)

> **Core Thesis:** *"The bottom 10% is not a replacement list."* — Companion computational model to [Dr.D Intelligence · Industry Series 02: Every Machine Must Earn Its Place](https://dr-danalytics.com/intelligence/every-machine-must-earn-its-place).

Raw unit rankings confound product quality with location placement, and gross machine uplift overstates true return when neighboring units cannibalize demand. This pure-Python 3.12 engine solves **Two-Way (+ Period) Fixed Effects**, separates product vs. zone attribution into a **4-Quadrant Capital Decision Matrix**, applies the **6-Rung Proof Ladder**, and compares **Naive Bottom-10% Replacement** head-to-head against **Attributed Capital Allocation**.

<p align="center">
  <img src="./assets/attribution_quadrant_matrix.svg" alt="Two-Way Fixed-Effects Attribution and Capital ROI Comparison" width="100%" />
</p>

## The 8-Step Capital Decision Method

```mermaid
flowchart LR
    M1["1. MEASURE"] --> M2["2. NORMALIZE"]
    M2 --> M3["3. DIAGNOSE"]
    M3 --> M4["4. ATTRIBUTE (Title + Zone FE)"]
    M4 --> M5["5. SIMULATE (Net of Displacement)"]
    M5 --> M6["6. DECIDE (4-Quadrant Matrix)"]
    M6 --> M7["7. TEST (Low-Cost Move / Reconfig)"]
    M7 --> M8["8. POST-AUDIT"]
```

## Head-to-Head Simulation (120 Units × 12 Zones × 15 Titles, Seed `2203`)

Generated directly from [`scripts/generate_assets.py`](scripts/generate_assets.py) with Q2 2026 cabinet capex benchmark (`$18,936`) and neighbor displacement rate $\delta = 45\%$:

- **Two-Way Fixed-Effects Recovery:** Title effect correlation **$r = 0.972$**, Zone effect correlation **$r = 0.968$** (solver convergence `< 1e-8`).
- **4-Quadrant Breakdown:** `RETAIN_EXPAND` (`28`) · `MOVE_TEST` (`28`) · `RECONFIGURE_REPLACE` (`32`) · `TEST_BEFORE_REPLACE` (`32`).

| Metric (52-Week Post-Decision Horizon) | Naive Bottom-10% Replacement | Attributed Decision Method (Proof Ladder) | Delta |
| :--- | ---: | ---: | ---: |
| **Units Intervened** | 12 (all blind replacements) | 16 (moves + math reconfigs) | +4 units covered |
| **Capex Deployed** | $227,232.00 | **$21,600.00** | **-$205,632.00 saved** |
| **Gross Machine Uplift / yr** | $274,440.75 | $193,296.01 | -$81,144.74 |
| **Displacement Leakage (45%)** | -$123,498.34 | -$86,983.20 | +$36,515.14 avoided |
| **Net Floor Contribution / yr** | $150,942.41 | $106,312.80 | 70.4% of gross-capex net lift |
| **Net Year-1 Gain After Capex** | -$76,289.59 | **+$84,712.80** | **+$161,002.39** |
| **1-Year Capital ROI** | **-33.6%** | **+392.2%** | **+425.8 percentage pts** |
| **Payback Period** | 78.3 weeks | **10.6 weeks** | **7.4× faster** |

## Quick Start

```bash
git clone https://github.com/Shemal2203/capital-attribution-lab.git
cd capital-attribution-lab

# 1. Run all 16 fixed-effects, displacement & ROI tests
PYTHONPATH=src python3 -m unittest discover -s tests -v

# 2. Run the Proof Ladder & capital allocation simulation CLI
PYTHONPATH=src python3 -m capital_lab.economics

# 3. Regenerate the 4-Quadrant & ROI SVG chart
PYTHONPATH=src python3 scripts/generate_assets.py
```

---
Built by **Dr. Shemal Dave, PhD, PMP** · [Dr.D Intelligence — Every Machine Must Earn Its Place](https://dr-danalytics.com/intelligence/every-machine-must-earn-its-place)
