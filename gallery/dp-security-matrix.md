# Security access matrix

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/dp-security-matrix.mmd)

**Data platform access matrix** — A five by five permission matrix for platform roles and components.

```mermaid
---
title: "Data platform access matrix"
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
    %% A five by five permission matrix for platform roles and components.
    columns 6
    r1c1["Component / AD group"] r1c2["Data Engineer · GRP-DATA-ENG"] r1c3["Data Scientist · GRP-DATA-SCI"] r1c4["Analyst · GRP-ANALYST"] r1c5["Administrator · GRP-ADMIN"] r1c6["External Partner · GRP-PARTNER"]
    r2c1["Object storage · S3"] r2c2["Write"] r2c3["Read"] r2c4["None"] r2c5["Admin"] r2c6["None"]
    r3c1["Query engine · SQL"] r3c2["Write"] r3c3["Read"] r3c4["Read"] r3c5["Admin"] r3c6["Read"]
    r4c1["Notebooks · PY"] r4c2["Write"] r4c3["Write"] r4c4["None"] r4c5["Admin"] r4c6["None"]
    r5c1["BI tool · DASH"] r5c2["Write"] r5c3["Read"] r5c4["Write"] r5c5["Admin"] r5c6["Read · shared dashboards"]
    r6c1["Orchestrator · DAG"] r6c2["Write"] r6c3["Read"] r6c4["None"] r6c5["Admin"] r6c6["None"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r2c1,r3c1,r4c1,r5c1,r6c1 head
    classDef matrix_head fill:#2d3142,stroke:#2d3142,color:#ffffff
    class r1c2,r1c3,r1c4,r1c5,r1c6 matrix_head
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r2c2,r3c2,r4c2,r4c3,r5c2,r5c4,r6c2 subtle
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c3,r3c3,r3c4,r3c6,r5c3,r6c3 plain
    classDef zone fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class r2c4,r2c6,r4c4,r4c6,r6c4,r6c6 zone
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    class r2c5,r3c5,r4c5,r5c5,r6c5 store
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r5c6 focal
```
## Sample prompt

```text
Use the mermaid-design skill (dp-security-matrix template) to create a 5×5 role-based access control matrix ("Analytics platform access matrix"):
- Rows (roles): Data Admin, Data Engineer, Analyst, ML Service, External Auditor.
- Columns (resources): Raw Zone, Curated Marts, PII Vault, BI Dashboards, Audit Logs.
- Mark cells as ADMIN, WRITE, READ, or NONE (subtle), and highlight the one focal exception cell (e.g. Analyst -> PII Vault: "MASKED ONLY · AUDIT") in burnt-tangerine.
Return one complete native Mermaid block with the editorial theme.
```
