"""Generate data-driven SVG chart for 4-Quadrant Attribution Matrix and Capital ROI Comparison."""

from __future__ import annotations

import json
from pathlib import Path
from xml.sax.saxutils import escape

from capital_lab.economics import evaluate_capital_methods
from capital_lab.simulator import simulate_floor


QUAD_COLORS = {
    "RETAIN_EXPAND": "#38D39F",
    "MOVE_TEST": "#22C1C3",
    "RECONFIGURE_REPLACE": "#E5B45B",
    "TEST_BEFORE_REPLACE": "#F25F5C",
}

QUAD_LABELS = {
    "RETAIN_EXPAND": "Retain / Expand",
    "MOVE_TEST": "Move / Test",
    "RECONFIGURE_REPLACE": "Reconfig / Replace",
    "TEST_BEFORE_REPLACE": "Test First (Confounded)",
}


def generate_attribution_svg(output_path: Path) -> dict:
    ds = simulate_floor(seed=2203)
    sim = evaluate_capital_methods(ds)
    diags = sim.floor_diagnostic.unit_diagnostics

    xs = [d.est_zone_effect for d in diags]
    ys = [d.est_title_effect for d in diags]
    x_bound = max(abs(min(xs)), abs(max(xs))) * 1.32
    y_bound = max(abs(min(ys)), abs(max(ys))) * 1.35

    # Left panel scatter coordinates
    px0, py0, pw, ph = 64, 122, 392, 214

    def sx(val: float) -> float:
        return px0 + ((val + x_bound) / (2.0 * x_bound)) * pw

    def sy(val: float) -> float:
        return py0 + ph - ((val + y_bound) / (2.0 * y_bound)) * ph

    cx0 = sx(0.0)
    cy0 = sy(0.0)

    lines: list[str] = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 420" width="920" height="420" role="img" aria-label="Product vs Location Two-Way Fixed Effects Attribution and Capital Allocation">',
        "  <defs>",
        '    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">',
        '      <stop offset="0%" stop-color="#0B1628"/>',
        '      <stop offset="100%" stop-color="#0D1D35"/>',
        "    </linearGradient>",
        "  </defs>",
        '  <rect x="0" y="0" width="920" height="420" rx="12" fill="url(#bgGrad)" stroke="#1E3454" stroke-width="1.5"/>',
        # Header
        '  <rect x="24" y="20" width="4" height="36" rx="2" fill="#E5B45B"/>',
        '  <text x="38" y="36" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="17" font-weight="700">Two-Way Fixed-Effects Attribution &amp; Capital Allocation</text>',
        f'  <text x="38" y="54" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11.5">{sim.n_units} units · {sim.n_zones} zones · {sim.n_titles} titles · Recovery r: title={sim.proof_ladder.rung_3_title_r:.3f}, zone={sim.proof_ladder.rung_3_zone_r:.3f}</text>',
        '  <rect x="656" y="22" width="240" height="28" rx="14" fill="#10203A" stroke="#38D39F" stroke-width="1"/>',
        f'  <text x="776" y="40" text-anchor="middle" fill="#38D39F" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11" font-weight="700">Capex Saved: ${sim.capex_saved:,.0f} · +{sim.roi_advantage_pct_pts:.0f} pts ROI</text>',
        # Left panel: 4-Quadrant scatter
        '  <rect x="24" y="72" width="454" height="310" rx="8" fill="#10203A" stroke="#1D3251" stroke-width="1"/>',
        '  <text x="40" y="95" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="700">4-Quadrant Product vs. Location Diagnostic Matrix</text>',
        '  <text x="40" y="112" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5">X = Est. Location Effect ($/wk) · Y = Est. Title Effect ($/wk)</text>',
        # Quadrant tint backgrounds
        f'  <rect x="{cx0:.1f}" y="{py0}" width="{px0 + pw - cx0:.1f}" height="{cy0 - py0:.1f}" fill="#38D39F" opacity="0.06"/>',
        f'  <rect x="{px0}" y="{py0}" width="{cx0 - px0:.1f}" height="{cy0 - py0:.1f}" fill="#22C1C3" opacity="0.06"/>',
        f'  <rect x="{cx0:.1f}" y="{cy0:.1f}" width="{px0 + pw - cx0:.1f}" height="{py0 + ph - cy0:.1f}" fill="#E5B45B" opacity="0.06"/>',
        f'  <rect x="{px0}" y="{cy0:.1f}" width="{cx0 - px0:.1f}" height="{py0 + ph - cy0:.1f}" fill="#F25F5C" opacity="0.06"/>',
        # Plot frame & axes
        f'  <rect x="{px0}" y="{py0}" width="{pw}" height="{ph}" fill="none" stroke="#1D3251" stroke-width="1"/>',
        f'  <line x1="{cx0:.1f}" y1="{py0}" x2="{cx0:.1f}" y2="{py0 + ph}" stroke="#4E6A8F" stroke-width="1" stroke-dasharray="4,3"/>',
        f'  <line x1="{px0}" y1="{cy0:.1f}" x2="{px0 + pw}" y2="{cy0:.1f}" stroke="#4E6A8F" stroke-width="1" stroke-dasharray="4,3"/>',
        # Axis end labels
        f'  <text x="{px0}" y="{py0 + ph + 14}" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9">Weak Zone (-${x_bound:.0f})</text>',
        f'  <text x="{px0 + pw}" y="{py0 + ph + 14}" text-anchor="end" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9">Strong Zone (+${x_bound:.0f})</text>',
        f'  <text x="{px0 - 6}" y="{py0 + 8}" text-anchor="end" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9">+${y_bound:.0f}</text>',
        f'  <text x="{px0 - 6}" y="{py0 + ph}" text-anchor="end" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9">-${y_bound:.0f}</text>',
    ]

    # Plot all 120 units first so corner pills sit cleanly above any edge points
    for idx, d in enumerate(diags):
        cx = sx(d.est_zone_effect) + ((idx % 3) - 1) * 1.4
        cy = sy(d.est_title_effect)
        col = QUAD_COLORS[d.quadrant]
        lines.append(f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="3.3" fill="{col}" opacity="0.86" stroke="#0B1628" stroke-width="0.7"/>')

    # Corner labels with dark backing pills
    lines.extend([
        f'  <rect x="{px0 + 5}" y="{py0 + 4}" width="108" height="16" rx="3" fill="#0B1628" opacity="0.92"/>',
        f'  <text x="{px0 + 10}" y="{py0 + 15}" fill="#22C1C3" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">MOVE / TEST ({sim.quadrant_counts["MOVE_TEST"]})</text>',
        f'  <rect x="{px0 + pw - 134}" y="{py0 + 4}" width="129" height="16" rx="3" fill="#0B1628" opacity="0.92"/>',
        f'  <text x="{px0 + pw - 10}" y="{py0 + 15}" text-anchor="end" fill="#38D39F" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">RETAIN / EXPAND ({sim.quadrant_counts["RETAIN_EXPAND"]})</text>',
        f'  <rect x="{px0 + 5}" y="{py0 + ph - 20}" width="102" height="16" rx="3" fill="#0B1628" opacity="0.92"/>',
        f'  <text x="{px0 + 10}" y="{py0 + ph - 9}" fill="#F25F5C" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">TEST FIRST ({sim.quadrant_counts["TEST_BEFORE_REPLACE"]})</text>',
        f'  <rect x="{px0 + pw - 144}" y="{py0 + ph - 20}" width="139" height="16" rx="3" fill="#0B1628" opacity="0.92"/>',
        f'  <text x="{px0 + pw - 10}" y="{py0 + ph - 9}" text-anchor="end" fill="#E5B45B" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">RECONFIG / REPLACE ({sim.quadrant_counts["RECONFIGURE_REPLACE"]})</text>',
    ])

    # Legend strip at bottom of left panel
    lines.extend([
        '  <text x="40" y="370" fill="#A9BCD6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10">Low-title + low-zone is confounded: run a $1.2k test before $18.9k capex.</text>',
    ])

    # Right panel: Head-to-Head Capital Comparison
    naive = sim.naive_bottom_10pct
    attr = sim.attributed_method

    lines.extend([
        '  <rect x="494" y="72" width="402" height="310" rx="8" fill="#10203A" stroke="#1D3251" stroke-width="1"/>',
        '  <text x="510" y="95" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="13" font-weight="700">Naive Bottom-10% vs. Attributed Method</text>',
        f'  <text x="510" y="112" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5">52-week horizon · Neighbor displacement rate δ = {sim.displacement_rate * 100:.0f}%</text>',
    ])

    max_dollar = max(
        naive.total_capex,
        naive.gross_machine_uplift_annual,
        naive.net_floor_contribution_annual,
        attr.net_floor_contribution_annual,
    )

    # Bar comparison rows
    metrics = [
        ("Capex Deployed", naive.total_capex, attr.total_capex, "#F25F5C", "#38D39F"),
        ("Gross Machine Lift", naive.gross_machine_uplift_annual, attr.gross_machine_uplift_annual, "#8FA6C6", "#22C1C3"),
        ("Net Floor Lift (After 45% Disp.)", naive.net_floor_contribution_annual, attr.net_floor_contribution_annual, "#E5B45B", "#38D39F"),
    ]

    for idx, (label, n_val, a_val, n_col, a_col) in enumerate(metrics):
        y = 128 + idx * 54
        nw = max(6, round(240 * (n_val / max_dollar)))
        aw = max(6, round(240 * (a_val / max_dollar)))
        lines.extend([
            f'  <text x="510" y="{y + 11}" fill="#F4F7FB" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="11" font-weight="600">{escape(label)}</text>',
            f'  <text x="510" y="{y + 27}" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5">Naive</text>',
            f'  <rect x="556" y="{y + 18}" width="240" height="10" rx="3" fill="#0B1628"/>',
            f'  <rect x="556" y="{y + 18}" width="{nw}" height="10" rx="3" fill="{n_col}"/>',
            f'  <text x="880" y="{y + 27}" text-anchor="end" fill="{n_col}" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5" font-weight="700">${n_val:,.0f}</text>',
            f'  <text x="510" y="{y + 42}" fill="#A9BCD6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5">Attr.</text>',
            f'  <rect x="556" y="{y + 33}" width="240" height="10" rx="3" fill="#0B1628"/>',
            f'  <rect x="556" y="{y + 33}" width="{aw}" height="10" rx="3" fill="{a_col}"/>',
            f'  <text x="880" y="{y + 42}" text-anchor="end" fill="{a_col}" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10.5" font-weight="700">${a_val:,.0f}</text>',
        ])

    # Bottom right ROI comparison cards
    lines.extend([
        '  <rect x="510" y="298" width="176" height="68" rx="6" fill="#0B1628" stroke="#3B1B24" stroke-width="1"/>',
        '  <text x="522" y="316" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">NAIVE BOTTOM 10%</text>',
        f'  <text x="522" y="339" fill="#F25F5C" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="17" font-weight="700">{naive.capital_roi_pct:+.1f}% ROI</text>',
        f'  <text x="522" y="356" fill="#A9BCD6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5">Payback {naive.payback_weeks:.1f} wks · {naive.replacements} repl.</text>',
        '  <rect x="700" y="298" width="180" height="68" rx="6" fill="#0B1628" stroke="#1E4D3B" stroke-width="1"/>',
        '  <text x="712" y="316" fill="#8FA6C6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700">ATTRIBUTED METHOD</text>',
        f'  <text x="712" y="339" fill="#38D39F" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="17" font-weight="700">{attr.capital_roi_pct:+.1f}% ROI</text>',
        f'  <text x="712" y="356" fill="#A9BCD6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="9.5">Payback {attr.payback_weeks:.1f} wks · {attr.moves_and_reconfigs} moves/cfg</text>',
        # Footer
        '  <text x="24" y="403" fill="#6F86A6" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10">Pure Python 3.12 Two-Way Fixed-Effects OLS + Proof Ladder · Seed 2203 · Shemal Dave, PhD, PMP</text>',
        '  <text x="896" y="403" text-anchor="end" fill="#E5B45B" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="10" font-weight="600">Dr.D Intelligence · Series 02</text>',
        "</svg>",
    ])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return sim.to_dict()


if __name__ == "__main__":
    out_file = Path(__file__).resolve().parents[1] / "assets" / "attribution_quadrant_matrix.svg"
    res = generate_attribution_svg(out_file)
    print(json.dumps(res, indent=2))
