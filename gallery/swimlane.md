# Swimlane diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/swimlane.mmd)

**Publishing an article** — Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.

```mermaid
---
title: "Publishing an article"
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
    %% Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.
    %% Space tracks leave room for the connectors.
    columns 47
    r1c1["AUTHOR"]:5 space:2 r1c2["Draft MDX
    src/content/…"]:5 space:2 r1c3["Open PR
    gh pr create"]:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 space:5
    space:47
    r2c1["REVIEWER"]:5 space:2 space:5 space:2 space:5 space:2 r2c4["Review content
    fact-check · voice"]:5 space:2 space:5 space:2 space:5 space:2 space:5
    space:47
    r3c1["EDITOR"]:5 space:2 space:5 space:2 space:5 space:2 r3c4["Polish copy
    style · line edits"]:5 space:2 r3c5["Approve merge
    squash · main"]:5 space:2 space:5 space:2 space:5
    space:47
    r4c1["CI / CD"]:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 r4c6["Build
    astro build"]:5 space:2 r4c7["Deploy
    cloudflare pages"]:5
    r1c2 --> r1c3
    r1c3 -- "HANDOFF" --> r2c4
    r2c4 -- "REVISE" --> r3c4
    r3c4 --> r3c5
    r3c5 -- "DEPLOY TRIGGER" --> r4c6
    r4c6 --> r4c7

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r2c1,r3c1,r4c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r1c2,r1c3,r2c4,r3c4,r3c5,r4c6 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c7 focal
```

The four role lanes retain their original diagonal handoffs.

## Sample prompt

```text
Use the mermaid-design skill (swimlane template) to create a 4-lane horizontal swimlane diagram ("Shipping a database migration"):
- Lanes: Developer, DBA Reviewer, CI Pipeline, Production.
- Trace 6 stages left-to-right from writing the migration script through schema review (focal gate), dry-run check, backup snapshot, zero-downtime apply, and metric verification, with clean diagonal handoffs between lanes.
Return one complete native Mermaid block with the editorial theme.
```
