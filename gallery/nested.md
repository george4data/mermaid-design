# Nested hierarchy

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/nested.mmd)

**The Project Guidance Hierarchy** — Nested diagram showing how project guidance inherits broader scopes from the global, vault, business, and marketing levels.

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
    minNodeWidth: 520
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 72
    rowGap: 44
    containerPadding: 0
    titleGap: 4
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      global: {row: 0, column: 0}
      vault: {row: 0, column: 0}
      business: {row: 0, column: 0}
      marketing: {row: 0, column: 0}
      project: {row: 0, column: 0}
---
flowchart LR
    accTitle: The Project Guidance Hierarchy
    accDescr: Nested diagram showing how project guidance inherits broader scopes from the global, vault, business, and marketing levels.
    subgraph canvas["THE PROJECT GUIDANCE HIERARCHY"]
        subgraph body[" "]
            subgraph global["~/.claude/ (global)"]
                subgraph vault["~/vault/ (notes)"]
                    subgraph business["/business"]
                        subgraph marketing["/marketing"]
                            project["`**PROJECT GUIDANCE**
                            /project · inherits every level above`"]:::focal
                        end
                    end
                end
            end
        end
        legend["`structure IS the index · no imports, no configuration`"]:::legend
    end
    style global fill:#f1f1f2,stroke:#bfc0c0
    style vault fill:#eceded,stroke:#a9acb3
    style business fill:#e7e8ea,stroke:#8f95a3
    style marketing fill:#e1e3e7,stroke:#4f5d75

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (nested template) to create a nested containment hierarchy ("Configuration Precedence Hierarchy"):
- Four nested boundaries from outermost to innermost: Organization Defaults -> Repository Config -> Environment Overrides -> Runtime CLI Flags (focal innermost layer).
- Include one concise rule or example inside each nested boundary.
Return one complete native Mermaid block with the editorial theme.
```
