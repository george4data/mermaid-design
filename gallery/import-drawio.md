# Imported draw.io request path

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/import-drawio.mmd)

**Order platform — request path** — Architecture diagram showing web and mobile clients entering through an API Gateway, then reaching authentication, orders, Postgres, object storage, and Redis.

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
    minNodeWidth: 120
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 88
    rowGap: 40
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      clients: {row: 0, column: 0}
      web: {row: 0, column: 0}
      mobile: {row: 1, column: 0}
      core: {row: 0, column: 1}
      gateway: {row: 1, column: 0}
      orders: {row: 1, column: 1}
      auth: {row: 0, column: 1}
      data: {row: 0, column: 2}
      postgres: {row: 1, column: 0}
      archive: {row: 2, column: 0}
      redis: {row: 0, column: 0}
---
flowchart LR
    accTitle: Order platform — request path
    accDescr: Architecture diagram showing web and mobile clients entering through an API Gateway, then reaching authentication, orders, Postgres, object storage, and Redis.
    subgraph canvas["Order platform — request path"]
        subgraph body[" "]
            subgraph clients["EDGE"]
                web["`**Web App**`"]:::external
                mobile["`**Mobile App**`"]:::external
            end
            subgraph core["CORE SERVICES"]
                gateway["`**API Gateway**
                single entry point`"]:::focal
                orders["`**Orders Service**
                order write`"]
                auth["`**Auth Service**
                token check`"]
            end
            subgraph data["DATA"]
                postgres[("`**Postgres**
                orders`")]:::subtle
                archive[("`**Object Store**
                archive`")]:::subtle
                redis[("`**Redis**
                sessions`")]:::subtle
            end
        end
        legend["`*■ Focal* · □ Service · ▤ Store / client · **→ HTTP call** · → Internal call · ⇢ Async`"]:::legend
    end
    web e1@-->|HTTPS| gateway
    mobile e2@-->|HTTPS| gateway
    gateway -->|ROUTE| orders
    gateway -->|VERIFY| auth
    orders e3@-->|SQL| postgres
    orders e4@-.->|ARCHIVE| archive
    auth e5@-.->|CACHE| redis
    linkStyle 0,1 color:#2e5aa8,stroke:#2e5aa8,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef external fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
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
