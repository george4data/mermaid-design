# Charts and quantitative views

[All screenshot templates](README.md#screenshot-templates)

## bar

**Sprint velocity · 8-sprint view**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/bar.mmd)

```mermaid
xychart
    accTitle: Sprint velocity · 8-sprint view
    accDescr: Bar chart showing story points delivered across sprints S1 through S8, with Sprint 5 as the record high.
    title "Sprint velocity · 8-sprint view"
    x-axis [S1, S2, S3, S4, S5, S6, S7, S8]
    y-axis "STORY POINTS" 0 --> 120
    bar [72, 88, 95, 78, 110, 102, 85, 93]
```

Sprint 5 is the record high at 110 story points.

## heatmap

**The week payments went dark**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/heatmap.mmd)

```mermaid
---
title: "The week payments went dark"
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
    classDef heat4 fill:#d6d6e7,stroke:#bfc0c0,color:#2d3142
    class r2c2,r3c3,r3c7,r4c4,r5c6 heat4
    classDef heat5 fill:#cdcde1,stroke:#bfc0c0,color:#2d3142
    class r2c3,r3c4,r5c2 heat5
    classDef heat6 fill:#c4c4db,stroke:#bfc0c0,color:#2d3142
    class r2c4,r3c6,r5c5 heat6
    classDef heat3 fill:#dfdfed,stroke:#bfc0c0,color:#2d3142
    class r2c5,r3c2,r4c3,r5c7 heat3
    classDef heat2 fill:#e8e8f3,stroke:#bfc0c0,color:#2d3142
    class r2c6,r2c7,r4c2,r4c5,r6c3,r6c4,r6c5 heat2
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r3c5 focal
    classDef heat1 fill:#f1f1f9,stroke:#bfc0c0,color:#2d3142
    class r4c6,r4c7,r6c2,r6c6,r6c7 heat1
    classDef heat7 fill:#bbbbd5,stroke:#bfc0c0,color:#2d3142
    class r5c3 heat7
    classDef heat9 fill:#a9a9c9,stroke:#bfc0c0,color:#2d3142
    class r5c4 heat9
```

Heatmap of CI failure rate by service and sprint; payments service spiked to 47% in sprint 4 due to a deploy regression, recovered to 4% by sprint 6; billing carries the highest baseline failure rate at 9% in sprint 3.

The 47% payments regression is distinct from the 1–9% baseline heat scale.

## line

**Weekly signups · Organic leads the growth**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/line.mmd)

```mermaid
xychart
    accTitle: Weekly signups · Organic leads the growth
    accDescr: Line chart showing weekly signups from organic, direct, and referral channels across weeks W1 through W8.
    title "Weekly signups · Organic leads the growth"
    x-axis [W1, W2, W3, W4, W5, W6, W7, W8]
    y-axis "SIGNUPS / WEEK" 0 --> 240
    %% Organic
    line [120, 135, 148, 162, 155, 178, 195, 210]
    %% Direct
    line [80, 82, 88, 90, 86, 92, 95, 98]
    %% Referral
    line [45, 52, 48, 60, 55, 68, 62, 75]
```

The series from top to bottom are Organic, Direct and Referral.

## polar

**Request demand by UTC window**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/polar.mmd)

```mermaid
radar-beta
    accTitle: Request demand by UTC window
    accDescr: Polar chart on a 0–100% scale identifying 12–15 UTC as the 100% peak, with the other seven UTC windows proceeding clockwise.
    axis h00["00–03"], h03["03–06"], h06["06–09"], h09["09–12"]
    axis h12["12–15"], h15["15–18"], h18["18–21"], h21["21–24"]
    curve demand["% of daily peak · UTC"]{32, 18, 24, 58, 100, 82, 76, 45}
    graticule circle
    ticks 5
    min 0
    max 100
```

A circular radar grid preserves the eight UTC windows and percentages. The filled curve replaces the eight radial spokes.

## quadrant

**Content ideas · Impact × Effort**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/quadrant.mmd)

```mermaid
quadrantChart
    accTitle: Content ideas · Impact × Effort
    accDescr: Impact-effort matrix showing eight content projects across do first, major projects, quick wins, and avoid quadrants.
    x-axis LOW EFFORT --> HIGH EFFORT
    y-axis LOW IMPACT --> HIGH IMPACT
    quadrant-1 MAJOR PROJECTS
    quadrant-2 DO FIRST
    quadrant-3 QUICK WINS
    quadrant-4 AVOID
    Schematic skill v4: [0.132, 0.824] color: #bf4520, radius: 6
    Update changelog: [0.263, 0.647]
    Design v4 refresh: [0.658, 0.824]
    New publication: [0.842, 0.706]
    Fix footer link: [0.184, 0.294]
    Update OG tags: [0.316, 0.118]
    Rewrite build pipeline: [0.684, 0.118]
    Port to Nuxt: [0.868, 0.294]
```

## radar

**Storage backends · Capability radar**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/radar.mmd)

