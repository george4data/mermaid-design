# User story map

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/story-map.mmd)

**Reporting, first release · User story map** — User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.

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
    lineHops: false
    columnGap: 28
    rowGap: 14
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      find: {row: 0, column: 1}
      report: {row: 0, column: 2}
      share: {row: 0, column: 3}
      trust: {row: 0, column: 4}
      search: {row: 1, column: 1}
      columns: {row: 1, column: 2}
      link: {row: 1, column: 3}
      fresh: {row: 1, column: 4}
      preview: {row: 2, column: 1}
      chart: {row: 2, column: 2}
      mvp: {row: 3, column: 0}
      m1: {row: 3, column: 1}
      m2: {row: 3, column: 2}
      m3: {row: 3, column: 3}
      m4: {row: 3, column: 4}
      cutStart: {row: 4, column: 0}
      cutEnd: {row: 4, column: 5}
      release2: {row: 5, column: 0}
      r1: {row: 5, column: 1}
      r3: {row: 5, column: 3}
      r4: {row: 5, column: 4}
      later: {row: 6, column: 0}
      l1: {row: 6, column: 1}
      l4: {row: 6, column: 4}
---
flowchart LR
    accTitle: Reporting, first release · User story map
    accDescr: User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.
    subgraph canvas["Reporting, first release · User story map"]
        subgraph body[" "]
            find["`**Find the data**
            ACTIVITY 1`"]:::activity
            report["`**Build the report**
            ACTIVITY 2`"]:::activity
            share["`**Share it**
            ACTIVITY 3`"]:::activity
            trust["`**Trust it**
            ACTIVITY 4`"]:::activity
            search["Search datasets"]
            columns["Pick columns"]
            link["Send a link"]
            fresh["Check freshness"]
            preview["Preview rows"]
            chart["Add a chart"]
            mvp["MVP"]:::heading
            mvp@{ shape: text }
            m1["`**Keyword search**
            RPT-101 · 3pt`"]
            m2["`**Table + one chart**
            RPT-102 · 5pt`"]
            m3["`**Public link**
            RPT-103 · 2pt`"]
            m4["`**Last-updated stamp**
            RPT-104 · 1pt`"]
            cutStart[" "]:::ghost
            cutStart@{ shape: f-circ }
            cutEnd[" "]:::ghost
            cutEnd@{ shape: f-circ }
            release2["RELEASE 2"]:::heading
            release2@{ shape: text }
            r1["`**Saved filters**
            RPT-110 · 3pt`"]
            r3["`**Scheduled email**
            RPT-112 · 5pt`"]
            r4["`**Row-level permissions**
            RPT-114 · 3pt · RISK`"]:::risk
            later["LATER"]:::heading
            later@{ shape: text }
            l1["`**Natural-language query**
            RPT-120 · 8pt`"]
            l4["`**Alerting on anomalies**
            RPT-121 · 5pt`"]
        end
        legend["`□ Story card · *■ Highest risk* · *─ Release cut*`"]:::legend
    end
    cutStart ---|RELEASE CUT| cutEnd
    linkStyle 0 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef ghost fill:none,stroke:none,color:transparent
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef activity fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef risk fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-dasharray:5 4
```
## Sample prompt

```text
Use the mermaid-design skill (story-map template) to create a user story map for a billing dashboard's first release:
- Row 1 (Activities): Connect accounts, Track spend, Set alerts, Export reports.
- Row 2 (Walking skeleton): one core user task under each activity.
- Row 3 (Release 1 · MVP): four baseline stories, followed by a full-width MVP RELEASE CUT divider row, then Row 5 (Release 2) with the riskiest bet ("Multi-currency tax reconciliation") highlighted as the single focal card.
Return one complete native Mermaid block with the editorial theme.
```
