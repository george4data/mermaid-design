# Polar chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/polar.mmd)

**Request demand by UTC window** — Polar chart on a 0–100% scale identifying 12–15 UTC as the 100% peak, with the other seven UTC windows proceeding clockwise.

```mermaid
---
config:
  theme: base
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    textColor: "#2d3142"
    lineColor: "#4f5d75"
    cScale0: "#bf4520"
    radar:
      axisColor: "#bfc0c0"
      graticuleColor: "#bfc0c0"
      graticuleOpacity: 0.4
      curveOpacity: 0.16
      curveStrokeWidth: 1.8
---
radar-beta
    accTitle: Request demand by UTC window
    accDescr: Polar chart on a 0–100% scale identifying 12–15 UTC as the 100% peak, with the other seven UTC windows proceeding clockwise.
    axis h00["00–03"], h03["03–06"], h06["06–09"], h09["09–12"]
    axis h12["12–15"], h15["15–18"], h18["18–21"], h21["21–24"]
    curve demand["% of daily peak · UTC"]{32, 18, 24, 58, 100, 82, 76, 45}
    graticule circle
    ticks 5
    min 0
    max 100
```

A circular radar grid preserves the eight UTC windows and percentages. The filled curve replaces the eight radial spokes.

## Sample prompt

```text
Use the mermaid-design skill (polar template) to create a circular polar demand chart ("API traffic by 3-hour UTC window"):
- Eight clockwise axes: 00–03, 03–06, 06–09, 09–12, 12–15, 15–18, 18–21, 21–24.
- Scale 0 to 100 (% of daily peak) with values 22, 14, 30, 68, 94, 100 (peak in 15–18 UTC), 78, 46.
Use a circular graticule and the editorial burnt-tangerine curve.
```
