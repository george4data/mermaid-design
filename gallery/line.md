# Line chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/line.mmd)

**Weekly signups · Organic leads the growth** — Line chart showing weekly signups from organic, direct, and referral channels across weeks W1 through W8.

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
  xyChart:
    width: 900
    height: 480
    titleFontSize: 15
    titlePadding: 16
    showLegend: true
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
      plotColorPalette: "#bf4520, #7c8f6f, #5e7a9b"
---
xychart
    accTitle: Weekly signups · Organic leads the growth
    accDescr: Line chart showing weekly signups from organic, direct, and referral channels across weeks W1 through W8.
    title "Weekly signups · Organic leads the growth"
    x-axis [W1, W2, W3, W4, W5, W6, W7, W8]
    y-axis "SIGNUPS / WEEK" 0 --> 240
    line "Organic" [120, 135, 148, 162, 155, 178, 195, 210]
    line "Direct" [80, 82, 88, 90, 86, 92, 95, 98]
    line "Referral" [45, 52, 48, 60, 55, 68, 62, 75]
```

The series from top to bottom are Organic, Direct and Referral.

## Sample prompt

```text
Use the mermaid-design skill (line template) to create a 3-series weekly trend line chart ("Weekly active users by channel"):
- X-axis: W1 through W8; Y-axis: "ACTIVE USERS" 0 to 300.
- Series 1 (focal burnt-tangerine, Organic): 110, 128, 145, 160, 172, 198, 224, 255.
- Series 2 (sage, Direct): 75, 80, 84, 82, 88, 92, 95, 99.
- Series 3 (dusty-blue, Partner): 30, 34, 38, 42, 40, 48, 52, 58.
Return one complete native Mermaid block with the editorial theme.
```
