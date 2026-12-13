# Unit grid

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/unit-grid.mmd)

**Release readiness, 64 percent complete** — A ten by ten unit grid showing 64 completed release checks and 36 remaining checks. Each square represents one check.

```mermaid
---
title: "Release readiness, 64 percent complete"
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
    %% A ten by ten unit grid showing 64 completed release checks and 36 remaining checks. Each square represents one check.
    columns 10
    r1c1["64% · 64 complete · 36 remaining"]:10
    r2c1["✓"] r2c2["✓"] r2c3["✓"] r2c4["✓"] r2c5["✓"] r2c6["✓"] r2c7["✓"] r2c8["✓"] r2c9["✓"] r2c10["✓"]
    r3c1["✓"] r3c2["✓"] r3c3["✓"] r3c4["✓"] r3c5["✓"] r3c6["✓"] r3c7["✓"] r3c8["✓"] r3c9["✓"] r3c10["✓"]
    r4c1["✓"] r4c2["✓"] r4c3["✓"] r4c4["✓"] r4c5["✓"] r4c6["✓"] r4c7["✓"] r4c8["✓"] r4c9["✓"] r4c10["✓"]
    r5c1["✓"] r5c2["✓"] r5c3["✓"] r5c4["✓"] r5c5["✓"] r5c6["✓"] r5c7["✓"] r5c8["✓"] r5c9["✓"] r5c10["✓"]
    r6c1["✓"] r6c2["✓"] r6c3["✓"] r6c4["✓"] r6c5["✓"] r6c6["✓"] r6c7["✓"] r6c8["✓"] r6c9["✓"] r6c10["✓"]
    r7c1["✓"] r7c2["✓"] r7c3["✓"] r7c4["✓"] r7c5["✓"] r7c6["✓"] r7c7["✓"] r7c8["✓"] r7c9["✓"] r7c10["✓"]
    r8c1["✓"] r8c2["✓"] r8c3["✓"] r8c4["✓"] r8c5["·"] r8c6["·"] r8c7["·"] r8c8["·"] r8c9["·"] r8c10["·"]
    r9c1["·"] r9c2["·"] r9c3["·"] r9c4["·"] r9c5["·"] r9c6["·"] r9c7["·"] r9c8["·"] r9c9["·"] r9c10["·"]
    r10c1["·"] r10c2["·"] r10c3["·"] r10c4["·"] r10c5["·"] r10c6["·"] r10c7["·"] r10c8["·"] r10c9["·"] r10c10["·"]
    r11c1["·"] r11c2["·"] r11c3["·"] r11c4["·"] r11c5["·"] r11c6["·"] r11c7["·"] r11c8["·"] r11c9["·"] r11c10["·"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1 head
    classDef complete fill:#4f5d75,stroke:#2d3142,color:#ffffff
    class r2c1,r2c2,r2c3,r2c4,r2c5,r2c6,r2c7,r2c8,r2c9,r2c10,r3c1,r3c2,r3c3,r3c4,r3c5,r3c6,r3c7,r3c8,r3c9,r3c10 complete
    class r4c1,r4c2,r4c3,r4c4,r4c5,r4c6,r4c7,r4c8,r4c9,r4c10,r5c1,r5c2,r5c3,r5c4,r5c5,r5c6,r5c7,r5c8,r5c9,r5c10 complete
    class r6c1,r6c2,r6c3,r6c4,r6c5,r6c6,r6c7,r6c8,r6c9,r6c10,r7c1,r7c2,r7c3,r7c4,r7c5,r7c6,r7c7,r7c8,r7c9,r7c10 complete
    class r8c1,r8c2,r8c3 complete
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r8c4 focal
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r8c5,r8c6,r8c7,r8c8,r8c9,r8c10,r9c1,r9c2,r9c3,r9c4,r9c5,r9c6,r9c7,r9c8,r9c9,r9c10,r10c1,r10c2,r10c3,r10c4 subtle
    class r10c5,r10c6,r10c7,r10c8,r10c9,r10c10,r11c1,r11c2,r11c3,r11c4,r11c5,r11c6,r11c7,r11c8,r11c9,r11c10 subtle
```

Each square is one release check. The last completed square is the focal cell.

## Sample prompt

```text
Use the mermaid-design skill (unit-grid template) to create a 10×10 unit grid ("Migration readiness · 72% complete"):
- 100 square cells arranged in 10 rows of 10, where 71 completed cells are slate-filled, the 72nd cell is highlighted as the single focal burnt-tangerine marker, and the remaining 28 cells are subtle unfilled squares.
- Include a summary header row above the grid.
Return one complete native Mermaid block with the editorial theme.
```
