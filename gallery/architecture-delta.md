# Architecture delta

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/architecture-delta.mmd) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#architecture-delta-export)

**Order fulfilment, before and after** — A durable order queue replaces the legacy dispatcher, Orders API changes from v1 to v2, the fulfilment worker moves without changing implementation, and the storefront and database stay unchanged, with seven component and relationship changes listed between both snapshots.

```mermaid
---
title: "Order fulfilment, before and after"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodeLabel, .label text { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
    .edgeLabel text, .edgeLabel .nodeLabel { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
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
    clusterBkg: "#f5f5f5"
    clusterBorder: "#bfc0c0"
---
block
    %% architecture-delta
    %% A durable order queue replaces the legacy dispatcher, Orders API changes from v1 to v2, the fulfilment worker moves without changing implementation, and the storefront and database stay unchanged, with seven component and relationship changes listed between both snapshots.
    columns 1
    block:frame
        columns 20
        h_before["Before
        Synchronous dispatch · v1"]:6 div1_top[" "] h_changes["Changes
        Four components · three relationships"]:6 div2_top[" "] h_after["After
        Queued fulfilment · v2"]:6
        web1["Storefront
        web:v1"]:6 space c1["01 · CHANGED · Orders API v1 → v2"]:6 space web2["Storefront
        web:v1"]:6
        space:6 space c2["02 · REMOVED · Retire legacy dispatcher"]:6 space space:6
        api1["Orders API
        /orders · v1"]:6 space c3["03 · ADDED · Introduce durable order queue"]:6 space api2["Orders API
        /orders · v2"]:6
        space:6 space c4["04 · MOVED · Fulfilment worker: left → right"]:6 space space:6
        legacy["Legacy dispatcher
        dispatcher:v1"]:6 space c5["05 · REWIRED · Orders API: dispatcher → queue"]:6 space durable["Order queue
        durable · at-least-once"]:6
        space:6 space c6["06 · REMOVED · Dispatcher → worker"]:6 space space:6
        worker1["Fulfilment worker
        fulfilment:v1"]:6 space c7["07 · ADDED · Queue → worker"]:6 space worker2["Fulfilment worker
        fulfilment:v1"]:6
        space:6 space preserved["PRESERVED
        Storefront · database · r1 · r5"]:6 space space:6
        db1[("Orders database
        PostgreSQL")]:6 div1_bot[" "] space:6 div2_bot[" "] db2[("Orders database
        PostgreSQL")]:6
    end

    web1 -- "r1 · HTTPS" --> api1
    api1 -. "r2 · REWIRED" .-> legacy
    legacy -. "r3 · REMOVED" .-> worker1
    worker1 -- "r5 · SQL" --> db1
    web2 -- "r1 · HTTPS" --> api2
    api2 -. "r2 · REWIRED" .-> durable
    durable -- "r4 · ADDED" --> worker2
    worker2 -- "r5 · SQL" --> db2
    div1_top --- div1_bot
    div2_top --- div2_bot

    classDef outer fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class frame outer
    classDef sectionHead fill:none,stroke:none,color:#2d3142,font-weight:bold
    class h_before,h_changes,h_after sectionHead
    classDef dividerAnchor fill:none,stroke:none,color:transparent
    class div1_top,div1_bot,div2_top,div2_bot dividerAnchor
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class web1,web2,c5 plain
    classDef changed fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class api1,api2,c1 changed
    classDef removed fill:#ffffff,stroke:#4f5d75,color:#2d3142,stroke-dasharray:4 4
    class legacy,c2,c6 removed
    classDef moved fill:#ffffff,stroke:#4f5d75,color:#2d3142,stroke-dasharray:2 4
    class worker1,worker2,c4 moved
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    class db1,db2 store
    classDef added fill:#ffffff,stroke:#2d3142,color:#2d3142,stroke-width:2px
    class durable,c3,c7 added
    classDef note fill:none,stroke:none,color:#4f5d75
    class preserved note
```

Two snapshots preserve the unchanged components and links, with color and labels marking the seven changes.

## Sample prompt

```text
Use the mermaid-design skill (architecture-delta template) to create a before-and-after architecture comparison inside one outer frame with three equal columns separated by vertical dividers (Before, Changes, After):
- Before (Sync billing · v1): Web App -> Billing API (changed, focal) -.-> PDF Generator (removed) -.-> Email Sender (moved) -> Invoices DB (unchanged store).
- After (Async billing · v2): Web App -> Billing API v2 (changed, focal) -.-> Invoice Queue (added) -> Email Sender (moved) -> Invoices DB (unchanged store).
- Middle Changes column: list numbered changes 01–07 covering each component and relationship change, plus a PRESERVED summary at the bottom.
Return one complete native Mermaid block with the editorial theme (and keep the %% architecture-delta marker for SVG export).
```
