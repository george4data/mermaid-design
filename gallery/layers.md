# Layer stack

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/layers.mmd)

**AI app stack · Where the work actually happens** — Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.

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
    minNodeWidth: 560
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 28
    rowGap: 8
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      top: {row: 0, column: 0}
      bottom: {row: 6, column: 0}
      ui: {row: 1, column: 0}
      harness: {row: 2, column: 0}
      prompt: {row: 3, column: 0}
      sdk: {row: 4, column: 0}
      weights: {row: 5, column: 0}
---
flowchart TB
    accTitle: AI app stack · Where the work actually happens
    accDescr: Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.
    subgraph canvas["AI app stack · Where the work actually happens"]
        subgraph body[" "]
            top["ABSTRACTION ↑"]:::heading
            top@{ shape: text }
            bottom["SILICON"]:::heading
            bottom@{ shape: text }
            ui["`**L5 · UI surface**
            chat · editor · canvas`"]
            harness["`**L4 · Agent harness**
            tools · memory · loop`"]:::focal
            prompt["`**L3 · Prompt layer**
            system · few-shot · caching`"]
            sdk["`**L2 · SDK / client**
            auth · retries · streaming`"]:::subtle
            weights["`**L1 · Model weights**
            opus · sonnet · haiku`"]:::external
        end
        legend["`*■ Focal layer* · the harness is where most product differentiation lives`"]:::legend
    end


    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef external fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
```

Abstraction runs from the UI at the top to model weights at the bottom.

## Sample prompt

```text
Use the mermaid-design skill (layers template) to create a 5-layer vertical architecture stack ("Modern data stack · Where governance breaks"):
- Layers top-to-bottom: BI & Dashboards, Semantic Layer (highlight as the single focal layer), Transformation (dbt), Cloud Warehouse, Ingestion & CDC.
- Include concise tool examples on each layer and clean editorial shading from top to bottom.
Return one complete native Mermaid block with the editorial theme.
```
