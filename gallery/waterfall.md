# Waterfall chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/waterfall.mmd)

**Cloud budget bridge · FY25 → FY26** — Waterfall chart bridging the FY25 cloud budget of 240 thousand dollars a month to the FY26 plan of 236, through headcount growth, reserved-instance savings, new ML workloads, and storage tiering — the largest saving.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .main { transform: translate(12px, 10px) scale(0.955); }
    .background { paint-order: stroke; stroke: #f5f5f5; stroke-width: 400px; }
    [class^="bar-plot"] text { font-size: 12px; font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .chart-title text { font-size: 15px; font-weight: 600; }
    .axis-title text, .left-axis .title text, .ticks text { fill: #4f5d75; }
    .label text { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .bar-plot-0 rect { fill: #ccd2dd; stroke: #4f5d75; stroke-width: 1.5px; stroke-dasharray: 85.203125px 9999; }
    .bar-plot-0 rect:nth-of-type(1), .bar-plot-0 rect:nth-of-type(6) { fill: #e5e6e8; stroke: #2d3142; stroke-width: 1px; stroke-dasharray: none; }
    .bar-plot-0 rect:nth-of-type(3) { fill: #ffffff; }
    .bar-plot-0 rect:nth-of-type(5) { fill: #f3cfc2; stroke: #bf4520; }
    .bar-plot-1 rect { fill: #f5f5f5; stroke: #4f5d75; stroke-width: 1.5px; stroke-dasharray: 85.203125px 9999; }
    .bar-plot-1 rect:nth-of-type(5) { stroke: #bf4520; }
    .bar-plot-1 rect:nth-of-type(1), .bar-plot-1 rect:nth-of-type(6) { stroke: none; }
  xyChart:
    width: 900
    height: 480
    titleFontSize: 15
    titlePadding: 16
    showLegend: false
    xAxis: {labelFontSize: 12, labelPadding: 8, showTick: false}
    yAxis: {labelFontSize: 11, labelPadding: 8, titleFontSize: 11, showTick: false}
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    xyChart:
      backgroundColor: "#f5f5f5"
      titleColor: "#2d3142"
      xAxisTitleColor: "#4f5d75"
      xAxisLabelColor: "#4f5d75"
      xAxisTickColor: "#bfc0c0"
      xAxisLineColor: "#bfc0c0"
      yAxisTitleColor: "#4f5d75"
      yAxisLabelColor: "#4f5d75"
      yAxisTickColor: "#bfc0c0"
      yAxisLineColor: "#bfc0c0"
      plotColorPalette: "#dce0e7, #f5f5f5"
---
xychart
    accTitle: Cloud budget bridge · FY25 → FY26
    accDescr: Waterfall chart bridging the FY25 cloud budget of 240 thousand dollars a month to the FY26 plan of 236, through headcount growth, reserved-instance savings, new ML workloads, and storage tiering — the largest saving.
    title "Cloud budget bridge · FY25 → FY26"
    x-axis ["FY25 base · 240", "Headcount · +64", "Reserved · −38", "ML work · +22", "Tiering · −52", "FY26 plan · 236"]
    y-axis "CLOUD SPEND · $K / MO" 0 --> 400
    %% The first series is the top of each floating bar; the second masks everything below its base.
    bar "Top" [240, 304, 304, 288, 288, 236]
    bar "Base" [0, 240, 266, 266, 236, 0]
```

The first series draws the top of each floating bar and the second masks everything below its base. All values are exact.

## Sample prompt

```text
Use the mermaid-design skill (waterfall template) to create a waterfall chart with floating bars ("ARR bridge · Q1 → Q2 · $M"):
- Columns: Y-axis scale (0 to 12), Q1 Base · 8.0 (neutral total), New Logos · +2.4 (slate increase), Expansion · +1.2 (slate increase), Churn · −1.6 (focal burnt-tangerine bar), Contraction · −0.4 (paper decrease), Q2 End · 9.6 (neutral total).
Return one complete native Mermaid block with the editorial theme.
```
