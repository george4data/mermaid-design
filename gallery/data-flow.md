# Data flow

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/data-flow.mmd) · [Rendered SVG](previews/data-flow.svg) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#data-flow-export)

**Role-scoped analytics data flow** — A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.

```mermaid
---
title: "Role-scoped analytics data flow"
config:
  theme: base
  htmlLabels: false
  block:
    padding: 0
  flowchart:
    curve: bumpX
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
    %% data-flow-grid
    %% A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.
    %% Space tracks leave room for the curved connectors and handoff labels.
    columns 24
    space:4 r1c2(["01 · INGEST"]):3 space r1c3(["02 · STORE"]):3 space:2 r1c4(["03 · TRANSFORM"]):3 space r1c5(["04 · ANALYZE"]):3 space r1c6(["05 · PUBLISH"]):3
    r2c1["DATA
    ENGINEER"]:3 space
    block:r2c2:3
        columns 3
        r2c2_role(["ENG"]) r2c2_title["Capture Events"]:2
        r2c2_body["shop events → batch
        NiFi ingest"]:3
        r2c2_in(["LS"]) space r2c2_out(["DB"])
    end
    space
    block:r2c3:3
        columns 3
        r2c3_role(["ENG"]) r2c3_title["Land Records"]:2
        r2c3_body["events · orders
        Object storage"]:3
        r2c3_in(["DB"]) space r2c3_out(["DB"])
    end
    space:13
    r3c1["DATA
    SCIENTIST"]:3 space:10
    block:r3c4:3
        columns 3
        r3c4_role(["SCI"]) r3c4_title["Clean & Model"]:2
        r3c4_body["raw → trusted table
        Trino · notebooks"]:3
        r3c4_in(["DB"]) space r3c4_out(["TB"])
    end
    space
    block:r3c5:3
        columns 3
        r3c5_role(["SCI"]) r3c5_title["Curate Metrics"]:2
        r3c5_body["conversion · revenue
        Trino SQL"]:3
        r3c5_in(["TB"]) space r3c5_out(["TB"])
    end
    space:4
    r4c1["ANALYTICS
    ANALYST"]:3 space:18
    block:r4c6:3
        columns 3
        r4c6_role(["ANL"]) r4c6_title["Publish Dashboard"]:2
        r4c6_body["metrics → decisions
        BI workspace"]:3
        r4c6_in(["TB"]) space r4c6_out(["FL"])
    end

    r2c2 --> r2c3
    r2c3 -- "RAW TABLE" --> r3c4
    r3c4 --> r3c5
    r3c5 --> r4c6

    classDef head fill:#e4e6eb,stroke:none,color:#2d3142,font-weight:bold,font-size:14px
    class r1c2,r1c3,r1c5,r1c6 head
    classDef focalHead fill:#f3d8ce,stroke:none,color:#bf4520,font-weight:bold,font-size:14px
    class r1c4 focalHead
    classDef lane fill:#f0f0f1,stroke:none,color:#4f5d75,font-weight:bold,font-size:14px
    class r2c1,r3c1,r4c1 lane
    classDef card fill:#ffffff,stroke:#bfc0c0,color:#2d3142,rx:8,ry:8
    class r2c2,r2c3,r3c5,r4c6 card
    classDef focalCard fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.8px,rx:8,ry:8
    class r3c4 focalCard
    classDef title fill:none,stroke:none,color:#2d3142,font-weight:bold,font-size:17px
    class r2c2_title,r2c3_title,r3c4_title,r3c5_title,r4c6_title title
    classDef body width:245px,fill:none,stroke:none,color:#2d3142,font-size:14px
    class r2c2_body,r2c3_body,r3c4_body,r3c5_body,r4c6_body body
    classDef roleTag fill:#e4e6eb,stroke:none,color:#2d3142,font-weight:bold,font-size:12px
    class r2c2_role,r2c3_role,r3c5_role,r4c6_role roleTag
    classDef focalRoleTag fill:#f3d8ce,stroke:none,color:#bf4520,font-weight:bold,font-size:12px
    class r3c4_role focalRoleTag
    classDef chipLS fill:#7c8f6f,stroke:none,color:#ffffff,font-weight:bold,font-size:12px
    class r2c2_in chipLS
    classDef chipDB fill:#5e7a9b,stroke:none,color:#ffffff,font-weight:bold,font-size:12px
    class r2c2_out,r2c3_in,r2c3_out,r3c4_in chipDB
    classDef chipTB fill:#b8915a,stroke:none,color:#ffffff,font-weight:bold,font-size:12px
    class r3c4_out,r3c5_in,r3c5_out,r4c6_in chipTB
    classDef chipFL fill:#9c6b50,stroke:none,color:#ffffff,font-weight:bold,font-size:12px
    class r4c6_out chipFL
```

Read left to right across the role lanes. Each card has a role badge beside the title, with the input type at bottom left and the output type at bottom right. `LS` is a stream, `DB` is a dataset, `TB` is a table, and `FL` is a dashboard.

## Sample prompt

```text
Use the mermaid-design skill (data-flow template) to create a 5-stage role-scoped analytics data flow grid:
- Columns: 01 · COLLECT, 02 · LAND, 03 · MODEL (focal stage), 04 · SERVE, 05 · CONSUME.
- Rows by role: Platform Engineer (ENG: Collect, Land), Analytics Engineer (AE: Model, Serve), Product Manager (PM: Consume).
- Build each card as a three-column block. Put the role badge in the first cell and span the title over the other two. Span the data and tool lines across the middle row. Put the colored input and output chips at the ends of the bottom row, with a space between them.
- Keep the `%% data-flow-grid` marker, coordinate IDs, spacer tracks, and `bumpX` curves. Use one arrow per handoff and label the raw-table handoff into MODEL.
Return one complete native Mermaid block with the editorial theme.
```
