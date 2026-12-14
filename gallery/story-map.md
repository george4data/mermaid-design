# User story map

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/story-map.mmd)

**Reporting, first release · User story map** — User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.

```mermaid
---
title: "Reporting, first release · User story map"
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
    %% User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.
    columns 5
    space r1c2["1 · Find the data"] r1c3["2 · Build the report"] r1c4["3 · Share it"] r1c5["4 · Trust it"]
    r2c1["WALKING SKELETON"] r2c2["Search datasets · Preview rows"] r2c3["Pick columns · Add a chart"] r2c4["Send a link"] r2c5["Check freshness"]
    r3c1["MVP"] r3c2["Keyword search · RPT-101 · 3pt"] r3c3["Table + one chart · RPT-102 · 5pt"] r3c4["Public link · RPT-103 · 2pt"] r3c5["Last-updated stamp · RPT-104 · 1pt"]
    r4c1["RELEASE CUT"]:5
    r5c1["RELEASE 2"] r5c2["Saved filters · RPT-110 · 3pt"] space r5c4["Scheduled email · RPT-112 · 5pt"] r5c5["Row-level permissions · RPT-114 ·
    3pt · RISK"]
    r6c1["LATER"] r6c2["Natural-language query · RPT-120 ·
    8pt"] space space r6c5["Alerting on anomalies · RPT-121 ·
    5pt"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c4,r1c5,r2c1,r3c1,r4c1,r5c1,r6c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r2c4,r2c5,r3c2,r3c3,r3c4,r3c5,r5c2,r5c4,r6c2,r6c5 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r5c5 focal
```
## Sample prompt

```text
Use the mermaid-design skill (story-map template) to create a user story map for a billing dashboard's first release:
- Row 1 (Activities): Connect accounts, Track spend, Set alerts, Export reports.
- Row 2 (Walking skeleton): one core user task under each activity.
- Row 3 (Release 1 · MVP): four baseline stories, followed by a full-width MVP RELEASE CUT divider row, then Row 5 (Release 2) with the riskiest bet ("Multi-currency tax reconciliation") highlighted as the single focal card.
Return one complete native Mermaid block with the editorial theme.
```
