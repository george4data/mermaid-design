# Data platform integration

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dp-integration.mmd)

**Generic data platform integration topology** — Integration topology showing CRM, POS exports, and an event stream landing in object storage for query, notebooks, dashboards, and a partner API.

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
    padding: 15
    minNodeWidth: 150
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 120
    rowGap: 44
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      sources: {row: 0, column: 0}
      crm: {row: 0, column: 0}
      pos: {row: 1, column: 0}
      events: {row: 2, column: 0}
      platform: {row: 0, column: 1}
      orchestrator: {row: 0, column: 0}
      storage: {row: 1, column: 0}
      query: {row: 1, column: 1}
      pad: {row: 2, column: 0}
      consumers: {row: 0, column: 2}
      bi: {row: 0, column: 0}
      notebooks: {row: 1, column: 0}
      partner: {row: 2, column: 0}
      services: {row: 1, column: 1}
      identity: {row: 0, column: 0}
      logging: {row: 1, column: 0}
---
flowchart LR
    accTitle: Generic data platform integration topology
    accDescr: Integration topology showing CRM, POS exports, and an event stream landing in object storage for query, notebooks, dashboards, and a partner API.
    subgraph canvas["Generic data platform integration topology"]
        subgraph body[" "]
            subgraph sources["SOURCES"]
                crm["`**CRM**
                customer records`"]:::external
                pos["`**POS exports**
                daily CSV batches`"]:::external
                events["`**Event stream**
                near-real-time events`"]:::external
            end
            subgraph platform["DATA PLATFORM"]
                orchestrator["`**Orchestrator**
                schedules · retries · lineage`"]:::subtle
                storage[("`**Object storage**
                versioned data objects`")]:::focal
                query["`**Query engine**
                federated SQL access`"]:::focal
                pad["`**.**
                .`"]:::ghost
            end
            subgraph consumers["CONSUMERS"]
                bi["`**BI tool**
                dashboards · reports`"]:::external
                notebooks["`**Notebooks**
                Python · exploration`"]:::external
                partner["`**Partner API**
                scoped data products`"]:::external
            end
            subgraph services[" "]
                identity["`**Identity provider**
                SSO · service identities · policy groups`"]
                logging["`**Centralized logging**
                platform events · audit trail · retention`"]
            end
        end
        legend["`▤ Source / consumer · *■ Focal platform surface* · □ Orchestration · *→ Primary data path* · ⇢ Layer-wide service`"]:::legend
    end
    style sources fill:none,stroke:none
    style consumers fill:none,stroke:none
    style services fill:none,stroke:#bfc0c0,stroke-dasharray:5 4
    crm e1@-->|REST| storage
    pos e2@-->|CSV| storage
    events e3@-->|EVENTS| storage
    orchestrator -.-> storage
    orchestrator -.-> query
    storage -->|READ| query
    query e4@-->|JDBC| bi
    query e5@-->|KERNEL| notebooks
    query e6@-->|HTTPS| partner
    services -.->|AUTH| platform
    linkStyle 0,1,2,5,6,7,8,9 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef external fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef ghost fill:none,stroke:none,color:transparent
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (dp-integration template) to create a left-to-right enterprise data platform integration topology:
- Sources (left): ERP System, CRM SaaS, and App Event Stream.
- Ingestion & Core Platform (center): CDC Connector and Batch Loader feeding a Central Lakehouse (single focal highlight) with a Data Catalog alongside it.
- Consumers (right): BI Dashboards, Reverse ETL, and ML Feature Store.
Use grouped boundaries for Sources, Platform Core, and Consumers, with short protocol/cadence labels on edges.
Return one complete native Mermaid block with the editorial theme.
```
