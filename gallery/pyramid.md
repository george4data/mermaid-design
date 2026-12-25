# Pyramid

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/pyramid.mmd) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#pyramid-export)

**Content pyramid · what compounds** — Content pyramid showing short posts, essays, long-form guides, and a flagship book ordered by shipping cadence and leverage.

```mermaid
---
title: "Content pyramid · what compounds"
config:
  htmlLabels: true
  block:
    padding: 0
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodeLabel, .label text, .label { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
    .nodeLabel { font-size: 12px; font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .nodeLabel b { padding: 0 48px; font-size: 15px; font-weight: 600; font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
    path.flowchart-link { stroke: #9c9fab; }
    .tier1 rect { clip-path: polygon(50% 0, 50% 0, 100% 100%, 0 100%); }
    .tier2 rect { clip-path: polygon(25% 0, 75% 0, 100% 100%, 0 100%); }
    .tier3 rect { clip-path: polygon(16.667% 0, 83.333% 0, 100% 100%, 0 100%); }
    .tier4 rect { clip-path: polygon(12.5% 0, 87.5% 0, 100% 100%, 0 100%); }
    .tier1 .nodeLabel p { padding-bottom: 9px; }
    .tier1 { filter: drop-shadow(1px 0 0 #bf4520) drop-shadow(-1px 0 0 #bf4520) drop-shadow(0 1px 0 #bf4520) drop-shadow(0 -1px 0 #bf4520); }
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
    %% Content pyramid showing short posts, essays, long-form guides, and a flagship book ordered by shipping cadence and leverage.
    columns 1
    block:canvas
        columns 12
        heading(["Content pyramid · what compounds"]):12
        %% pyramid-tiers
        axisTop["rarer"]:2 space:3 apex["<br/><br/><br/><b>Flagship book</b><br/>Every 3–5 years"]:2 apexNote["the apex"]:2 space:3
        space:4 guides["<b>Long-form guides</b><br/>Quarterly · 4,000+ words"]:4 guidesNote["~4/yr"]:2 space:2
        space:3 essays["<b>Essays</b><br/>Weekly · 800–1,500 words"]:6 essaysNote["~48/yr"]:2 space
        axisBottom["more often"]:2 posts["<b>Short posts</b><br/>Daily · ~200 words"]:8 postsNote["~240/yr"]:2
        legend(["orange = rarest, highest leverage · narrower = rarer"]):12
    end

    axisBottom --> axisTop

    classDef tier1 fill:#f9e0d6,stroke:none,color:#2d3142
    class apex tier1
    classDef tier2 fill:#e9ebef,stroke:#f5f5f5,stroke-width:3px,color:#2d3142
    class guides tier2
    classDef tier3 fill:#e9ebef,stroke:#f5f5f5,stroke-width:3px,color:#2d3142
    class essays tier3
    classDef tier4 fill:#e9ebef,stroke:#f5f5f5,stroke-width:3px,color:#2d3142
    class posts tier4
    style canvas fill:#f5f5f5,stroke:#dcdde2
    classDef caption fill:none,stroke:none,color:#4f5d75
    class heading,legend,axisTop,axisBottom,guidesNote,essaysNote,postsNote caption
    classDef focalNote fill:none,stroke:none,color:#bf4520
    class apexNote focalNote
```

The four tiers form one triangle, with the yearly count beside each tier. Each `tierN` rule under `themeCSS` trims its tier to the triangle, so keep the column spans at 2, 4, 6 and 8. A viewer that ignores custom CSS shows four widening bars instead. The [standalone SVG export](../skills/mermaid-design/references/screenshot-templates.md#pyramid-export) draws the same pyramid without Mermaid.

## Sample prompt

```text
Use the mermaid-design skill (pyramid template) to create a 4-tier pyramid diagram ("Testing strategy pyramid · speed vs. cost"):
- Four widening tiers from apex to base:
  1. E2E journeys · Slowest · ~20 specs (focal burnt-tangerine apex)
  2. Contract tests · API boundaries · ~120 specs
  3. Integration tests · DB & queues · ~600 specs
  4. Unit tests · Milliseconds · ~4,000 specs
Return one complete native Mermaid block with the editorial theme with continuous sides, a pointed apex and the spec counts beside the tiers (keep the %% pyramid-tiers marker for SVG export).
```
