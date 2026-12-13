# Schedule network (PERT)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/schedule-network.mmd)

**Illustrative five-task schedule** — A branches into B and C, then joins at D before E. Finish is nine days; C has one day of float.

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
    accTitle: Illustrative five-task schedule
    accDescr: A branches into B and C, then joins at D before E. Finish is nine days; C has one day of float.
    scope["`**A: Scope**
    DUR 2 days · ES 0 · EF 2
    LS 0 · LF 2 · TF 0
    CRITICAL`"]:::focal
    build["`**B: Build**
    DUR 4 days · ES 2 · EF 6
    LS 2 · LF 6 · TF 0
    CRITICAL`"]:::focal
    prepare["`**C: Prepare**
    DUR 3 days · ES 2 · EF 5
    LS 3 · LF 6 · TF 1
    FLOAT`"]:::subtle
    integrate["`**D: Integrate**
    DUR 2 days · ES 6 · EF 8
    LS 6 · LF 8 · TF 0
    CRITICAL`"]:::focal
    release["`**E: Release**
    DUR 1 day · ES 8 · EF 9
    LS 8 · LF 9 · TF 0
    CRITICAL`"]:::focal
    scope --> build --> integrate --> release
    scope --> prepare --> integrate
    linkStyle 0,1,2 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
```

Project finish is nine days. All dependencies are finish-to-start with zero lag.

## Sample prompt

```text
Use the mermaid-design skill (schedule-network template) to create a 5-task PERT schedule network diagram showing Early Start / Early Finish and duration on each task:
- A (Spec · 2d) -> parallel branches B (Backend · 4d, critical) and C (Docs · 2d) -> D (Integration · 3d, critical) -> E (Launch · 1d, critical).
- Highlight the critical path tasks (A -> B -> D -> E, total 10 days) in the focal accent color and keep non-critical task C subtle.
Return one complete native Mermaid block with the editorial theme.
```
