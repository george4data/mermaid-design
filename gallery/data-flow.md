# Data flow

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/data-flow.mmd) · [Rendered SVG](previews/data-flow.svg) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#data-flow-export)

**Role-scoped analytics data flow** — A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.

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
    columnGap: 88
    rowGap: 10
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      r1c2: {row: 0, column: 1}
      r1c3: {row: 0, column: 2}
      r1c4: {row: 0, column: 3}
      r1c5: {row: 0, column: 4}
      r1c6: {row: 0, column: 5}
      r2c1: {row: 1, column: 0}
      r3c1: {row: 3, column: 0}
      r4c1: {row: 5, column: 0}
      a1: {row: 2, column: 0}
      a2: {row: 2, column: 6}
      b1: {row: 4, column: 0}
      b2: {row: 4, column: 6}
      r2c2: {row: 1, column: 1}
      r2c3: {row: 1, column: 2}
      transform: {row: 3, column: 3}
      r3c4: {row: 0, column: 0}
      r3c5: {row: 3, column: 4}
      publish: {row: 5, column: 5}
      r4c6: {row: 0, column: 0}
---
flowchart LR
    accTitle: Role-scoped analytics data flow
    accDescr: A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.
    subgraph canvas["Role-scoped analytics data flow"]
        subgraph body[" "]
            r1c2["01 · INGEST"]:::heading
            r1c2@{ shape: text }
            r1c3["02 · STORE"]:::heading
            r1c3@{ shape: text }
            r1c4["03 · TRANSFORM"]:::headingFocal
            r1c4@{ shape: text }
            r1c5["04 · ANALYZE"]:::heading
            r1c5@{ shape: text }
            r1c6["05 · PUBLISH"]:::heading
            r1c6@{ shape: text }
            r2c1["`DATA
            ENGINEER`"]:::heading
            r2c1@{ shape: text }
            r3c1["`DATA
            SCIENTIST`"]:::heading
            r3c1@{ shape: text }
            r4c1["`ANALYTICS
            ANALYST`"]:::heading
            r4c1@{ shape: text }
            a1[" "]:::ghost
            a1@{ shape: f-circ }
            a2[" "]:::ghost
            a2@{ shape: f-circ }
            b1[" "]:::ghost
            b1@{ shape: f-circ }
            b2[" "]:::ghost
            b2@{ shape: f-circ }
            r2c2["`ENG
            **Capture Events**
            shop events → batch
            NiFi ingest
            LS → DB`"]
            r2c3["`ENG
            **Land Records**
            events · orders
            Object storage
            DB → DB`"]
            subgraph transform[" "]
                r3c4["`SCI
                **Clean & Model**
                raw → trusted table
                Trino · notebooks
                DB → TB`"]
            end
            r3c5["`SCI
            **Curate Metrics**
            conversion · revenue
            Trino SQL
            TB → TB`"]
            subgraph publish[" "]
                r4c6["`ANL
                **Publish Dashboard**
                metrics → decisions
                BI workspace
                TB → FL`"]
            end
        end
        legend["`*■ Focal transform* · *→ Focal handoff* · **→ Published output** · LS stream · DB dataset · TB table · FL dashboard`"]:::legend
    end
    style transform fill:none,stroke:none
    style publish fill:none,stroke:none
    %% data-flow-grid
    r2c2 --> r2c3
    r2c3 -- "RAW TABLE" --> r3c4
    r3c4 --> r3c5
    r3c5 --> r4c6
    a1 --- a2
    b1 --- b2
    linkStyle 1 color:#bf4520,stroke:#bf4520,stroke-width:1.5px
    linkStyle 3 stroke:#2e5aa8,stroke-width:1.5px
    linkStyle 4,5 stroke:#dcdde2
    class r1c4 focalHead
    class r3c4 focalCard

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef ghost fill:none,stroke:none,color:transparent
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef focalHead fill:none,stroke:none,color:#bf4520
    classDef focalCard fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
```

Read left to right across the role lanes. Each card lists its role, title, data, tool, and input → output types. `LS` is a stream, `DB` is a dataset, `TB` is a table, and `FL` is a dashboard.

## Sample prompt

```text
Use the mermaid-design skill (data-flow template) to create a 5-stage role-scoped analytics data flow grid:
- Columns: 01 · COLLECT, 02 · LAND, 03 · MODEL (focal stage), 04 · SERVE, 05 · CONSUME.
- Rows by role: Platform Engineer (ENG: Collect, Land), Analytics Engineer (AE: Model, Serve), Product Manager (PM: Consume).
- Give each card five lines: role badge, bold title, data, tool, and input → output types.
- Keep the `%% data-flow-grid` marker and coordinate IDs. Route each lane change as one right-angle elbow and label the raw-table handoff into MODEL.
Return one complete native Mermaid block with the editorial theme.
```
