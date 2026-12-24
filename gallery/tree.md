# Taxonomy tree

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/tree.mmd)

**Claude Code skill taxonomy** — Tree diagram showing a Skills root branching into Design, Engineering, and Research categories and their leaf skills.

```mermaid
---
config:
  theme: base
  look: classic
  layout: elk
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
    minNodeWidth: 120
    wrappingWidth: 1200
    nodeSpacing: 24
  elk:
    mergeEdges: true
    considerModelOrder: NODES_AND_EDGES
    forceNodeModelOrder: true
    nodePlacementStrategy: NETWORK_SIMPLEX
---
flowchart TB
    accTitle: Claude Code skill taxonomy
    accDescr: Tree diagram showing a Skills root branching into Design, Engineering, and Research categories and their leaf skills.
    subgraph canvas["Claude Code skill taxonomy"]
        subgraph body[" "]
            skills["`**Skills**`"]:::focal
            design["`**Design**
            ui · visual · ux`"]
            engineering["`**Engineering**
            ship · review · test`"]
            research["`**Research**
            investigate · analyze`"]
            polish["`**polish**
            align · space · rhythm`"]:::subtle
            critique["`**critique**
            hierarchy · density`"]:::subtle
            review["`**review**
            pre-land diff · sql`"]:::subtle
            ship["`**ship**
            merge · deploy · verify`"]:::subtle
            investigate["`**investigate**
            root cause · evidence`"]:::subtle
        end
        legend["`*■ Root · focal* · □ Category branch · ▤ Leaf skill · every branch descends from one idea`"]:::legend
    end
    skills --- design & engineering & research
    design --- polish & critique
    engineering --- review & ship
    research --- investigate
    body ~~~ legend

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (tree template) to create a taxonomy tree ("Observability signal taxonomy"):
- Root: Telemetry Signals.
- Three branches: Metrics (Counters, Histograms, Gauges), Logs (Structured JSON, Audit Events), and Traces (Spans — focal node, Context Propagation).
Keep leaf nodes styled subtly and highlight the single focal node.
Return one complete native Mermaid block with the editorial theme.
```
