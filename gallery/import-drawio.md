# Imported draw.io request path

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/import-drawio.mmd)

**Order platform — request path** — Architecture diagram showing web and mobile clients entering through an API Gateway, then reaching authentication, orders, Postgres, object storage, and Redis.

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

## Sample prompt

```text
Use the mermaid-design skill (import-drawio template) to create a clean left-to-right request-path architecture diagram for a booking platform:
- User Browser -> API Gateway -> Booking Service (focal) -> Inventory Service -> Bookings DB (store).
- Include an async Notification Bus branching off Booking Service to an Email Worker.
Use grouped boundaries for Edge, Core Services, and Async Processing, with concise protocol labels on arrows.
Return one complete native Mermaid block with the editorial theme.
```
