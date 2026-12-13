# Heatmap

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/heatmap.mmd)

**The week payments went dark** — Heatmap of CI failure rate by service and sprint; payments service spiked to 47% in sprint 4 due to a deploy regression, recovered to 4% by sprint 6; billing carries the highest baseline failure rate at 9% in sprint 3.

```mermaid
---
title: "The week payments went dark"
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
    %% Heatmap of CI failure rate by service and sprint; payments service spiked to 47% in sprint 4 due to a deploy regression, recovered to 4% by sprint 6; billing carries the highest baseline failure rate at 9% in sprint 3.
    columns 7
    r1c1["SERVICE / SPRINT"] r1c2["S1"] r1c3["S2"] r1c4["S3"] r1c5["S4"] r1c6["S5"] r1c7["S6"]
    r2c1["auth"] r2c2["4%"] r2c3["5%"] r2c4["6%"] r2c5["3%"] r2c6["2%"] r2c7["2%"]
    r3c1["payments"] r3c2["3%"] r3c3["4%"] r3c4["5%"] r3c5["47% · REGRESSION"] r3c6["6%"] r3c7["4%"]
    r4c1["api-gateway"] r4c2["2%"] r4c3["3%"] r4c4["4%"] r4c5["2%"] r4c6["1%"] r4c7["1%"]
    r5c1["billing"] r5c2["5%"] r5c3["7%"] r5c4["9%"] r5c5["6%"] r5c6["4%"] r5c7["3%"]
    r6c1["notifications"] r6c2["1%"] r6c3["2%"] r6c4["2%"] r6c5["2%"] r6c6["1%"] r6c7["1%"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r1c2,r1c3,r1c4,r1c5,r1c6,r1c7,r2c1,r3c1,r4c1,r5c1,r6c1 head
    classDef heat4 fill:#bbbdc3,stroke:#bfc0c0,color:#2d3142
    class r2c2,r3c3,r3c7,r4c4,r5c6 heat4
    classDef heat5 fill:#adafb7,stroke:#bfc0c0,color:#2d3142
    class r2c3,r3c4,r5c2 heat5
    classDef heat6 fill:#9fa1ab,stroke:#bfc0c0,color:#2d3142
    class r2c4,r3c6,r5c5 heat6
    classDef heat3 fill:#c9cacf,stroke:#bfc0c0,color:#2d3142
    class r2c5,r3c2,r4c3,r5c7 heat3
    classDef heat2 fill:#d9dadc,stroke:#bfc0c0,color:#2d3142
    class r2c6,r2c7,r4c2,r4c5,r6c3,r6c4,r6c5 heat2
    classDef focal fill:#c75f3f,stroke:#bf4520,color:#111111,stroke-width:2px
    class r3c5 focal
    classDef heat1 fill:#e7e7e9,stroke:#bfc0c0,color:#2d3142
    class r4c6,r4c7,r6c2,r6c6,r6c7 heat1
    classDef heat7 fill:#8f929f,stroke:#bfc0c0,color:#ffffff
    class r5c3 heat7
    classDef heat9 fill:#737686,stroke:#bfc0c0,color:#ffffff
    class r5c4 heat9
```

The 47% payments regression is distinct from the 1–9% baseline heat scale.

## Sample prompt

```text
Use the mermaid-design skill (heatmap template) to create a 5×6 service-by-week error-rate heatmap ("The week search timed out"):
- Columns: W1 through W6; Rows: auth, search, checkout, catalog, emails.
- Most cells between 1% and 8% shaded along the neutral slate-grey ramp (#e7e7e9 to #737686), with a single focal spike cell at search / W4 ("38% · TIMEOUT") in burnt-tangerine (#c75f3f) with high-contrast #111111 text.
Return one complete native Mermaid block with the editorial theme.
```
