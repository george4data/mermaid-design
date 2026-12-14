# Flowchart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/flowchart.mmd)

**Should you write this as a skill?** — Flowchart showing when a new workflow should stay manual, become a project note, or be written as a reusable skill.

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
    accTitle: Should you write this as a skill?
    accDescr: Flowchart showing when a new workflow should stay manual, become a project note, or be written as a reusable skill.
    start(["New workflow"])
    manual["Do it manually once"]
    repeat{"Will you repeat it #gt;3 times?"}
    reuse{"Reusable across projects?"}
    one_off(["One-off · keep manual"]):::subtle
    note(["Project note · project-scoped"]):::subtle
    skill(["Write a skill · reusable + assets"]):::focal
    start --> manual --> repeat
    repeat --->|NO| one_off
    repeat -->|YES| reuse
    reuse --->|NO| note
    reuse -->|YES| skill
    linkStyle 5 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```
## Sample prompt

```text
Use the mermaid-design skill (flowchart template) to create a top-to-bottom decision flowchart titled "Should this become a shared microservice?":
- Start: New backend capability -> Build as a module in the monolith first -> Decision 1: "Needs independent scaling?" (NO -> Keep as monolith module [subtle], YES -> Decision 2: "Owned by a separate team?" -> NO -> Internal shared package [subtle], YES -> Extract microservice · clear SLA + contract [focal]).
Highlight the final YES branch arrow in the accent color.
Return one complete native Mermaid block with the editorial theme.
```
