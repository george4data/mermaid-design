# Steps

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/steps.mmd)

**From question to shipped decision** — Five equal stages move from framing and research through a focal synthesis step, then decision and release.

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
    minNodeWidth: 150
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 24
    rowGap: 20
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      s1: {row: 0, column: 0}
      s2: {row: 0, column: 1}
      s3: {row: 0, column: 2}
      s4: {row: 0, column: 3}
      s5: {row: 0, column: 4}
      t1: {row: 1, column: 0}
      t2: {row: 1, column: 1}
      t3: {row: 1, column: 2}
      t4: {row: 1, column: 3}
      t5: {row: 1, column: 4}
---
flowchart LR
    accTitle: From question to shipped decision
    accDescr: Five equal stages move from framing and research through a focal synthesis step, then decision and release.
    subgraph canvas["From question to shipped decision"]
        subgraph body[" "]
            s1(("01"))
            s2(("02"))
            s3(("03")):::focal
            s4(("04"))
            s5(("05"))
            t1["`**Frame**
            Define the decision
            and its success signal`"]:::heading
            t1@{ shape: text }
            t2["`**Research**
            Gather evidence from
            customers and operators`"]:::heading
            t2@{ shape: text }
            t3["`**Synthesize**
            Turn observations into
            one testable direction`"]:::headingFocal
            t3@{ shape: text }
            t4["`**Decide**
            Commit the scope and
            name the trade-offs`"]:::heading
            t4@{ shape: text }
            t5["`**Ship**
            Release, measure, and
            feed learning forward`"]:::heading
            t5@{ shape: text }
        end
        legend["`○ Stage · *● Focal stage* · equal spacing shows order, not elapsed time`"]:::legend
    end
    s1 === s2 === s3 === s4 === s5
    linkStyle 0,1,2,3 stroke:#e1e2e6,stroke-width:28px
    linkStyle 1,2 stroke:#f4ded6,stroke-width:28px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (steps template) to create a clean 5-step horizontal progression ("From incident alert to postmortem"):
- Steps: 01 · Detect, 02 · Triage, 03 · Mitigate (focal step), 04 · Verify, 05 · Review.
- Give each step a concise title and one-line subtitle, connected left-to-right with short transition arrows.
Return one complete native Mermaid block with the editorial theme.
```
