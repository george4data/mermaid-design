# Schedule network (PERT)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/schedule-network.mmd)

**Illustrative five-task schedule** — A branches into B and C, then joins at D before E. Finish is nine days; C has one day of float.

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
    minNodeWidth: 130
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 64
    rowGap: 40
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      a: {row: 0, column: 0}
      mid: {row: 0, column: 1}
      b: {row: 0, column: 0}
      c: {row: 1, column: 0}
      d: {row: 0, column: 2}
      e: {row: 0, column: 3}
---
flowchart LR
    accTitle: Illustrative five-task schedule
    accDescr: A branches into B and C, then joins at D before E. Finish is nine days; C has one day of float.
    subgraph canvas["PROJECT FINISH · 9 DAYS"]
        subgraph body[" "]
            a["`**A: Scope**
            DUR 2 days
            ES 0    EF 2
            LS 0    LF 2
            TF 0 · CRITICAL`"]:::focal
            subgraph mid[" "]
                b["`**B: Build**
                DUR 4 days
                ES 2    EF 6
                LS 2    LF 6
                TF 0 · CRITICAL`"]:::focal
                c["`**C: Prepare**
                DUR 3 days
                ES 2    EF 5
                LS 3    LF 6
                TF 1 · FLOAT`"]
            end
            d["`**D: Integrate**
            DUR 2 days
            ES 6    EF 8
            LS 6    LF 8
            TF 0 · CRITICAL`"]:::focal
            e["`**E: Release**
            DUR 1 day
            ES 8    EF 9
            LS 8    LF 9
            TF 0 · CRITICAL`"]:::focal
        end
        legend["`*■ Critical path* · □ Float available · finish-to-start · zero lag · origin day 0`"]:::legend
    end
    style mid fill:none,stroke:none
    a e1@--> b
    a e2@--> c
    b e3@--> d
    c e4@--> d
    d --> e
    linkStyle 0,2,4 stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```

Project finish is nine days. All dependencies are finish-to-start with zero lag.

## Sample prompt

```text
Use the mermaid-design skill (schedule-network template) to create a 5-task PERT schedule network diagram showing Early Start / Early Finish and duration on each task:
- A (Spec · 2d) -> parallel branches B (Backend · 4d, critical) and C (Docs · 2d) -> D (Integration · 3d, critical) -> E (Launch · 1d, critical).
- Highlight the critical path tasks (A -> B -> D -> E, total 10 days) in the focal accent color and keep non-critical task C subtle.
Return one complete native Mermaid block with the editorial theme.
```
