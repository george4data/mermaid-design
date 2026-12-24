# Flowchart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/flowchart.mmd)

**Should you write this as a skill?** — Flowchart showing when a new workflow should stay manual, become a project note, or be written as a reusable skill.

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
    minNodeWidth: 130
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 84
    rowGap: 40
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      start: {row: 0, column: 0}
      manual: {row: 1, column: 0}
      repeat: {row: 2, column: 0}
      one_off: {row: 2, column: 1}
      reuse: {row: 3, column: 0}
      note: {row: 3, column: 1}
      skill: {row: 4, column: 0}
---
flowchart TB
    accTitle: Should you write this as a skill?
    accDescr: Flowchart showing when a new workflow should stay manual, become a project note, or be written as a reusable skill.
    subgraph canvas["Should you write this as a skill?"]
        subgraph body[" "]
            start(["`**New workflow**`"]):::subtle
            manual["`**Do it manually once**`"]
            repeat{"`**Will you repeat**
            **it #gt;3 times?**`"}
            one_off(["`**One-off**
            keep manual`"]):::subtle
            reuse{"`**Reusable across**
            **projects?**`"}
            note(["`**Project note**
            project-scoped`"]):::subtle
            skill(["`**Write a skill**
            reusable + assets`"]):::focal
        end
        legend["`⬭ Start / end · □ Step · ◇ Decision · *→ Happy path* · → Branch`"]:::legend
    end
    start --> manual --> repeat
    repeat -->|NO| one_off
    repeat -->|YES| reuse
    reuse -->|NO| note
    reuse -->|YES| skill
    linkStyle 5 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (flowchart template) to create a top-to-bottom decision flowchart titled "Should this become a shared microservice?":
- Start: New backend capability -> Build as a module in the monolith first -> Decision 1: "Needs independent scaling?" (NO -> Keep as monolith module [subtle], YES -> Decision 2: "Owned by a separate team?" -> NO -> Internal shared package [subtle], YES -> Extract microservice · clear SLA + contract [focal]).
Highlight the final YES branch arrow in the accent color.
Return one complete native Mermaid block with the editorial theme.
```
