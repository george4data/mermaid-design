# Matrices and spatial diagrams

[All screenshot templates](README.md#screenshot-templates)

## dp-security-matrix

**Data platform access matrix**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/dp-security-matrix.mmd)

```mermaid
---
title: "Data platform access matrix"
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

A five by five permission matrix for platform roles and components.

## pyramid

**Content pyramid · what compounds**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/pyramid.mmd)

```mermaid
---
title: "Content pyramid · what compounds"
---
block
    %% pyramid-tiers
    %% Content pyramid showing short posts, essays, long-form guides, and a flagship book ordered by shipping cadence and leverage.
    columns 8
    space:3 apex["Flagship book
    Every 3–5 years"]:2 space:3
    space:2 guides["Long-form guides
    Quarterly · 4,000+ words · ~4/yr"]:4 space:2
    space essays["Essays
    Weekly · 800–1,500 words · ~48/yr"]:6 space
    posts["Short posts
    Daily · ~200 words · ~240/yr"]:8

    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class apex focal
    classDef guidesTier fill:#e9ebef,stroke:#7a8399,color:#2d3142
    class guides guidesTier
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class essays subtle
    classDef zone fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class posts zone
```

Content pyramid showing short posts, essays, long-form guides, and a flagship book ordered by shipping cadence and leverage.

The Mermaid preview uses four progressively wider tiers. The [standalone SVG export](../skills/mermaid-design/references/screenshot-templates.md#pyramid-export) draws a pointed apex and continuous sides.

## quadrant-consultant

**Workplace 2030 · Remote × AI automation**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/quadrant-consultant.mmd)

```mermaid
---
title: "Workplace 2030 · Remote × AI automation"
---
block
    %% Scenario matrix showing four workplace futures across remote-to-in-person and human-to-AI axes, with agent teams as the headline bet.
    columns 3
    space r1c2["HUMAN"] r1c3["AI"]
    r2c1["REMOTE"] r2c2["01 · Distributed humans ·
    Async-first, global hiring,
    Slack-heavy. Human-centric
    workflows, low AI leverage."] r2c3["02 · Agent teams · Humans
    orchestrate; AI handles the
    routine layer. Small,
    high-leverage teams."]
    r3c1["IN-PERSON"] r3c2["03 · Office classic ·
    Return-to-office mandates, manual
    work. Techlash prolongs the status
    quo."] r3c3["04 · In-person + AI · Smart
    offices, AI-augmented staff.
    Physical presence is the moat, AI
    is the lever."]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r2c1,r3c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r3c2,r3c3 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r2c3 focal
```

Scenario matrix showing four workplace futures across remote-to-in-person and human-to-AI axes, with agent teams as the headline bet.
