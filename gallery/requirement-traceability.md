# Requirement traceability

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/requirement-traceability.mmd)

**Illustrative requirement traceability** — Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.

```mermaid
---
title: "Illustrative requirement traceability"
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
    %% Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.
    %% Space tracks leave room for the connectors.
    columns 23
    r1c1["SOURCE"]:5 space r1c2["REQUIREMENT"]:5 space r1c3["SATISFIED BY"]:5 space r1c4["VERIFIED BY"]:5
    r2c1["SRC-01 · Review brief §1"]:5 space r2c2["REQ-01 · Retain decision source"]:5 space r2c3["DES-01 · Decision record"]:5 space r2c4["TST-01 · Source link check"]:5
    r3c1["SRC-02 · Review brief §2"]:5 space r3c2["REQ-02 · Show missing evidence"]:5 space r3c3["DES-02 · Coverage report"]:5 space r3c4["TST-02 · Gap display check"]:5
    r4c1["SRC-03 · Review brief §3"]:5 space r4c2["REQ-03 · Export trace IDs"]:5 space r4c3["DES-03 · Trace export"]:5 space r4c4["OPEN GAP · No verification linked"]:5
    r2c1 --> r2c2
    r2c2 --> r2c3
    r2c3 --> r2c4
    r3c1 --> r3c2
    r3c2 --> r3c3
    r3c3 --> r3c4
    r4c1 --> r4c2
    r4c2 --> r4c3

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r1c2,r1c3,r1c4 head
    classDef plain fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class r2c1,r2c2,r3c1,r3c2,r4c1,r4c2 plain
    classDef green fill:#f5f5f5,stroke:#2e5aa8,color:#2d3142
    class r2c3,r3c3,r4c3,r2c4,r3c4 green
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c4 focal
```

The open verification gap is a labeled empty outcome. The third design has no test connector.

## Sample prompt

```text
Use the mermaid-design skill (requirement-traceability template) to create a 4-column requirement traceability matrix:
- Columns: SOURCE, REQUIREMENT, SATISFIED BY (link-blue border), VERIFIED BY (link-blue border).
- Include 3 rows (SRC-01..03 -> REQ-01..03 -> DES-01..03 -> TST-01..02), leaving the third row's verification cell as an unconnected focal gap ("OPEN GAP · No load test linked").
Return one complete native Mermaid block with the editorial theme.
```
