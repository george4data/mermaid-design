# Steps

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/steps.mmd)

**From question to shipped decision** — Five equal stages move from framing and research through a focal synthesis step, then decision and release.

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
    accTitle: From question to shipped decision
    accDescr: Five equal stages move from framing and research through a focal synthesis step, then decision and release.
    frame["`**01 · Frame**
    Define the decision and its success signal`"]
    research["`**02 · Research**
    Gather evidence from customers and operators`"]
    synthesize["`**03 · Synthesize**
    Turn observations into one testable direction`"]:::focal
    decide["`**04 · Decide**
    Commit the scope and name the trade-offs`"]
    ship["`**05 · Ship**
    Release, measure, and feed learning forward`"]
    frame --> research --> synthesize --> decide --> ship

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```
## Sample prompt

```text
Use the mermaid-design skill (steps template) to create a clean 5-step horizontal progression ("From incident alert to postmortem"):
- Steps: 01 · Detect, 02 · Triage, 03 · Mitigate (focal step), 04 · Verify, 05 · Review.
- Give each step a concise title and one-line subtitle, connected left-to-right with short transition arrows.
Return one complete native Mermaid block with the editorial theme.
```
