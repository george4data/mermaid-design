# Dependency graph

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dependency.mmd)

**TypeScript monorepo dependency graph** — Ranked dependency graph of a TypeScript monorepo showing shared-types as the highest fan-in package with four dependents, and one back-edge cycle from utils into shared-types.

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
    packages/shared-types · 4 IN`"]
    db["`**db**
    services/db · 1 IN`"]
    tokens["`**tokens**
    packages/tokens · 1 IN`"]:::subtle
    utils["`**utils**
    packages/utils · 1 IN`"]
    zod["`**zod**
    v3.23 · npm · 1 IN`"]:::external
    web --> api
    admin --> api
    web --> ui
    admin --> ui
    api --> shared
    api --> db
    ui --> shared
    ui --> tokens
    db --> shared
    shared --> utils
    shared --> zod
    utils -.->|CYCLE| shared
    %% Hidden labelled links keep tokens and zod on the same rank as utils.
    shared ~~~|"tokens"| tokens
    shared ~~~|"zod"| zod
    linkStyle 11 stroke:#bf4520,stroke-width:2px
    linkStyle 12,13 color:transparent

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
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
