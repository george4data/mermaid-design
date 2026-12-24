# Medallion architecture

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/medallion.mmd) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#medallion-export)

**Five-tier e-commerce analytics medallion** — Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.

```mermaid
---
config:
  theme: base
  look: classic
  layout: grid
  htmlLabels: false
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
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
  themeCSS: |
    .node tspan, .edgeLabel tspan, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
    .node tspan[font-weight="bold"] { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; font-size: 14px; font-weight: 600; }
    .node tspan.text-outer-tspan { font-size: 14px; }
    .edgeLabel .label { transform: translate(0, -7px); }
    .edgeLabel text { text-anchor: middle; paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan { font-size: 10px; }
    .cluster-label tspan { font-size: 10px; letter-spacing: 0.14em; fill: #5a6580; }
    .legend tspan[font-weight="bold"] { fill: #2e5aa8 !important; font: 11px "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .legend tspan[font-style="italic"] { fill: #bf4520 !important; font-style: normal; }
    .cluster-label text { transform: translate(0, 8px); }
    .node rect, .cluster rect { rx: 6px; ry: 6px; }
    .edge-pattern-dotted { stroke-dasharray: 5 4; }
  flowchart:
    diagramPadding: 0
    padding: 11
    minNodeWidth: 150
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 14
    rowGap: 22
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 2, column: 0}
      mask_label: {row: 0, column: 1}
      clean_label: {row: 0, column: 3}
      aggregate_label: {row: 0, column: 5}
      lifecycle_label: {row: 0, column: 7}
      r2c1: {row: 1, column: 0}
      raw_head: {row: 0, column: 0}
      raw_bucket: {row: 1, column: 0}
      raw_details: {row: 2, column: 0}
      raw_examples: {row: 3, column: 0}
      r2c2: {row: 1, column: 2}
      anon_head: {row: 0, column: 0}
      anon_bucket: {row: 1, column: 0}
      anon_details: {row: 2, column: 0}
      anon_examples: {row: 3, column: 0}
      r2c3: {row: 1, column: 4}
      stage_head: {row: 0, column: 0}
      stage_bucket: {row: 1, column: 0}
      stage_details: {row: 2, column: 0}
      stage_examples: {row: 3, column: 0}
      r2c4: {row: 1, column: 6}
      agg_head: {row: 0, column: 0}
      agg_bucket: {row: 1, column: 0}
      agg_details: {row: 2, column: 0}
      agg_examples: {row: 3, column: 0}
      r2c5: {row: 1, column: 8}
      archive_head: {row: 0, column: 0}
      archive_bucket: {row: 1, column: 0}
      archive_details: {row: 2, column: 0}
      archive_examples: {row: 3, column: 0}
      methods: {row: 1, column: 0}
      sql: {row: 0, column: 0}
      notebook: {row: 0, column: 1}
---
flowchart TB
    accTitle: Five-tier e-commerce analytics medallion
    accDescr: Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.
    subgraph canvas["Five-tier e-commerce analytics medallion"]
        subgraph body[" "]
            mask_label(["MASK IDS"]):::subtle
            clean_label(["CLEAN + JOIN"]):::subtle
            aggregate_label(["AGGREGATE"]):::focal
            lifecycle_label(["LIFECYCLE"]):::subtle
            subgraph r2c1[" "]
                raw_head["`**Raw**`"]:::tierHead
                raw_bucket["raw-commerce"]:::heading
                raw_bucket@{ shape: text }
                raw_details["`**Tool**
                NiFi ingest
                **Format**
                JSON · Parquet
                **Writer**
                Data Engineer`"]:::note
                raw_details@{ shape: text }
                raw_examples["`E-COMMERCE EXAMPLE
                clickstream events
                order records`"]:::heading
                raw_examples@{ shape: text }
            end
            subgraph r2c2[" "]
                anon_head["`**Anonymized**`"]:::tierHead
                anon_bucket["anon-commerce"]:::heading
                anon_bucket@{ shape: text }
                anon_details["`**Tool**
                Trino SQL
                **Format**
                Iceberg · partitioned
                **Writer**
                Data Engineer`"]:::note
                anon_details@{ shape: text }
                anon_examples["`E-COMMERCE EXAMPLE
                session pseudonyms
                masked customer IDs`"]:::heading
                anon_examples@{ shape: text }
            end
            subgraph r2c3[" "]
                stage_head["`**Staging**`"]:::tierHead
                stage_bucket["staging-commerce"]:::heading
                stage_bucket@{ shape: text }
                stage_details["`**Tool**
                Trino · notebooks
                **Format**
                Iceberg · cleaned
                **Writer**
                Data Scientist`"]:::note
                stage_details@{ shape: text }
                stage_examples["`E-COMMERCE EXAMPLE
                joined order facts
                validated event rows`"]:::heading
                stage_examples@{ shape: text }
            end
            subgraph r2c4[" "]
                agg_head["`**Aggregated**`"]:::tierHeadFocal
                agg_bucket["analytics-marts"]:::headingFocal
                agg_bucket@{ shape: text }
                agg_details["`**Tool**
                Trino INSERT
                **Format**
                Iceberg · metrics
                **Writer**
                Data Scientist`"]:::note
                agg_details@{ shape: text }
                agg_examples["`E-COMMERCE EXAMPLE
                daily conversion rate
                revenue by channel`"]:::headingFocal
                agg_examples@{ shape: text }
            end
            subgraph r2c5[" "]
                archive_head["`**Archive**`"]:::tierHeadArchive
                archive_bucket["archive-commerce"]:::heading
                archive_bucket@{ shape: text }
                archive_details["`**Tool**
                Object storage lifecycle
                **Format**
                Cold tier · immutable
                **Writer**
                Data Engineer`"]:::note
                archive_details@{ shape: text }
                archive_examples["`E-COMMERCE EXAMPLE
                retained clickstream
                closed order snapshots`"]:::heading
                archive_examples@{ shape: text }
            end
        end
        subgraph methods[" "]
            sql("`SQL PATH
                **Trino INSERT INTO … SELECT**
                filter · join · aggregate — repeatable transforms`")
            notebook("`NOTEBOOK PATH
                **Python notebooks on object storage**
                explore · validate · model — interactive analysis`")
        end
        legend["`*■ Business-ready tier* · ┄ Lifecycle archive · → Promotion between tiers`"]:::legend
    end
    style methods fill:none,stroke:none
    %% medallion-tiers
    mask_label --- r2c1
    mask_label --> r2c2
    clean_label --- r2c2
    clean_label --> r2c3
    aggregate_label --- r2c3
    aggregate_label --> r2c4
    lifecycle_label -.- r2c4
    lifecycle_label -.-> r2c5
    linkStyle 4,5 stroke:#bf4520,stroke-width:1.5px
    class r2c1,r2c2,r2c3 tier
    class r2c4 tierFocal
    class r2c5 tierArchive

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef note fill:none,stroke:none,color:#2d3142
    classDef tierHead fill:#e9ebef,stroke:none,color:#2d3142
    classDef tierHeadFocal fill:#efd5ca,stroke:none,color:#2d3142
    classDef tierHeadArchive fill:#bac6d6,stroke:none,color:#2d3142
    classDef tier fill:#ffffff,stroke:#4f5d75
    classDef tierFocal fill:#faeae3,stroke:#bf4520,stroke-width:1.5px
    classDef tierArchive fill:#ececec,stroke:#4f5d75,stroke-dasharray:5 3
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
