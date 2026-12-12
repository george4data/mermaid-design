# Systems and architecture

[All screenshot templates](README.md#screenshot-templates)

## architecture

**Content site in production**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/architecture.mmd)

```mermaid
flowchart LR
    accTitle: Content site in production
    accDescr: Architecture diagram showing reader requests moving through Cloudflare to an Astro origin, MDX bundle, and content CMS.
    reader(["`**Reader**
    Browser`"]):::external
    cdn["`**Cloudflare**
    Pages · cache`"]
    astro["`**Astro Origin**
    SSR + MDX`"]:::focal
    subgraph content["CONTENT"]
        mdx["`**MDX Bundle**
    src/content/*.mdx`"]
        cms["`**Content CMS**
    assets · og images`"]:::store
    end
    reader -->|HTTPS| cdn -->|SSR| astro
    cdn -.->|RESP| reader
    astro -->|READ MDX| mdx
    astro -->|QUERY| cms
    style content fill:#f5f5f5,stroke:#bfc0c0
    linkStyle 0 stroke:#2e5aa8
    linkStyle 1 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
```

## architecture-delta

**Order fulfilment, before and after**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/architecture-delta.mmd)

```mermaid
flowchart LR
    accTitle: Order fulfilment, before and after
    accDescr: A durable order queue replaces the legacy dispatcher, Orders API changes from v1 to v2, the fulfilment worker moves without changing implementation, and the storefront and database stay unchanged, with seven component and relationship changes listed between both snapshots.
    subgraph before["Before · Synchronous dispatch · v1"]
        direction TB
        web1["`**Storefront**
    web:v1`"] -->|r1 · HTTPS| api1["`**Orders API**
    /orders · v1`"]:::operator
        api1 -.->|r2 · REWIRED| legacy["`**Legacy dispatcher**
    dispatcher:v1`"]:::remove
        legacy -.->|r3 · REMOVED| worker1["`**Fulfilment worker**
    fulfilment:v1`"]:::blue
        worker1 -->|r5 · SQL| db1[("`**Orders database**
    PostgreSQL`")]:::store
    end
    subgraph after["After · Queued fulfilment · v2"]
        direction TB
        web2["`**Storefront**
    web:v1`"] -->|r1 · HTTPS| api2["`**Orders API**
    /orders · v2`"]:::operator
        api2 -.->|r2 · REWIRED| durable["`**Order queue**
    durable · at-least-once`"]:::add
        durable -->|r4 · ADDED| worker2["`**Fulfilment worker**
    fulfilment:v1`"]:::blue
        worker2 -->|r5 · SQL| db2[("`**Orders database**
    PostgreSQL`")]:::store
    end
    subgraph changes["Changes · Four components · three relationships"]
        direction TB
        c1["01 · CHANGED · Orders API v1 → v2"]:::operator
        c2["02 · REMOVED · Retire legacy dispatcher"]:::remove
        c3["03 · ADDED · Introduce durable order queue"]:::add
        c4["04 · MOVED · Fulfilment worker: left → right"]:::blue
        c5["05 · REWIRED · Orders API: dispatcher → queue"]
        c6["06 · REMOVED · Dispatcher → worker"]:::remove
        c7["07 · ADDED · Queue → worker"]:::add
        c1 ~~~ c2 ~~~ c3 ~~~ c4 ~~~ c5 ~~~ c6 ~~~ c7
    end
    before ~~~ changes ~~~ after

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef operator fill:#f7f1e7,stroke:#9c7947,color:#2d3142
    classDef remove fill:#fae9e6,stroke:#a94333,color:#5e2218,stroke-dasharray:4 3
    classDef blue fill:#e1eaf4,stroke:#5e7a9b,color:#2d3142
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    classDef add fill:#e7f0e6,stroke:#546e4b,color:#27362a
```

Two snapshots preserve the unchanged components and links, with color and labels marking the seven changes.

## dependency

**TypeScript monorepo dependency graph**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/dependency.mmd)

```mermaid
flowchart TB
    accTitle: TypeScript monorepo dependency graph
    accDescr: Ranked dependency graph of a TypeScript monorepo showing shared-types as the highest fan-in package with four dependents, and one back-edge cycle from utils into shared-types.
    web["`**web**
    apps/web · 0 IN`"]
    admin["`**admin**
    apps/admin · 0 IN`"]
    api["`**api**
    services/api · 2 IN`"]
    ui["`**ui-kit**
    packages/ui-kit · 2 IN`"]
    shared["`**shared-types**
    packages/shared-types · 4 IN`"]:::focal
    db["`**db**
    services/db · 1 IN`"]
    tokens["`**tokens**
    packages/tokens · 1 IN`"]:::subtle
    utils["`**utils**
    packages/utils · 1 IN`"]
    zod["`**zod**
    v3.23 · npm · 1 IN`"]:::external
    web --> api
    web --> ui
    admin --> ui
    admin --> api
    api --> shared
    api ---> db
    ui --> shared
    ui --> tokens
    db --> shared
    shared --> utils
    shared --> zod
    utils -.->|CYCLE| shared
    linkStyle 11 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
```

## deployment

**Checkout service, production**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/deployment.mmd)

```mermaid
flowchart LR
    accTitle: Checkout service, production
    accDescr: Deployment diagram placing the checkout service across an edge CDN zone, a production Kubernetes zone running ingress and API pods, and a data zone with a primary Postgres instance replicating to a standby.
    subgraph edge["EDGE"]
        cdn["`**Cloudflare**
    edge-cache · v1.2`"]:::external
    end
    subgraph prod["PROD / EU-WEST-1"]
        ingress["`**ingress**
    nginx-ingress · v1.11`"]
        app["`**app ×3**
    checkout-api · v2.4.1
    sidecar-otel · v0.9`"]
        ingress -->|HTTP:8080| app
    end
    subgraph data["DATA"]
        primary[("`**rds-primary**
    postgres · 16.2`")]:::focal
        standby[("`**rds-standby**
    postgres · 16.2`")]:::store
        primary -.->|WAL STREAM| standby
    end
    cdn -->|HTTPS:443| ingress
    app -->|TLS:5432| primary
    linkStyle 2,3 stroke:#2e5aa8

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
```

## dp-integration

**Generic data platform integration topology**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/dp-integration.mmd)

```mermaid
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

## high-level

**High-level architecture · End-to-end stack**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/high-level.mmd)

```mermaid
flowchart LR
    accTitle: High-level architecture · End-to-end stack
    accDescr: Architecture diagram showing data sources moving through Apache NiFi and MinIO into Trino, data modeling, and Superset dashboards, with Airflow orchestration.
    subgraph sources["DATA SOURCES"]
        web["`**WEB**
    Census · Survey · Admin`"]:::external
        ftp["`**FTP**
    Census · Business`"]:::external
        db["`**DB Connection**
    CDC · SQL · API`"]:::external
        legacy["`**Legacy System**
    Trade data`"]:::external
    end
    subgraph k8s["Kubernetes"]
        airflow["`**Orchestration / Workflow Automation**
    Apache Airflow`"]:::subtle
        nifi["`**Apache NiFi**
    Collect · route · transform`"]
        trino["`**Trino**
    SQL · data virtualization`"]
        minio[("`**MinIO / S3**
    Object store · S3-API`")]:::focal
        model["`**Data Modeling**
    Notebook · Python · R`"]
        dashboards["`**Dashboards**
    Superset · reports`"]
        identity["`**Identity Manager**
    Active Directory`"]:::subtle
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
    web --> nifi
    ftp --> nifi
    db --> nifi
    legacy --> nifi
    linkStyle 4,8 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

## import-drawio

**Order platform — request path**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/import-drawio.mmd)

```mermaid
flowchart LR
    accTitle: Order platform — request path
    accDescr: Architecture diagram showing web and mobile clients entering through an API Gateway, then reaching authentication, orders, Postgres, object storage, and Redis.
    subgraph edge["EDGE"]
        web(["Web App"]):::external
        mobile(["Mobile App"]):::external
    end
    subgraph core["CORE SERVICES"]
        gateway["`**API Gateway**
    single entry point`"]:::focal
        auth["`**Auth Service**
    token check`"]
        orders["`**Orders Service**
    order write`"]
    end
    subgraph stores["DATA"]
        pg[("`**Postgres**
    orders`")]:::store
        object[("`**Object Store**
    archive`")]:::store
        redis[("`**Redis**
    sessions`")]:::store
    end
    web -->|HTTPS| gateway
    mobile -->|HTTPS| gateway
    gateway -->|VERIFY| auth
    gateway -->|ROUTE| orders
    orders -->|SQL| pg
    orders -.->|ARCHIVE| object
    auth -.->|CACHE| redis

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
```

Mermaid recreation of the upstream draw.io import example.

## it-state

**Northwind Retail current IT landscape**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/it-state.mmd)

```mermaid
flowchart LR
    accTitle: Northwind Retail current IT landscape
    accDescr: Three zones show collection, processing, and dissemination through manual file handoffs.
    subgraph collection["COLLECTION"]
        pos["`**Point-of-Sale Exports**
    nightly · CSV`"]
        online["`**Online Store Export**
    orders · flat file`"]
        supplier["`**Supplier Price Lists**
    external · XLSX`"]:::external
    end
    subgraph process["PROCESSING"]
        drive["`**Shared Drive**
    no version control
    department folders`"]:::focal
        sheets["`**Spreadsheet Handoffs**
    local workbooks · macros
    manual reconciliation`"]
        rdbms[("`**On-prem RDBMS**
    inventory · finance`")]:::store
        drive -.->|COPY| sheets
        sheets -->|LOAD| rdbms
    end
    subgraph output["DISSEMINATION"]
        portal["`**Reporting Portal**
    manual refresh`"]:::focal
        packs["`**Email Report Packs**
    weekly · PDF`"]
        regional["`**Regional Managers**
    12 store regions`"]
        portal -->|PDF| packs
        packs -.->|EMAIL| regional
    end
    pos -->|CSV| drive
    online -->|EXPORT| drive
    supplier -.->|XLSX| drive
    sheets -->|XLSX| portal

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
```
