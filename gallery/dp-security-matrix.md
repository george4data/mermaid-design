# Security access matrix

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dp-security-matrix.mmd)

**Data platform access matrix** — A five by five permission matrix for platform roles and components.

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
    rowGap: 8
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      h0: {row: 0, column: 0}
      h1: {row: 0, column: 1}
      h2: {row: 0, column: 2}
      h3: {row: 0, column: 3}
      h4: {row: 0, column: 4}
      h5: {row: 0, column: 5}
      row1: {row: 1, column: 0}
      c11: {row: 1, column: 1}
      c12: {row: 1, column: 2}
      c13: {row: 1, column: 3}
      c14: {row: 1, column: 4}
      c15: {row: 1, column: 5}
      row2: {row: 2, column: 0}
      c21: {row: 2, column: 1}
      c22: {row: 2, column: 2}
      c23: {row: 2, column: 3}
      c24: {row: 2, column: 4}
      c25: {row: 2, column: 5}
      row3: {row: 3, column: 0}
      c31: {row: 3, column: 1}
      c32: {row: 3, column: 2}
      c33: {row: 3, column: 3}
      c34: {row: 3, column: 4}
      c35: {row: 3, column: 5}
      row4: {row: 4, column: 0}
      c41: {row: 4, column: 1}
      c42: {row: 4, column: 2}
      c43: {row: 4, column: 3}
      c44: {row: 4, column: 4}
      c45: {row: 4, column: 5}
      row5: {row: 5, column: 0}
      c51: {row: 5, column: 1}
      c52: {row: 5, column: 2}
      c53: {row: 5, column: 3}
      c54: {row: 5, column: 4}
      c55: {row: 5, column: 5}
---
flowchart TB
    accTitle: Data platform access matrix
    accDescr: A five by five permission matrix for platform roles and components.
    subgraph canvas["Data platform access matrix"]
        subgraph body[" "]
            h0["`**Component**
            vs. AD group`"]:::plain
            h1["`**Data Engineer**
            GRP-DATA-ENG`"]:::dark
            h2["`**Data Scientist**
            GRP-DATA-SCI`"]:::dark
            h3["`**Analyst**
            GRP-ANALYST`"]:::dark
            h4["`**Administrator**
            GRP-ADMIN`"]:::dark
            h5["`**External Partner**
            GRP-PARTNER`"]:::dark
            row1["`**Object storage**
            S3`"]:::plain
            c11["`**Write**`"]:::write
            c12["`**Read**`"]:::read
            c13["`**None**`"]:::none
            c14["`**Admin**`"]:::admin
            c15["`**None**`"]:::none
            row2["`**Query engine**
            SQL`"]:::plain
            c21["`**Write**`"]:::write
            c22["`**Read**`"]:::read
            c23["`**Read**`"]:::read
            c24["`**Admin**`"]:::admin
            c25["`**Read**`"]:::read
            row3["`**Notebooks**
            PY`"]:::plain
            c31["`**Write**`"]:::write
            c32["`**Write**`"]:::write
            c33["`**None**`"]:::none
            c34["`**Admin**`"]:::admin
            c35["`**None**`"]:::none
            row4["`**BI tool**
            DASH`"]:::plain
            c41["`**Write**`"]:::write
            c42["`**Read**`"]:::read
            c43["`**Write**`"]:::write
            c44["`**Admin**`"]:::admin
            c45["`**Read**
            shared dashboards`"]:::focal
            row5["`**Orchestrator**
            DAG`"]:::plain
            c51["`**Write**`"]:::write
            c52["`**Read**`"]:::read
            c53["`**None**`"]:::none
            c54["`**Admin**`"]:::admin
            c55["`**None**`"]:::none
        end
        legend["`▤ Admin · □ Write · ░ Read · ┄ None · *■ Partner read boundary*`"]:::legend
    end


    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef dark fill:#2d3142,stroke:#2d3142,color:#ffffff
    classDef plain fill:#ffffff,stroke:#bfc0c0,color:#2d3142
    classDef admin fill:#d5d7de,stroke:#4f5d75,color:#2d3142
    classDef write fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef read fill:#e9eaee,stroke:#bfc0c0,color:#2d3142
    classDef none fill:#f5f5f5,stroke:#dcdde2,color:#5a6580
```
## Sample prompt

```text
Use the mermaid-design skill (dp-security-matrix template) to create a 5×5 role-based access control matrix ("Analytics platform access matrix"):
- Rows (roles): Data Admin, Data Engineer, Analyst, ML Service, External Auditor.
- Columns (resources): Raw Zone, Curated Marts, PII Vault, BI Dashboards, Audit Logs.
- Mark cells as ADMIN, WRITE, READ, or NONE (subtle), and highlight the one focal exception cell (e.g. Analyst -> PII Vault: "MASKED ONLY · AUDIT") in burnt-tangerine.
Return one complete native Mermaid block with the editorial theme.
```
