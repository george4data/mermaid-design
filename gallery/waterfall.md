# Waterfall chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/waterfall.mmd)

**Cloud budget bridge · FY25 → FY26** — Waterfall chart bridging the FY25 cloud budget of 240 thousand dollars a month to the FY26 plan of 236, through headcount growth, reserved-instance savings, new ML workloads, and storage tiering — the largest saving.

```mermaid
---
title: "Cloud budget bridge · FY25 → FY26"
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
    %% Waterfall chart bridging the FY25 cloud budget of 240 thousand dollars a month to the FY26 plan of 236, through headcount growth, reserved-instance savings, new ML workloads, and storage tiering — the largest saving.
    columns 7
    r1c1["300"] space space space space space space
    space space r2c3["━"] r2c4["━"] space space space
    space space r3c3["━"] r3c4["━"] r3c5["━"] r3c6["━"] space
    space space r4c3["━"] space space r4c6["━"] space
    space r5c2["━"] space space space space r5c7["━"]
    r6c1["200"] r6c2["━"] space space space space r6c7["━"]
    space r7c2["━"] space space space space r7c7["━"]
    space r8c2["━"] space space space space r8c7["━"]
    space r9c2["━"] space space space space r9c7["━"]
    space r10c2["━"] space space space space r10c7["━"]
    r11c1["100"] r11c2["━"] space space space space r11c7["━"]
    space r12c2["━"] space space space space r12c7["━"]
    space r13c2["━"] space space space space r13c7["━"]
    space r14c2["━"] space space space space r14c7["━"]
    space r15c2["━"] space space space space r15c7["━"]
    r16c1["0"] r16c2["━"] space space space space r16c7["━"]
    r17c1["CLOUD SPEND · $K / MO"] r17c2["FY25 base · 240"] r17c3["Headcount · +64"] r17c4["Reserved inst. · −38"] r17c5["ML workloads · +22"] r17c6["Storage tiering · −52"] r17c7["FY26 plan · 236"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r6c1,r11c1,r16c1,r17c1,r17c2,r17c3,r17c4,r17c5,r17c6,r17c7 head
    classDef add fill:#dce0e7,stroke:#4f5d75,color:#2d3142
    class r2c3,r3c3,r3c5,r4c3 add
    classDef remove fill:#f5f5f5,stroke:#4f5d75,color:#2d3142
    class r2c4,r3c4 remove
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r3c6,r4c6 focal
    classDef store fill:#e5e6e8,stroke:#2d3142,color:#2d3142
    class r5c2,r5c7,r6c2,r6c7,r7c2,r7c7,r8c2,r8c7,r9c2,r9c7,r10c2,r10c7,r11c2,r11c7,r12c2,r12c7,r13c2,r13c7,r14c2,r14c7 store
    class r15c2,r15c7,r16c2,r16c7 store
```

A stepped block grid approximates the floating bars in $20K increments. Start, finish and signed changes are exact.

## Sample prompt

```text
Use the mermaid-design skill (waterfall template) to create a stepped block-grid waterfall chart ("ARR bridge · Q1 → Q2 · $M"):
- Columns: Y-axis scale (0 to 12), Q1 Base · 8.0 (neutral total), New Logos · +2.4 (slate increase), Expansion · +1.2 (slate increase), Churn · −1.6 (focal burnt-tangerine bar), Contraction · −0.4 (paper decrease), Q2 End · 9.6 (neutral total).
Return one complete native Mermaid block with the editorial theme.
```
