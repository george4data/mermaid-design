# Polar chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/polar.mmd)

**Request demand by UTC window** — Polar chart on a 0–100% scale identifying 12–15 UTC as the 100% peak, with the other seven UTC windows proceeding clockwise.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .radarGraticule:first-of-type { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .radarGraticule { fill: none; fill-opacity: 0; }
    .radarAxisLabel { font-size: 12px; font-weight: 600; }
    .radarLegendText, .radarLegendBox-0, .radarLegendBox-1, .radarLegendBox-2, .radarLegendBox-3 { transform: translateX(-80px); }
    .radarAxisLine { stroke-width: 1px; }
    .radarLegendText { font-size: 11px; font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .radarTitle { font-size: 14px; font-weight: 600; transform: translateY(24px); }
    [class^="radarCurve"] { stroke-linecap: round; stroke-linejoin: round; }
    .radarCurve-4 { stroke-width: 5px; }
  radar:
    width: 420
    height: 420
    marginTop: 90
    marginBottom: 50
    marginLeft: 200
    marginRight: 200
    curveTension: 0
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    textColor: "#2d3142"
    lineColor: "#4f5d75"
    cScale0: "#4f5d75"
    cScale1: "#4f5d75"
    cScale2: "#4f5d75"
    cScale3: "#4f5d75"
    cScale4: "#bf4520"
    cScale5: "#4f5d75"
    cScale6: "#4f5d75"
    cScale7: "#4f5d75"
    radar:
      axisColor: "#bfc0c0"
      graticuleColor: "#bfc0c0"
      graticuleOpacity: 0.4
      curveOpacity: 1
      curveStrokeWidth: 3
---
radar-beta
    accTitle: Request demand by UTC window
    accDescr: Polar chart on a 0–100% scale identifying 12–15 UTC as the 100% peak, with the other seven UTC windows proceeding clockwise.
    title Request demand · % of daily peak by UTC window
    axis w0["00–03 · 32"]
    axis w1["03–06 · 18"]
    axis w2["06–09 · 24"]
    axis w3["09–12 · 58"]
    axis w4["12–15 · 100"]
    axis w5["15–18 · 82"]
    axis w6["18–21 · 76"]
    axis w7["21–24 · 45"]
    curve c0["00–03"]{32, 0, 0, 0, 0, 0, 0, 0}
    curve c1["03–06"]{0, 18, 0, 0, 0, 0, 0, 0}
    curve c2["06–09"]{0, 0, 24, 0, 0, 0, 0, 0}
    curve c3["09–12"]{0, 0, 0, 58, 0, 0, 0, 0}
    curve c4["12–15"]{0, 0, 0, 0, 100, 0, 0, 0}
    curve c5["15–18"]{0, 0, 0, 0, 0, 82, 0, 0}
    curve c6["18–21"]{0, 0, 0, 0, 0, 0, 76, 0}
    curve c7["21–24"]{0, 0, 0, 0, 0, 0, 0, 45}
    showLegend false
    graticule circle
    ticks 5
    min 0
    max 100
```

A circular radar grid preserves the eight UTC windows and percentages. Each window is a radial spoke, with the peak in rust.

## Sample prompt

```text
Use the mermaid-design skill (polar template) to create a circular polar demand chart ("API traffic by 3-hour UTC window"):
- Eight clockwise axes: 00–03, 03–06, 06–09, 09–12, 12–15, 15–18, 18–21, 21–24.
- Scale 0 to 100 (% of daily peak) with values 22, 14, 30, 68, 94, 100 (peak in 15–18 UTC), 78, 46.
Use a circular graticule and the editorial theme: one spoke per window and the peak spoke in rust.
```
