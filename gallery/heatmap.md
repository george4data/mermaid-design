# Heatmap

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/heatmap.mmd)

**The week payments went dark** — Heatmap of CI failure rate by service and sprint; payments service spiked to 47% in sprint 4 due to a deploy regression, recovered to 4% by sprint 6; billing carries the highest baseline failure rate at 9% in sprint 3.

```mermaid
---
config:
  theme: base
  look: classic
  layout: grid
  htmlLabels: false
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#4f5d75"
    secondaryColor: "#e9ebf1"
    tertiaryColor: "#f0f0f1"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
    edgeLabelBackground: "#f5f5f5"
    clusterBkg: "#f0f0f1"
    clusterBorder: "#bfc0c0"
  themeCSS: |
    .node tspan, .edgeLabel tspan, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
    .node tspan[font-weight="bold"] { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; font-size: 14px; font-weight: 600; }
    .node tspan.text-outer-tspan { font-size: 14px; }
    .edgeLabel .label { transform: translate(0, -7px); }
    .edgeLabel text { text-anchor: middle; paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan { font-size: 10px; }
    .cluster-label tspan { font-size: 10px; letter-spacing: 0.14em; fill: #5a6580; }
    .legend tspan[font-weight="bold"] { fill: #2e5aa8 !important; font: 11px "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .legend tspan[font-style="italic"] { fill: #bf4520 !important; font-style: normal; }
    .cluster-label text { transform: translate(0, 8px); }
    .node rect, .cluster rect { rx: 6px; ry: 6px; }
    .edge-pattern-dotted { stroke-dasharray: 5 4; }
  flowchart:
    diagramPadding: 0
    padding: 11
    minNodeWidth: 104
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 6
    rowGap: 6
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      s1: {row: 0, column: 1}
      s2: {row: 0, column: 2}
      s3: {row: 0, column: 3}
      s4: {row: 0, column: 4}
      s5: {row: 0, column: 5}
      s6: {row: 0, column: 6}
      row1: {row: 1, column: 0, horizontalAlign: right}
      c11: {row: 1, column: 1}
      c12: {row: 1, column: 2}
      c13: {row: 1, column: 3}
      c14: {row: 1, column: 4}
      c15: {row: 1, column: 5}
      c16: {row: 1, column: 6}
      row2: {row: 2, column: 0, horizontalAlign: right}
      c21: {row: 2, column: 1}
      c22: {row: 2, column: 2}
      c23: {row: 2, column: 3}
      c24: {row: 2, column: 4}
      c25: {row: 2, column: 5}
      c26: {row: 2, column: 6}
      row3: {row: 3, column: 0, horizontalAlign: right}
      c31: {row: 3, column: 1}
      c32: {row: 3, column: 2}
      c33: {row: 3, column: 3}
      c34: {row: 3, column: 4}
      c35: {row: 3, column: 5}
      c36: {row: 3, column: 6}
      row4: {row: 4, column: 0, horizontalAlign: right}
      c41: {row: 4, column: 1}
      c42: {row: 4, column: 2}
      c43: {row: 4, column: 3}
      c44: {row: 4, column: 4}
      c45: {row: 4, column: 5}
      c46: {row: 4, column: 6}
      row5: {row: 5, column: 0, horizontalAlign: right}
      c51: {row: 5, column: 1}
      c52: {row: 5, column: 2}
      c53: {row: 5, column: 3}
      c54: {row: 5, column: 4}
      c55: {row: 5, column: 5}
      c56: {row: 5, column: 6}
---
flowchart TB
    accTitle: The week payments went dark
    accDescr: Heatmap of CI failure rate by service and sprint; payments service spiked to 47% in sprint 4 due to a deploy regression, recovered to 4% by sprint 6; billing carries the highest baseline failure rate at 9% in sprint 3.
    subgraph canvas["The week payments went dark"]
        subgraph body[" "]
            s1["S1"]:::heading
            s1@{ shape: text }
            s2["S2"]:::heading
            s2@{ shape: text }
            s3["S3"]:::heading
            s3@{ shape: text }
            s4["S4"]:::heading
            s4@{ shape: text }
            s5["S5"]:::heading
            s5@{ shape: text }
            s6["S6"]:::heading
            s6@{ shape: text }
            row1["auth"]:::heading
            row1@{ shape: text }
            c11["`**4%**`"]:::heat4
            c12["`**5%**`"]:::heat5
            c13["`**6%**`"]:::heat6
            c14["`**3%**`"]:::heat3
            c15["`**2%**`"]:::heat2
            c16["`**2%**`"]:::heat2
            row2["payments"]:::heading
            row2@{ shape: text }
            c21["`**3%**`"]:::heat3
            c22["`**4%**`"]:::heat4
            c23["`**5%**`"]:::heat5
            c24["`**47%**
            REGRESSION`"]:::hot
            c25["`**6%**`"]:::heat6
            c26["`**4%**`"]:::heat4
            row3["api-gateway"]:::heading
            row3@{ shape: text }
            c31["`**2%**`"]:::heat2
            c32["`**3%**`"]:::heat3
            c33["`**4%**`"]:::heat4
            c34["`**2%**`"]:::heat2
            c35["`**1%**`"]:::heat1
            c36["`**1%**`"]:::heat1
            row4["billing"]:::heading
            row4@{ shape: text }
            c41["`**5%**`"]:::heat5
            c42["`**7%**`"]:::heat7
            c43["`**9%**`"]:::heat9
            c44["`**6%**`"]:::heat6
            c45["`**4%**`"]:::heat4
            c46["`**3%**`"]:::heat3
            row5["notifications"]:::heading
            row5@{ shape: text }
            c51["`**1%**`"]:::heat1
            c52["`**2%**`"]:::heat2
            c53["`**2%**`"]:::heat2
            c54["`**2%**`"]:::heat2
            c55["`**1%**`"]:::heat1
            c56["`**1%**`"]:::heat1
        end
        legend["`Ink ramp 1–9% failure rate · darker is worse · *■ payments S4, 47%: deploy regression, now fixed*`"]:::legend
    end


    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef hot fill:#c75f3f,stroke:#bf4520,color:#111111
    classDef heat4 fill:#bbbdc3,stroke:#bbbdc3,color:#2d3142
    classDef heat5 fill:#adafb7,stroke:#adafb7,color:#2d3142
    classDef heat6 fill:#9fa1ab,stroke:#9fa1ab,color:#2d3142
    classDef heat3 fill:#c9cacf,stroke:#c9cacf,color:#2d3142
    classDef heat2 fill:#d9dadc,stroke:#d9dadc,color:#2d3142
    classDef heat1 fill:#e7e7e9,stroke:#e7e7e9,color:#2d3142
    classDef heat7 fill:#8f929f,stroke:#8f929f,color:#ffffff
    classDef heat9 fill:#737686,stroke:#737686,color:#ffffff
```

The 47% payments regression is distinct from the 1–9% baseline heat scale.

## Sample prompt

```text
Use the mermaid-design skill (heatmap template) to create a 5×6 service-by-week error-rate heatmap ("The week search timed out"):
- Columns: W1 through W6; Rows: auth, search, checkout, catalog, emails.
- Most cells between 1% and 8% shaded along the neutral slate-grey ramp (#e7e7e9 to #737686), with a single focal spike cell at search / W4 ("38% · TIMEOUT") in burnt-tangerine (#c75f3f) with high-contrast #111111 text.
Return one complete native Mermaid block with the editorial theme.
```
