# Data platform integration

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dp-integration.mmd)

**Generic data platform integration topology** — Integration topology showing CRM, POS exports, and an event stream landing in object storage for query, notebooks, dashboards, and a partner API.

```mermaid
---
config:
  theme: base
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
flowchart LR
    accTitle: Generic data platform integration topology
    accDescr: Integration topology showing CRM, POS exports, and an event stream landing in object storage for query, notebooks, dashboards, and a partner API.
    crm(["`**CRM**
    customer records`"]):::external
    pos(["`**POS exports**
    daily CSV batches`"]):::external
    events(["`**Event stream**
    near-real-time events`"]):::external
    subgraph platform["DATA PLATFORM"]
        orchestrator["`**Orchestrator**
    schedules · retries · lineage`"]:::subtle
        objects[("`**Object storage**
    versioned data objects`")]:::focal
        query["`**Query engine**
    federated SQL access`"]:::focal
        orchestrator -.-> objects
        orchestrator -.-> query
        objects -->|READ| query
    end
    bi(["`**BI tool**
    dashboards · reports`"]):::external
    notebooks(["`**Notebooks**
    Python · exploration`"]):::external
    partner(["`**Partner API**
    scoped data products`"]):::external
    identity["`**Identity provider**
    SSO · service identities · policy groups`"]:::subtle
    logging["`**Centralized logging**
    platform events · audit trail · retention`"]:::subtle
    crm -->|REST| objects
    pos -->|CSV| objects
    events -->|EVENTS| objects
    query -->|JDBC| bi
    query -->|KERNEL| notebooks
    query -->|HTTPS| partner
    identity -.->|AUTH| platform
    logging -.->|AUTH| platform
    linkStyle 2,3,4,5,6,7,8 stroke:#bf4520

    %% Align the input sources with the left edge of the platform.
    crm & pos & events ~~~ platform

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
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
