# Event modeling

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/event-modeling.mmd)

**Illustrative event modeling** — Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.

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
    columnGap: 40
    rowGap: 36
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      h1: {row: 0, column: 1}
      h2: {row: 0, column: 2}
      h3: {row: 0, column: 3}
      command: {row: 1, column: 0}
      event: {row: 2, column: 0}
      read: {row: 3, column: 0}
      c1: {row: 1, column: 1}
      c2: {row: 1, column: 2}
      c3: {row: 1, column: 3}
      e1: {row: 2, column: 1}
      e2: {row: 2, column: 2}
      e3: {row: 2, column: 3}
      v1: {row: 3, column: 1}
      v2: {row: 3, column: 2}
      v3: {row: 3, column: 3}
---
flowchart LR
    accTitle: Illustrative event modeling
    accDescr: Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.
    subgraph canvas["Illustrative event modeling"]
        subgraph body[" "]
            h1["01 SUBMIT"]:::heading
            h1@{ shape: text }
            h2["02 PUBLISH"]:::headingFocal
            h2@{ shape: text }
            h3["03 CLOSE"]:::heading
            h3@{ shape: text }
            command["COMMAND"]:::heading
            command@{ shape: text }
            event["EVENT"]:::heading
            event@{ shape: text }
            read["READ MODEL"]:::heading
            read@{ shape: text }
            c1["`**Submit finding**
            CMD-01`"]:::command
            c2["`**Publish review**
            CMD-02`"]:::command
            c3["`**Close case**
            CMD-03`"]:::command
            e1["`**FindingSubmitted**
            EVT-01`"]
            e2["`**ReviewPublished**
            EVT-02`"]:::focal
            e3["`**CaseClosed**
            EVT-03`"]
            v1["`**Open findings**
            VIEW-01`"]:::subtle
            v2["`**Published reviews**
            VIEW-02`"]:::subtle
            v3["`**Closed cases**
            VIEW-03`"]:::subtle
        end
        legend["`**□ Command** · □ Event · ▤ Read model · *■ Focal event* · time moves left to right`"]:::legend
    end
    c1 --> e1 --> v1
    c2 --> e2 --> v2
    c3 --> e3 --> v3

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef command fill:#ffffff,stroke:#2e5aa8,color:#2d3142,stroke-width:1.5px
```

The three stages run left to right. Each command produces its named event, which projects the read model below.

## Sample prompt

```text
Use the mermaid-design skill (event-modeling template) to create a 3-stage event modeling grid:
- Stages left-to-right: 01 PLACE ORDER, 02 AUTHORIZE PAYMENT (focal stage), 03 SHIP PARCEL.
- Rows: COMMAND (link-blue border: CMD-01..CMD-03), EVENT (slate border, with EVT-02 PaymentAuthorized highlighted as focal), READ MODEL (silver border: VIEW-01..VIEW-03).
- Connect each command down to its event and each event down to its projected read model.
Return one complete native Mermaid block with the editorial theme.
```
