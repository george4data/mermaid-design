# Bar chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/bar.mmd)

**Sprint velocity · 8-sprint view** — Bar chart showing story points delivered across sprints S1 through S8, with Sprint 5 as the record high.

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
    .plot rect { fill: #dcdee3; stroke: #4f5d75; stroke-width: 1px; }
    .plot rect:nth-of-type(5) { fill: #faeae3; stroke: #bf4520; stroke-width: 1.5px; }
  xyChart:
    width: 900
    height: 480
    titleFontSize: 15
    titlePadding: 16
    showDataLabel: true
    showDataLabelOutsideBar: true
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
      plotColorPalette: "#9aa4b5"
---
xychart
    accTitle: Sprint velocity · 8-sprint view
    accDescr: Bar chart showing story points delivered across sprints S1 through S8, with Sprint 5 as the record high.
    title "Sprint velocity · 8-sprint view"
    x-axis [S1, S2, S3, S4, S5, S6, S7, S8]
    y-axis "STORY POINTS" 0 --> 120
    bar [72, 88, 95, 78, 110, 102, 85, 93]
```

Sprint 5 is the record high at 110 story points.

## Sample prompt

```text
Use the mermaid-design skill (bar template) to create a vertical bar chart ("Monthly active teams · 8-month view"):
- X-axis: Jan, Feb, Mar, Apr, May, Jun, Jul, Aug.
- Y-axis: "ACTIVE TEAMS" from 0 to 160.
- Values: 64, 78, 92, 85, 134 (record peak in May), 118, 112, 126.
Return one complete native Mermaid block with the editorial theme.
```
