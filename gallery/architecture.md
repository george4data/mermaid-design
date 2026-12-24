# Architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/architecture.mmd)

**Content site in production** — Architecture diagram showing reader requests moving through Cloudflare to an Astro origin, MDX bundle, and content CMS.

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
    rowGap: 44
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      reader: {row: 0, column: 0}
      edge: {row: 0, column: 1}
      origin: {row: 0, column: 2}
      content: {row: 0, column: 3}
      mdx: {row: 0, column: 0}
      cms: {row: 1, column: 0}
---
flowchart LR
    accTitle: Content site in production
    accDescr: Architecture diagram showing reader requests moving through Cloudflare to an Astro origin, MDX bundle, and content CMS.
    subgraph canvas["Content site in production"]
        subgraph body[" "]
            reader["`**Reader**
            Browser`"]:::external
            edge["`**Cloudflare**
            Pages · cache`"]:::subtle
            origin["`**Astro Origin**
            SSR + MDX`"]:::focal
            subgraph content["CONTENT"]
                mdx["`**MDX Bundle**
                src/content/*.mdx`"]
                cms[("`**Content CMS**
                assets · og images`")]:::subtle
            end
        end
        legend["`*■ Focal / origin* · □ Service · ▤ Store / external · **→ HTTP request** · *→ Primary flow* · ⇢ Response`"]:::legend
    end
    reader -->|HTTPS| edge
    edge -.-> reader
    edge -->|SSR| origin
    origin e1@-->|READ MDX| mdx
    origin e2@-->|QUERY| cms
    linkStyle 0 color:#2e5aa8,stroke:#2e5aa8,stroke-width:1.5px
    linkStyle 2 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef external fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (architecture template) to create a left-to-right production architecture diagram for a documentation portal:
- External actor: Developer (Browser) calling Fastly CDN over HTTPS, with a dashed RESP return arrow.
- Core services: Fastly CDN forwarding cache misses over SSR to a Next.js App Server (make Next.js App Server the single focal highlight).
- Grouped boundary ("CONTENT"): Docs Repo (Markdown files) read via READ MD, and Media Store (images and PDFs, styled as a data store) queried via QUERY.
Return one complete native Mermaid block with the editorial theme.
```
