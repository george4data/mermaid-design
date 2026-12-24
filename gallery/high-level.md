# High-level architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/high-level.mmd) · [Reference-style SVG](previews/high-level.svg) · [Layout preview](previews/high-level-layout.svg)

**High-level architecture · End-to-end stack** — External sources feed NiFi, and Trino and MinIO supply the modeling layer that powers Superset dashboards. Apache Airflow orchestrates the workflow.

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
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
  layout: grid
  grid:
    curve: rounded
    edgeCornerRadius: 10
    columnGap: 66
    verticalAlign: top
    rowGap: 26
    containerPadding: 8
    titleGap: 0
    placements:
      canvas: {row: 0, column: 0}
      legend: {row: 3, column: 0}
      ribbon: {row: 0, column: 0}
      architecture: {row: 1, column: 0}
      identity: {row: 2, column: 0}
      sources: {row: 0, column: 0}
      k8s: {row: 0, column: 1, verticalAlign: center}
      web: {row: 0, column: 0}
      ftpPort: {row: 1, column: 0}
      ftp: {row: 0, column: 0}
      db: {row: 2, column: 0}
      legacyPort: {row: 3, column: 0}
      legacy: {row: 0, column: 0}
      sourceStage: {row: 0, column: 0}
      ingestionStage: {row: 0, column: 1}
      storageStage: {row: 0, column: 2}
      modelStage: {row: 0, column: 3}
      visualizationStage: {row: 0, column: 4}
      airflow: {row: 0, column: 0}
      nifi: {row: 1, column: 0}
      trino: {row: 1, column: 1, verticalAlign: center}
      minio: {row: 2, column: 1}
      model: {row: 1, column: 2, verticalAlign: center}
      dashboards: {row: 1, column: 3, verticalAlign: center}
  htmlLabels: false
  flowchart:
    curve: rounded
    padding: 14
    nodeSpacing: 22
    rankSpacing: 52
    minNodeWidth: 172
    wrappingWidth: 1200
    diagramPadding: 0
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
---
flowchart TB
    accTitle: High-level architecture · End-to-end stack
    accDescr: Four external sources feed Apache NiFi. Trino and MinIO exchange data and feed modeling for Superset dashboards. Dashed arrows show orchestration triggers and the MinIO return path.
    subgraph canvas["High-level architecture · End-to-end stack"]
        subgraph ribbon[" "]
            direction LR
            sourceStage[/"DATA SOURCES"/]:::stage
            ingestionStage[/"INGESTION"/]:::stage
            storageStage[/"STORAGE"/]:::stage
            modelStage[/"TRANSFORMATION & ANALYSIS"/]:::stage
            visualizationStage[/"VISUALIZATION"/]:::stage
        end
        subgraph architecture[" "]
            direction LR
            subgraph sources["Data sources"]
                direction TB
                web("`**WEB**
            Census · Survey · Admin`"):::external
                %% The unlabeled groups around FTP and Legacy space the source arrows apart.
                subgraph ftpPort[" "]
                ftp("`**FTP**
            Census · Business`"):::external
                end
                db("`**DB Connection**
            CDC · SQL · API`"):::external
                subgraph legacyPort[" "]
                legacy("`**Legacy System**
            Trade data`"):::external
                end
            end
            subgraph k8s["Kubernetes"]
                direction LR
                airflow("`**Workflow Orchestration**
            Apache Airflow`"):::subtle
                nifi("`**Apache NiFi**
            Collect
            route
            transform`")
                trino("`**Trino**
            SQL · data virtualization`")
                minio[("`**MinIO / S3**
            Object store · S3-API`")]:::focal
                model("`**Data Modeling**
            Notebook · Python · R`")
                dashboards("`**Dashboards**
            Superset · reports`")
                airflow -.-> nifi
                airflow -.-> trino
                airflow -.-> model
                nifi --> trino
                nifi --> minio
                trino --> minio
                minio -.-> trino
                trino --> model
                minio --> model
                model --> dashboards
            end
        end
        identity("`**Identity Manager**
        Active Directory`"):::identityBar
        legend["`*■ Focal component* · □ Component · ┄ External source · *→ Primary data path* · ⇢ Orchestration trigger`"]:::legend
    end
    %% Inlet IDs keep the landing ports in the same order as the source cards.
    web inlet1@--> nifi
    ftp inlet2@--> nifi
    db inlet3@--> nifi
    legacy inlet4@--> nifi
    %% Keep the ribbon, architecture, and identity band in order on automatic layouts.
    sourceStage ~~~ ingestionStage ~~~ storageStage ~~~ modelStage ~~~ visualizationStage
    ribbon ~~~ architecture
    architecture ~~~ identity
    linkStyle 4,8 stroke:#bf4520,stroke-width:2px

    style ftpPort fill:none,stroke:none
    style legacyPort fill:none,stroke:none
    style canvas fill:#f5f5f5,stroke:#dcdde2
    style ribbon fill:none,stroke:none
    style architecture fill:none,stroke:none
    style sources fill:#f0f0f1,stroke:#bfc0c0,stroke-dasharray:5 4,rx:8,ry:8
    style k8s fill:#f0f0f1,stroke:#bfc0c0,rx:8,ry:8
    classDef default fill:#ffffff,stroke:#bfc0c0,color:#2d3142
    classDef external fill:#ffffff,stroke:#bfc0c0,color:#2d3142
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef stage fill:#2d3142,stroke:none,color:#ffffff,font-size:12px,font-weight:bold,rx:4,ry:4
    classDef identityBar fill:#e9ebf1,stroke:#c7c9d0,color:#2d3142,width:1420px,x:-710px
    classDef legend fill:none,stroke:none,color:#4f5d75
```

Solid arrows carry data forward. Rust highlights the path through MinIO. Dashed arrows indicate Airflow triggers and the storage return path to Trino.

## Sample prompt

```text
Use the mermaid-design skill (high-level template) to create a left-to-right end-to-end system overview for a SaaS analytics platform:
- Client tier: Web Dashboard and Mobile SDK.
- Edge & API tier: API Gateway routing to an Ingestion Service and a Query Engine (make Query Engine the focal component).
- Data & Platform tier: ClickHouse Warehouse, Postgres Metadata DB, and Object Storage, plus an Observability sidebar.
Place the stage ribbon above the grid, group source cards on the left and platform services on the right, and put cross-cutting identity services in the bottom band. Use rounded orthogonal arrows for data, dashed arrows for orchestration and feedback, and one accent color for the focal path. Keep inlet edge IDs ordered from top to bottom so the arrows enter the receiving card in the same order.
Return one complete native Mermaid block with the editorial theme.
```
