# Nested hierarchy

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/nested.mmd)

**The Project Guidance Hierarchy** — Nested diagram showing how project guidance inherits broader scopes from the global, vault, business, and marketing levels.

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
    accTitle: The Project Guidance Hierarchy
    accDescr: Nested diagram showing how project guidance inherits broader scopes from the global, vault, business, and marketing levels.
    subgraph global_scope["~/.claude/ (global)"]
        subgraph vault["~/vault/ (notes)"]
            subgraph business["/business"]
                subgraph marketing["/marketing"]
                    subgraph project["/project"]
                        guidance["`**PROJECT GUIDANCE**
    inherits every level above
    no imports, no configuration
    structure IS the index`"]:::focal
                    end
                end
            end
        end
    end
    style global_scope fill:#f5f5f5,stroke:#9c9fab
    style vault fill:#f1f2f4,stroke:#9c9fab
    style business fill:#e9ebf1,stroke:#9c9fab
    style marketing fill:#e1e4ed,stroke:#9c9fab
    style project fill:#faeae3,stroke:#bf4520

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```
## Sample prompt

```text
Use the mermaid-design skill (nested template) to create a nested containment hierarchy ("Configuration Precedence Hierarchy"):
- Four nested boundaries from outermost to innermost: Organization Defaults -> Repository Config -> Environment Overrides -> Runtime CLI Flags (focal innermost layer).
- Include one concise rule or example inside each nested boundary.
Return one complete native Mermaid block with the editorial theme.
```
