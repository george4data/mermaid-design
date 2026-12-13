# Architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/architecture.mmd)

**Content site in production** — Architecture diagram showing reader requests moving through Cloudflare to an Astro origin, MDX bundle, and content CMS.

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
## Sample prompt

```text
Use the mermaid-design skill (architecture template) to create a left-to-right production architecture diagram for a documentation portal:
- External actor: Developer (Browser) calling Fastly CDN over HTTPS, with a dashed RESP return arrow.
- Core services: Fastly CDN forwarding cache misses over SSR to a Next.js App Server (make Next.js App Server the single focal highlight).
- Grouped boundary ("CONTENT"): Docs Repo (Markdown files) read via READ MD, and Media Store (images and PDFs, styled as a data store) queried via QUERY.
Return one complete native Mermaid block with the editorial theme.
```
