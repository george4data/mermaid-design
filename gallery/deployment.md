# Deployment topology

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/deployment.mmd)

**Checkout service, production** — Deployment diagram placing the checkout service across an edge CDN zone, a production Kubernetes zone running ingress and API pods, and a data zone with a primary Postgres instance replicating to a standby.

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
    minNodeWidth: 104
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 72
    rowGap: 52
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      edge: {row: 0, column: 0}
      cdn: {row: 0, column: 0}
      prod: {row: 0, column: 1}
      ingress: {row: 0, column: 0}
      app: {row: 1, column: 0}
      data: {row: 0, column: 2}
      primary: {row: 0, column: 0}
      standby: {row: 1, column: 0}
---
flowchart LR
    accTitle: Checkout service, production
    accDescr: Deployment diagram placing the checkout service across an edge CDN zone, a production Kubernetes zone running ingress and API pods, and a data zone with a primary Postgres instance replicating to a standby.
    subgraph canvas["Checkout service, production"]
        subgraph body[" "]
            subgraph edge["EDGE"]
                cdn["`**Cloudflare**
                edge-cache · v1.2`"]:::subtle
            end
            subgraph prod["PROD / EU-WEST-1"]
                ingress["`**ingress**
                nginx-ingress · v1.11`"]
                app["`**app ×3**
                checkout-api · v2.4.1
                sidecar-otel · v0.9`"]
                app@{ shape: st-rect }
            end
            subgraph data["DATA"]
                primary[("`**rds-primary**
                postgres · 16.2`")]:::focal
                standby[("`**rds-standby**
                postgres · 16.2`")]:::subtle
            end
        end
        legend["`*■ Focal / primary* · □ Infra node · ▤ Store / managed · **→ Cross-zone** · *⇢ Replication* · → In-zone call`"]:::legend
    end
    cdn -->|HTTPS:443| ingress
    ingress -->|HTTP:8080| app
    app -->|TLS:5432| primary
    primary -.->|WAL STREAM| standby
    linkStyle 0,2 color:#2e5aa8,stroke:#2e5aa8,stroke-width:1.5px
    linkStyle 3 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (deployment template) to create a production cloud deployment topology for a payments API:
- External caller: Mobile & Web Clients connecting over TLS 1.3 to an Edge Load Balancer.
- Private VPC boundary containing an API Cluster (3x replicas, focal highlight) behind the load balancer, a Worker Pool, and a Managed Data boundary with Primary Postgres (read/write store) and Redis Cache (store).
- External dependency outside the VPC: Card Network Gateway called over mTLS.
Return one complete native Mermaid block with the editorial theme.
```
