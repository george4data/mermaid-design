# Timeline

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/timeline.mmd)

**Product launch · fourteen months** — Timeline showing product milestones from the first post in February 2025 through three design versions and the schematic skill in April 2026.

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
flowchart LR
    accTitle: Product launch · fourteen months
    accDescr: Timeline showing product milestones from the first post in February 2025 through three design versions and the schematic skill in April 2026.
    first["FEB 2025 · First post"]
    v1["APR 2025 · Design v1"]
    v2["SEP 2025 · Design v2 · typography pass"]
    v3["JAN 2026 · Design v3 · complexity budget"]:::focal
    skill["APR 2026 · NOW · Schematic skill · eight diagram types"]:::focal
    first ---> v1
    v1 ------> v2
    v2 -----> v3
    v3 ----> skill

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

The five milestone dates match the reference. Mermaid controls the spacing between them.

## Sample prompt

```text
Use the mermaid-design skill (timeline template) to create a horizontal milestone timeline ("Platform migration · twelve months"):
- Five milestones from Q1 2026 to Q1 2027: Jan 2026 (Audit legacy APIs), Apr 2026 (Dual-write shadow mode), Jul 2026 (First 10% traffic cutover — focal milestone), Oct 2026 (100% cutover complete), Jan 2027 (Decommission legacy cluster).
Return one complete native Mermaid block with the editorial theme.
```
