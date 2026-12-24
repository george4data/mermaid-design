# Dependency graph

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dependency.mmd)

**TypeScript monorepo dependency graph** — Ranked dependency graph of a TypeScript monorepo showing shared-types as the highest fan-in package with four dependents, and one back-edge cycle from utils into shared-types.

```mermaid
---
config:
  theme: base
  look: classic
  layout: layered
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
    minNodeWidth: 130
    wrappingWidth: 1200
  layered:
    edgeRouting: rounded
    lineHops: arc
---
flowchart TB
    accTitle: TypeScript monorepo dependency graph
    accDescr: Ranked dependency graph of a TypeScript monorepo showing shared-types as the highest fan-in package with four dependents, and one back-edge cycle from utils into shared-types.
    subgraph canvas["TypeScript monorepo dependency graph"]
        subgraph body[" "]
            web["`**web**
            apps/web · 0 in`"]
            admin["`**admin**
            apps/admin · 0 in`"]
            api["`**api**
            services/api · 2 in`"]
            uikit["`**ui-kit**
            packages/ui-kit · 2 in`"]
            db["`**db**
            services/db · 1 in`"]
            types["`**shared-types**
            packages/shared-types · 4 in`"]
            tokens["`**tokens**
            packages/tokens · 1 in`"]:::subtle
            utils["`**utils**
            packages/utils · 1 in`"]
            zod["`**zod**
            v3.23 · npm · 1 in`"]:::subtle
        end
        legend["`□ Internal package · ▤ Leaf / third-party · *⇢ Cycle (back-edge)* · “in” counts dependents`"]:::legend
    end
    web --> api & uikit
    admin --> api & uikit
    api --> db & types
    uikit --> types
    uikit ---> tokens
    db --> types
    types --> utils & zod
    utils -.->|CYCLE| types
    linkStyle 11 color:#bf4520,stroke:#bf4520,stroke-width:1.5px
    body ~~~ legend

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (dependency template) to create a left-to-right monorepo package dependency graph with three layers:
- Apps: web-app, admin-portal, cli-tool.
- Shared packages: ui-kit, api-client, domain-core (make domain-core the single focal hub depended on by every package).
- Base utilities: logger, config-schema (styled as subtle leaf packages).
Show directed edges from consumers to dependencies and flag any cross-app shared dependency clearly.
Return one complete native Mermaid block with the editorial theme.
```
