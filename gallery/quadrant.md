# Quadrant chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/quadrant.mmd)

**Content ideas · Impact × Effort** — Impact-effort matrix showing eight content projects across do first, major projects, quick wins, and avoid quadrants.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .quadrants .quadrant:first-child rect { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .quadrants text, .labels text { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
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
    quadrant2Fill: "#faeae3"
    quadrant3Fill: "#f5f5f5"
    quadrant4Fill: "#f5f5f5"
    quadrant1TextFill: "#4f5d75"
    quadrant2TextFill: "#bf4520"
    quadrant3TextFill: "#4f5d75"
    quadrant4TextFill: "#4f5d75"
    quadrantPointFill: "#2d3142"
    quadrantPointTextFill: "#2d3142"
    quadrantXAxisTextFill: "#4f5d75"
    quadrantYAxisTextFill: "#4f5d75"
    quadrantInternalBorderStrokeFill: "#bfc0c0"
    quadrantExternalBorderStrokeFill: "#bfc0c0"
    quadrantTitleFill: "#2d3142"
---
quadrantChart
    accTitle: Content ideas · Impact × Effort
    accDescr: Impact-effort matrix showing eight content projects across do first, major projects, quick wins, and avoid quadrants.
    x-axis LOW EFFORT --> HIGH EFFORT
    y-axis LOW IMPACT --> HIGH IMPACT
    quadrant-1 MAJOR PROJECTS
    quadrant-2 DO FIRST
    quadrant-3 QUICK WINS
    quadrant-4 AVOID
    Schematic skill v4: [0.132, 0.824] color: #bf4520, radius: 6
    Update changelog: [0.263, 0.647]
    Design v4 refresh: [0.658, 0.824]
    New publication: [0.842, 0.706]
    Fix footer link: [0.184, 0.294]
    Update OG tags: [0.316, 0.118]
    Rewrite build pipeline: [0.684, 0.118]
    Port to Nuxt: [0.868, 0.294]
```
## Sample prompt

```text
Use the mermaid-design skill (quadrant template) to create an Impact × Effort prioritization quadrant chart ("Q3 reliability initiatives"):
- Axes: LOW EFFORT --> HIGH EFFORT, LOW IMPACT --> HIGH IMPACT.
- Quadrants: Q1 MAJOR PROJECTS, Q2 DO FIRST (warm accent tint), Q3 QUICK WINS, Q4 AVOID.
- Plot 8 initiatives across the quadrants, highlighting the top DO FIRST item ("Circuit breaker rollout") in burnt-tangerine (#bf4520, radius 6).
Return one complete native Mermaid block with the editorial theme.
```
