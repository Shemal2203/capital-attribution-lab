# Capital Attribution & Displacement Lab

[![CI](https://github.com/Shemal2203/capital-attribution-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/Shemal2203/capital-attribution-lab/actions/workflows/ci.yml)
[![Live Web Lab](https://img.shields.io/badge/Live%20Web%20Lab-shemal2203.github.io-38D39F?style=flat-square)](https://shemal2203.github.io/capital-attribution-lab/)
![Python 3.12](https://img.shields.io/badge/Python-3.12%20Stdlib-306998?style=flat-square&logo=python&logoColor=white)
![Fixed Effects OLS](https://img.shields.io/badge/Attribution-Two--Way%20Fixed%20Effects-176A73?style=flat-square)
![License MIT](https://img.shields.io/badge/License-MIT-E5B45B?style=flat-square)

> **Live Interactive Browser Lab:** [**Launch Capital Attribution & Displacement Lab →**](https://shemal2203.github.io/capital-attribution-lab/) *(zero-backend Vanilla HTML/CSS/JS app hosted on GitHub Pages)*

> **Core Thesis:** *"The bottom 10% is not a replacement list."* — Companion computational model to [Dr.D Intelligence · Industry Series 02: Every Machine Must Earn Its Place](https://dr-danalytics.com/intelligence/every-machine-must-earn-its-place).

Raw unit rankings confound product quality with location placement, and gross machine uplift overstates true return when neighboring units cannibalize demand. This pure-Python 3.12 engine solves **Two-Way (+ Period) Fixed Effects**, separates product vs. zone attribution into a **4-Quadrant Capital Decision Matrix**, applies the **6-Rung Proof Ladder**, and compares **Naive Bottom-10% Replacement** head-to-head against **Attributed Capital Allocation**.

<p align="center">
  <a href="https://shemal2203.github.io/capital-attribution-lab/">
    <img src="./assets/attribution_quadrant_matrix.svg" alt="Two-Way Fixed-Effects Attribution and Capital ROI Comparison" width="100%" />
  </a>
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

- **Two-Way Fixed-Effects Recovery:** Title effect correlation **$r = 0.9999$**, Zone effect correlation **$r = 0.9999$** (solver convergence `< 1e-8`).
- **4-Quadrant Breakdown:** `RETAIN_EXPAND` (`27`) · `MOVE_TEST` (`31`) · `RECONFIGURE_REPLACE` (`33`) · `TEST_BEFORE_REPLACE` (`29`).

| Metric (52-Week Post-Decision Horizon) | Naive Bottom-10% Replacement | Attributed Decision Method (Proof Ladder) | Delta |
| :--- | ---: | ---: | ---: |
| **Units Intervened** | 12 (all blind replacements) | 16 (moves + math reconfigs) | +4 units covered |
| **Capex Deployed** | $227,232.00 | **$21,600.00** | **-$205,632.00 saved** |
| **Gross Machine Uplift / yr** | $262,850.57 | $216,490.71 | -$46,359.86 |
| **Displacement Leakage (45%)** | -$118,282.76 | -$97,420.82 | +$20,861.94 avoided |
| **Net Floor Contribution / yr** | $144,567.81 | $119,069.89 | 82.4% of gross-capex net lift |
| **Net Year-1 Gain After Capex** | -$82,664.19 | **+$97,469.89** | **+$180,134.08** |
| **1-Year Capital ROI** | **-36.4%** | **+451.2%** | **+487.6 percentage pts** |
| **Payback Period** | 81.7 weeks | **9.4 weeks** | **8.7× faster** |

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
