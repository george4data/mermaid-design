# Loop / flywheel

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/loop.mmd)

**The self-improving loop** — Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.

```mermaid
---
title: "The self-improving loop"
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
block
    %% Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.
    columns 5
    space:2 r1c2["Capture
    signals in / intake"] space:2
    r2c1["Learn
    playbook updated"] space:3 r2c3["Research
    evidence pulled"]
    space:2 r3c2["Shared memory
    one record, every loop"] space:2
    r4c1["Measure
    outcomes logged"] space:3 r4c3["Decide
    human approves"]
    space:2 r5c2["Act
    work ships"] space:2
    r1c2 --> r2c3
    r2c3 --> r4c3
    r4c3 --> r5c2
    r5c2 --> r4c1
    r4c1 --> r2c1
    r2c1 --> r1c2
    r1c2 -.-> r3c2
    r2c3 -.-> r3c2
    r4c3 -.-> r3c2
    r5c2 -.-> r3c2
    r4c1 -.-> r3c2
    r2c1 -.-> r3c2

    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r1c2,r2c1,r2c3,r4c1,r5c2 plain
    classDef memory fill:#2d3142,stroke:#2d3142,color:#ffffff
    class r3c2 memory
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c3 focal
```

The clockwise cycle and central shared-memory writes are preserved. Dotted edges are the shared-state paths.

## Sample prompt

```text
Use the mermaid-design skill (loop template) to create a 6-station clockwise flywheel diagram ("The product discovery loop") around one central shared hub ("Customer Insights Repo"):
- Stations clockwise: 1. Observe, 2. Synthesize, 3. Prioritize (focal human-decision station), 4. Prototype, 5. Test, 6. Ship.
- Connect consecutive stations clockwise with solid arrows and connect each station to the central hub with dotted shared-memory edges.
Return one complete native Mermaid block with the editorial theme.
```
