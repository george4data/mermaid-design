# Event modeling

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/event-modeling.mmd)

**Illustrative event modeling** — Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.

```mermaid
---
title: "Illustrative event modeling"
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
    %% Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.
    %% Space tracks leave room for the connectors.
    columns 4
    space r1c2["01 SUBMIT"] r1c3["02 PUBLISH"] r1c4["03 CLOSE"]
    r2c1["COMMAND"] r2c2["CMD-01 · Submit finding"] r2c3["CMD-02 · Publish review"] r2c4["CMD-03 · Close case"]
    space:4
    r3c1["EVENT"] r3c2["EVT-01 · FindingSubmitted"] r3c3["EVT-02 · ReviewPublished"] r3c4["EVT-03 · CaseClosed"]
    space:4
    r4c1["READ MODEL"] r4c2["VIEW-01 · Open findings"] r4c3["VIEW-02 · Published reviews"] r4c4["VIEW-03 · Closed cases"]
    r2c2 --> r3c2
    r3c2 --> r4c2
    r2c3 --> r3c3
    r3c3 --> r4c3
    r2c4 --> r3c4
    r3c4 --> r4c4

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c4,r2c1,r3c1,r4c1 head
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r1c3,r3c3 focal
    classDef blue fill:#f5f5f5,stroke:#2e5aa8,color:#2d3142,stroke-width:2px
    class r2c2,r2c3,r2c4 blue
    classDef plain fill:#f5f5f5,stroke:#4f5d75,color:#2d3142,stroke-width:2px
    class r3c2,r3c4 plain
    classDef green fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142,stroke-width:2px
    class r4c2,r4c3,r4c4 green
```

The three stages run left to right. Each command produces its named event, which projects the read model below.

## Sample prompt

```text
Use the mermaid-design skill (event-modeling template) to create a 3-stage event modeling grid:
- Stages left-to-right: 01 PLACE ORDER, 02 AUTHORIZE PAYMENT (focal stage), 03 SHIP PARCEL.
- Rows: COMMAND (link-blue border: CMD-01..CMD-03), EVENT (slate border, with EVT-02 PaymentAuthorized highlighted as focal), READ MODEL (silver border: VIEW-01..VIEW-03).
- Connect each command down to its event and each event down to its projected read model with spacer rows for arrowheads.
Return one complete native Mermaid block with the editorial theme.
```
