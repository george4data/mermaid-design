# Loop / flywheel

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/loop.mmd)

**The self-improving loop** — Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.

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
    columnGap: 60
    rowGap: 34
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      capture: {row: 0, column: 1}
      learn: {row: 1, column: 0}
      research: {row: 1, column: 2}
      memory: {row: 2, column: 1}
      measure: {row: 3, column: 0}
      decide: {row: 3, column: 2}
      act: {row: 4, column: 1}
---
flowchart TB
    accTitle: The self-improving loop
    accDescr: Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.
    subgraph canvas["The self-improving loop"]
        subgraph body[" "]
            capture["`**Capture**
            signals in / intake`"]
            learn["`**Learn**
            playbook updated`"]
            research["`**Research**
            evidence pulled`"]
            memory["`**Shared memory**
            one record, every loop`"]:::hub
            measure["`**Measure**
            outcomes logged`"]
            decide["`**Decide**
            human approves`"]:::focal
            act["`**Act**
            work ships`"]
        end
        legend["`→ Main cycle · ⇢ Writes to shared memory · *■ Human approval*`"]:::legend
    end
    capture --> research
    research --> decide
    decide --> act
    act --> measure
    measure --> learn
    learn --> capture
    capture -.->|SIGNALS| memory
    research -.-> memory
    decide -.-> memory
    act -.->|OUTCOMES| memory
    measure -.-> memory
    learn -.-> memory

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef hub fill:#2d3142,stroke:#2d3142,color:#ffffff
```

The clockwise cycle and central shared-memory writes are preserved. Dotted edges are the shared-state paths.

## Sample prompt

```text
Use the mermaid-design skill (loop template) to create a 6-station clockwise flywheel diagram ("The product discovery loop") around one central shared hub ("Customer Insights Repo"):
- Stations clockwise: 1. Observe, 2. Synthesize, 3. Prioritize (focal human-decision station), 4. Prototype, 5. Test, 6. Ship.
- Connect consecutive stations clockwise with solid arrows and connect each station to the central hub with dotted shared-memory edges.
Return one complete native Mermaid block with the editorial theme.
```
