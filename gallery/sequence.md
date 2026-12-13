# Sequence diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/sequence.mmd)

**Article request, cold cache** — Sequence diagram showing a cold-cache article request moving from reader and browser through Cloudflare to an Astro origin and analytics beacon.

```mermaid
---
config:
  theme: base
  themeVariables:
    background: "#f5f5f5"
    actorBkg: "#ffffff"
    actorBorder: "#4f5d75"
    actorTextColor: "#2d3142"
    actorLineColor: "#bfc0c0"
    signalColor: "#4f5d75"
    signalTextColor: "#2d3142"
    activationBkgColor: "#e9ebf1"
    activationBorderColor: "#4f5d75"
    noteBkgColor: "#faeae3"
    noteBorderColor: "#bf4520"
    noteTextColor: "#2d3142"
    labelBoxBkgColor: "#ececec"
    labelBoxBorderColor: "#bfc0c0"
    labelTextColor: "#2d3142"
    loopTextColor: "#2d3142"
---
sequenceDiagram
    accTitle: Article request, cold cache
    accDescr: Sequence diagram showing a cold-cache article request moving from reader and browser through Cloudflare to an Astro origin and analytics beacon.
    participant reader as Reader · Browser
    participant cdn as Cloudflare · Pages cache
    participant astro as Astro Origin · SSR + MDX
    participant analytics as Analytics · Beacon
    reader->>+cdn: GET /ARTICLES/SLUG
    cdn->>+astro: CACHE MISS · ORIGIN
    astro->>astro: RENDER MDX
    astro-->>-cdn: 200 · HTML + MAX-AGE
    cdn-->>-reader: 200 · EDGE-CACHED
    reader--)analytics: PAGEVIEW BEACON
```
## Sample prompt

```text
Use the mermaid-design skill (sequence template) to create a sequence diagram for an authenticated API request with token refresh:
- Participants in first-use order: Web App · Browser, API Gateway · Edge, Auth Service · OAuth2, Billing API · Core.
- Show GET /invoices returning 401 expired, Web App calling POST /token on Auth Service with activation bar, receiving a new JWT, retrying GET /invoices, and Billing API returning 200 JSON.
Use solid calls, dashed replies, and the editorial theme.
```
