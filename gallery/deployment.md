# Deployment topology

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/deployment.mmd)

**Checkout service, production** — Deployment diagram placing the checkout service across an edge CDN zone, a production Kubernetes zone running ingress and API pods, and a data zone with a primary Postgres instance replicating to a standby.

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
## Sample prompt

```text
Use the mermaid-design skill (deployment template) to create a production cloud deployment topology for a payments API:
- External caller: Mobile & Web Clients connecting over TLS 1.3 to an Edge Load Balancer.
- Private VPC boundary containing an API Cluster (3x replicas, focal highlight) behind the load balancer, a Worker Pool, and a Managed Data boundary with Primary Postgres (read/write store) and Redis Cache (store).
- External dependency outside the VPC: Card Network Gateway called over mTLS.
Return one complete native Mermaid block with the editorial theme.
```
