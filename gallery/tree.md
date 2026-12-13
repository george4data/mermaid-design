# Taxonomy tree

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/tree.mmd)

**Claude Code skill taxonomy** — Tree diagram showing a Skills root branching into Design, Engineering, and Research categories and their leaf skills.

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
    accTitle: Claude Code skill taxonomy
    accDescr: Tree diagram showing a Skills root branching into Design, Engineering, and Research categories and their leaf skills.
    root_node["Skills"]:::focal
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
    root_node --- design & engineering & research
    design --- polish & critique
    engineering --- review & ship
    research --- investigate

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
```
## Sample prompt

```text
Use the mermaid-design skill (tree template) to create a taxonomy tree ("Observability signal taxonomy"):
- Root: Telemetry Signals.
- Three branches: Metrics (Counters, Histograms, Gauges), Logs (Structured JSON, Audit Events), and Traces (Spans — focal node, Context Propagation).
Keep leaf nodes styled subtly and highlight the single focal node.
Return one complete native Mermaid block with the editorial theme.
```
