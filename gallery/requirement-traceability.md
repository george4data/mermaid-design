# Requirement traceability

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/requirement-traceability.mmd)

**Illustrative requirement traceability** — Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.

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
    minNodeWidth: 170
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 44
    rowGap: 20
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      h1: {row: 0, column: 0}
      h2: {row: 0, column: 1}
      h3: {row: 0, column: 2}
      h4: {row: 0, column: 3}
      src1: {row: 1, column: 0}
      src2: {row: 2, column: 0}
      src3: {row: 3, column: 0}
      req1: {row: 1, column: 1}
      req2: {row: 2, column: 1}
      req3: {row: 3, column: 1}
      des1: {row: 1, column: 2}
      des2: {row: 2, column: 2}
      des3: {row: 3, column: 2}
      tst1: {row: 1, column: 3}
      tst2: {row: 2, column: 3}
      gap: {row: 3, column: 3}
---
flowchart LR
    accTitle: Illustrative requirement traceability
    accDescr: Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.
    subgraph canvas["Illustrative requirement traceability"]
        subgraph body[" "]
            h1["SOURCE"]:::heading
            h1@{ shape: text }
            h2["REQUIREMENT"]:::heading
            h2@{ shape: text }
            h3["SATISFIED BY"]:::heading
            h3@{ shape: text }
            h4["VERIFIED BY"]:::heading
            h4@{ shape: text }
            src1["`**Review brief §1**
            SRC-01`"]:::subtle
            src2["`**Review brief §2**
            SRC-02`"]:::subtle
            src3["`**Review brief §3**
            SRC-03`"]:::subtle
            req1["`**Retain decision source**
            REQ-01`"]:::subtle
            req2["`**Show missing evidence**
            REQ-02`"]:::subtle
            req3["`**Export trace IDs**
            REQ-03`"]:::subtle
            des1["`**Decision record**
            DES-01`"]:::design
            des2["`**Coverage report**
            DES-02`"]:::design
            des3["`**Trace export**
            DES-03`"]:::design
            tst1["`**Source link check**
            TST-01`"]:::design
            tst2["`**Gap display check**
            TST-02`"]:::design
            gap["`**OPEN GAP**
            No verification linked`"]:::focal
        end
        legend["`▤ Source / requirement · **□ Design / test** · *■ Open verification gap*`"]:::legend
    end
    src1 --> req1 --> des1 --> tst1
    src2 --> req2 --> des2 --> tst2
    src3 --> req3 --> des3

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef design fill:#ffffff,stroke:#2e5aa8,color:#2d3142,stroke-width:1.5px
```

The open verification gap is a labeled empty outcome. The third design has no test connector.

## Sample prompt

```text
Use the mermaid-design skill (requirement-traceability template) to create a 4-column requirement traceability matrix:
- Columns: SOURCE, REQUIREMENT, SATISFIED BY (link-blue border), VERIFIED BY (link-blue border).
- Include 3 rows (SRC-01..03 -> REQ-01..03 -> DES-01..03 -> TST-01..02), leaving the third row's verification cell as an unconnected focal gap ("OPEN GAP · No load test linked").
Return one complete native Mermaid block with the editorial theme.
```
