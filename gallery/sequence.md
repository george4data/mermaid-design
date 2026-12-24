# Sequence diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/sequence.mmd)

**Article request, cold cache** — Sequence diagram showing a cold-cache article request moving from reader and browser through Cloudflare to an Astro origin and analytics beacon.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    rect.actor { rx: 6px; ry: 6px; filter: none; }
    rect[name="reader"] { fill: #e4e5ea; }
    rect[name="cdn"] { fill: #ececec; }
    rect[name="astro"] { fill: #faeae3; stroke: #bf4520; }
    rect[name="analytics"] { fill: #f5f5f5; stroke-dasharray: 5 4; }
    .actor-line { stroke-dasharray: 3 4; stroke: #bfc0c0; }
    text.actor-box { font-weight: 600; }
    .messageText { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace !important; font-size: 11px !important; }
    text.messageText:nth-of-type(3) { transform: translate(118px, 26px); }
    rect.rect { stroke: #f5f5f5 !important; stroke-width: 400px; paint-order: stroke; }
    [data-id="i0"] { stroke: #2e5aa8 !important; }
    [data-id="i7"] { stroke: #bf4520 !important; stroke-width: 2px; stroke-dasharray: none !important; }
  sequence:
    mirrorActors: false
    bottomMarginAdj: 0
    rightAngles: true
    actorFontSize: 13
    messageFontSize: 11
    actorMargin: 90
    width: 160
    height: 52
    messageMargin: 38
    boxMargin: 14
    diagramMarginX: 10
    diagramMarginY: 14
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
    box rgb(245, 245, 245) Article request, cold cache
    participant reader as Reader<br/>Browser
    participant cdn as Cloudflare<br/>Pages cache
    participant astro as Astro Origin<br/>SSR + MDX
    participant analytics as Analytics<br/>Beacon · async
    end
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
