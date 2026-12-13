# Medallion architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/medallion.mmd) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#medallion-export)

**Five-tier e-commerce analytics medallion** — Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.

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
    accTitle: Five-tier e-commerce analytics medallion
    accDescr: Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.
    %% medallion-tiers
    mask_label(["MASK IDS"])
    clean_label(["CLEAN + JOIN"])
    aggregate_label(["AGGREGATE"])
    lifecycle_label(["LIFECYCLE"])
    %% Identical hidden group titles give all five cards the same minimum width.
    subgraph r2c1["E-commerce analytics storage tier"]
        direction TB
        raw_head["Raw"]
        raw_bucket["raw-commerce"]
        raw_details["Tool
        NiFi ingest
        Format
        JSON · Parquet
        Writer
        Data Engineer"]
        raw_examples["E-COMMERCE EXAMPLE
        clickstream events
        order records"]
        raw_head ~~~ raw_bucket ~~~ raw_details ~~~ raw_examples
    end
    subgraph r2c2["E-commerce analytics storage tier"]
        direction TB
        anon_head["Anonymized"]
        anon_bucket["anon-commerce"]
        anon_details["Tool
        Trino SQL
        Format
        Iceberg · partitioned
        Writer
        Data Engineer"]
        anon_examples["E-COMMERCE EXAMPLE
        session pseudonyms
        masked customer IDs"]
        anon_head ~~~ anon_bucket ~~~ anon_details ~~~ anon_examples
    end
    subgraph r2c3["E-commerce analytics storage tier"]
        direction TB
        stage_head["Staging"]
        stage_bucket["staging-commerce"]
        stage_details["Tool
        Trino · notebooks
        Format
        Iceberg · cleaned
        Writer
        Data Scientist"]
        stage_examples["E-COMMERCE EXAMPLE
        joined order facts
        validated event rows"]
        stage_head ~~~ stage_bucket ~~~ stage_details ~~~ stage_examples
    end
    subgraph r2c4["E-commerce analytics storage tier"]
        direction TB
        agg_head["Aggregated"]
        agg_bucket["analytics-marts"]
        agg_details["Tool
        Trino INSERT
        Format
        Iceberg · metrics
        Writer
        Data Scientist"]
        agg_examples["E-COMMERCE EXAMPLE
        daily conversion rate
        revenue by channel"]
        agg_head ~~~ agg_bucket ~~~ agg_details ~~~ agg_examples
    end
    subgraph r2c5["E-commerce analytics storage tier"]
        direction TB
        archive_head["Archive"]
        archive_bucket["archive-commerce"]
        archive_details["Tool
        Object storage lifecycle
        Format
        Cold tier · immutable
        Writer
        Data Engineer"]
        archive_examples["E-COMMERCE EXAMPLE
        retained clickstream
        closed order snapshots"]
        archive_head ~~~ archive_bucket ~~~ archive_details ~~~ archive_examples
    end

    sql("SQL PATH
    Trino INSERT INTO … SELECT
    filter · join · aggregate — repeatable transforms")
    notebook("NOTEBOOK PATH
    Python notebooks on object storage
    explore · validate · model — interactive analysis")

    %% Each badge bridges one promotion between adjacent tier cards.
    mask_label --- r2c1
    mask_label --> r2c2
    clean_label --- r2c2
    clean_label --> r2c3
    aggregate_label --- r2c3
    aggregate_label --> r2c4
    lifecycle_label -.- r2c4
    lifecycle_label -.-> r2c5

    r2c1 & r2c2 ~~~ sql
    r2c4 & r2c5 ~~~ notebook

    linkStyle 19,20 stroke:#bf4520

    classDef card fill:#ffffff,stroke:#4f5d75,color:transparent
    class r2c1,r2c2,r2c3 card
    classDef focal fill:#faeae3,stroke:#bf4520,color:transparent,stroke-width:2px
    class r2c4 focal
    classDef archive fill:#ececec,stroke:#4f5d75,color:transparent,stroke-dasharray:5 3
    class r2c5 archive
    classDef heading fill:#e9ebef,stroke:none,color:#2d3142,font-size:15px,font-weight:bold
    class raw_head,anon_head,stage_head heading
    classDef archiveHead fill:#bac6d6,stroke:#7a8399,color:#2d3142,font-size:15px,font-weight:bold
    class archive_head archiveHead
    classDef focalHead fill:#efd5ca,stroke:none,color:#2d3142,font-size:15px,font-weight:bold
    class agg_head focalHead
    classDef body fill:none,stroke:none,color:#2d3142,font-size:11px
    class raw_details,anon_details,stage_details,agg_details,archive_details body
    classDef examples fill:none,stroke:none,color:#2d3142,font-size:10px
    class raw_examples,anon_examples,stage_examples,archive_examples examples
    classDef muted fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:11px
    class raw_bucket,anon_bucket,stage_bucket,archive_bucket muted
    classDef accent fill:none,stroke:none,color:#bf4520,font-size:11px
    class agg_bucket accent
    classDef focalExamples fill:none,stroke:none,color:#bf4520,font-size:10px
    class agg_examples focalExamples
    classDef method fill:#ffffff,stroke:#bfc0c0,color:#2d3142,font-size:12px
    class sql,notebook method
    classDef handoff fill:#f0f1f3,stroke:#9c9fab,color:#2d3142,font-family:monospace
    class mask_label,clean_label,lifecycle_label handoff
    classDef focalHandoff fill:#faeae3,stroke:#bf4520,color:#bf4520,font-family:monospace
    class aggregate_label focalHandoff
```

Rounded handoff labels and connectors sit above the header bands. The two write methods sit below the five tiers.

The [standalone SVG export](../skills/mermaid-design/references/screenshot-templates.md#medallion-export) uses the same rounded labels, connectors, and dashed lifecycle handoff.

## Sample prompt

```text
Use the mermaid-design skill (medallion template) to create a 5-tier SaaS telemetry medallion diagram (Raw -> Scrubbed -> Conformed -> Curated [focal] -> Glacier Archive [dashed]):
- Include four pill handoffs above the tiers (STRIP PII, DEDUPE + ENRICH, ROLL UP [focal], EXPIRE [dashed]).
- Each tier card must include bucket name, Tool / Format / Writer fields, and 2 concrete example tables; include two footer write-method cards (SQL Pipeline and Spark Jobs) below.
Return one complete native Mermaid block with the editorial theme (and keep the %% medallion-tiers marker for SVG export).
```