```mermaid
radar-beta
    accTitle: Storage backends · Capability radar
    accDescr: Radar chart comparing MinIO, Amazon S3, Ceph, and Google Cloud Storage across five storage capabilities.
    axis small["Small-file handling"], large["Large-object reads"], write["Write throughput"]
    axis ops["Operational simplicity"], iceberg["Iceberg integration"]
    curve minio["MinIO · recommended"]{9, 8, 9, 9, 9}
    curve s3["Amazon S3"]{6, 10, 9, 5, 8}
    curve ceph["Ceph"]{7, 7, 7, 4, 6}
    curve gcs["Google Cloud Storage"]{6, 9, 8, 6, 7}
    graticule polygon
    ticks 5
    min 0
    max 10
```

## sankey

**CI compute budget · a month of pipeline minutes**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/sankey.mmd)

```mermaid
---
title: "CI compute budget · a month of pipeline minutes"
---
sankey
    %% Sankey diagram showing 12,000 monthly CI minutes splitting into unit test, E2E, build, and lint stages, then merging into passed, failed, and flaked outcomes, with the flaky-rerun path highlighted as the one accent flow.
    CI minutes,Unit tests,5200
    CI minutes,E2E,4000
    CI minutes,Build,2000
    CI minutes,Lint,800
    Unit tests,Flaked,800
    Unit tests,Passed,4400
    E2E,Flaked,200
    E2E,Passed,3800
    Build,Passed,800
    Build,Failed,1200
    Lint,Passed,400
    Lint,Failed,400
```

Sankey diagram showing 12,000 monthly CI minutes splitting into unit test, E2E, build, and lint stages, then merging into passed, failed, and flaked outcomes, with the flaky-rerun path highlighted as the one accent flow.

All 12,000 minutes are accounted for. The two flaked paths carry 1,000 minutes.

## scatter

**Deploy frequency vs. lead time · 12 teams**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/scatter.mmd)

```mermaid
quadrantChart
    accTitle: Deploy frequency vs. lead time · 12 teams
    accDescr: Scatter plot showing twelve engineering teams by deploy frequency and lead time, with Platform in the best-performing quadrant.
    x-axis 0 deploys --> 20 deploys per week
    y-axis 0 days --> 24 days lead time
    quadrant-2 HIGH LEAD TIME
    quadrant-4 LOW LEAD TIME
    Team 1: [0.1, 0.833]
    Team 2: [0.2, 0.75]
    Team 3: [0.2, 0.667]
    Team 4: [0.3, 0.583]
    Team 5: [0.4, 0.5]
    Team 6: [0.4, 0.417]
    Team 7: [0.5, 0.333]
    Team 8: [0.6, 0.25]
    Team 9: [0.6, 0.417]
    Team 10: [0.8, 0.167]
    Team 11: [1, 0.083]
    Platform: [0.900, 0.125] color: #bf4520, radius: 6
```

The twelve points retain their positions on normalized axes. Unnamed source points receive neutral labels; the rendered chart omits the trend line.

## treemap

**World population · six continents**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/treemap.mmd)

```mermaid
treemap
    accTitle: World population · six continents
    accDescr: Treemap of world population by continent in mid-2023, where cell area is population; Asia holds about 59 percent of the world total and Oceania, at under one percent, is too small to label.
    "World population · mid-2023 · billions"
        "Asia · 59%" : 4.78:::asia
        "Africa · 18%" : 1.48
        "Europe · 9%" : 0.75
        "North America · 8%" : 0.61
        "South America · 5%" : 0.43
        "Oceania · 0.6%" : 0.05
    classDef asia fill:#faeae3,stroke:#bf4520,color:#2d3142;
```

The native treemap retains the rounded populations in billions. Tile shapes depend on Mermaid’s tiling algorithm.

## unit-grid

**Release readiness, 64 percent complete**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/unit-grid.mmd)

```mermaid
---
title: "Release readiness, 64 percent complete"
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

A ten by ten unit grid showing 64 completed release checks and 36 remaining checks. Each square represents one check.

Each square is one release check. The last completed square is the focal cell.

## waterfall

**Cloud budget bridge · FY25 → FY26**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/waterfall.mmd)

```mermaid
---
title: "Cloud budget bridge · FY25 → FY26"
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
    classDef add fill:#e7f0e6,stroke:#546e4b,color:#27362a
    class r2c3,r3c3,r3c5,r4c3 add
    classDef remove fill:#fae9e6,stroke:#a94333,color:#5e2218,stroke-dasharray:4 3
    class r2c4,r3c4 remove
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r3c6,r4c6 focal
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    class r5c2,r5c7,r6c2,r6c7,r7c2,r7c7,r8c2,r8c7,r9c2,r9c7,r10c2,r10c7,r11c2,r11c7,r12c2,r12c7,r13c2,r13c7,r14c2,r14c7 store
    class r15c2,r15c7,r16c2,r16c7 store
```

Waterfall chart bridging the FY25 cloud budget of 240 thousand dollars a month to the FY26 plan of 236, through headcount growth, reserved-instance savings, new ML workloads, and storage tiering — the largest saving.

A stepped block grid approximates the floating bars in $20K increments. Start, finish and signed changes are exact.
