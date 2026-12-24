# Scatter plot

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/scatter.mmd)

**Deploy frequency vs. lead time · 12 teams** — Scatter plot showing twelve engineering teams by deploy frequency and lead time, with Platform in the best-performing quadrant.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .quadrants .quadrant:first-child rect { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .quadrants text, .labels text { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .data-point circle { stroke: #4f5d75; stroke-width: 1px; }
    .data-point circle[r="6"] { stroke: #bf4520; stroke-width: 1.5px; }
  quadrantChart:
    chartWidth: 900
    chartHeight: 480
    quadrantPadding: 12
    quadrantLabelFontSize: 11
    quadrantTextTopPadding: 12
    xAxisLabelFontSize: 11
    yAxisLabelFontSize: 11
    pointLabelFontSize: 12
    pointTextPadding: 7
    pointRadius: 5
    quadrantExternalBorderStrokeWidth: 1
  themeVariables:
    background: "#f5f5f5"
    quadrant1Fill: "#f5f5f5"
    quadrant2Fill: "#f5f5f5"
    quadrant3Fill: "#f5f5f5"
    quadrant4Fill: "#f5f5f5"
    quadrant1TextFill: "#4f5d75"
    quadrant2TextFill: "#4f5d75"
    quadrant3TextFill: "#4f5d75"
    quadrant4TextFill: "#4f5d75"
    quadrantPointFill: "#dcdee3"
    quadrantPointTextFill: "#2d3142"
    quadrantXAxisTextFill: "#4f5d75"
    quadrantYAxisTextFill: "#4f5d75"
    quadrantInternalBorderStrokeFill: "#bfc0c0"
    quadrantExternalBorderStrokeFill: "#bfc0c0"
    quadrantTitleFill: "#2d3142"
---
quadrantChart
    accTitle: Deploy frequency vs. lead time · 12 teams
    accDescr: Scatter plot showing twelve engineering teams by deploy frequency and lead time, with Platform in the best-performing quadrant.
    x-axis 0 deploys --> 22 deploys per week
    y-axis 0 days --> 24 days lead time
    quadrant-2 HIGH LEAD TIME
    quadrant-4 LOW LEAD TIME
    Team 1: [0.091, 0.833]
    Team 2: [0.182, 0.75]
    Team 3: [0.182, 0.667]
    Team 4: [0.273, 0.583]
    Team 5: [0.364, 0.5]
    Team 6: [0.364, 0.417]
    Team 7: [0.455, 0.333]
    Team 8: [0.545, 0.25]
    Team 9: [0.545, 0.417]
    Team 10: [0.727, 0.167]
    Team 11: [0.909, 0.083]
    Platform: [0.818, 0.125] color: #faeae3, radius: 6, stroke-color: #bf4520, stroke-width: 2px
```

The twelve points retain their positions on normalized axes. The x-axis runs to 22 deploys per week so the right-most point and its label are not clipped. Unnamed source points receive neutral labels; the rendered chart omits the trend line.

## Sample prompt

```text
Use the mermaid-design skill (scatter template) to create a 10-team scatter plot ("PR size vs. review time · 10 teams"):
- X-axis: 50 LOC --> 800 LOC; Y-axis: 1 hour --> 48 hours review time.
- Keep all four quadrants neutral #f5f5f5 (no quadrant fill highlight), label top-left SLOW REVIEWS and bottom-right FAST REVIEWS, and highlight the top-performing team ("Checkout") in burnt-tangerine (#bf4520, radius 6).
Return one complete native Mermaid block with the editorial theme.
```
