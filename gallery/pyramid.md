# Pyramid

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/pyramid.mmd) · [SVG export](../skills/mermaid-design/references/screenshot-templates.md#pyramid-export)

**Content pyramid · what compounds** — Content pyramid showing short posts, essays, long-form guides, and a flagship book ordered by shipping cadence and leverage.

```mermaid
---
title: "Content pyramid · what compounds"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodeLabel, .label text, .label { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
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
        columns 10
        heading(["Content pyramid · what compounds"]):10
        %% pyramid-tiers
        space:3 apex[/"Flagship book
        Every 3–5 years"\]:4 space:3
        space:2 guides[/"Long-form guides
        Quarterly · 4,000+ words · ~4/yr"\]:6 space:2
        space essays[/"Essays
        Weekly · 800–1,500 words · ~48/yr"\]:8 space
        posts[/"Short posts
        Daily · ~200 words · ~240/yr"\]:10
        legend(["orange = rarest, highest leverage · narrower = rarer"]):10
    end

    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142
    class apex focal
    classDef tier fill:#ececec,stroke:#bfc0c0,color:#2d3142
    class guides,essays,posts tier
    style canvas fill:#f5f5f5,stroke:#dcdde2
    classDef caption fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:12px
    class heading,legend caption
```

The Mermaid preview uses four progressively wider tiers. The [standalone SVG export](../skills/mermaid-design/references/screenshot-templates.md#pyramid-export) draws a pointed apex and continuous sides.

## Sample prompt

```text
Use the mermaid-design skill (pyramid template) to create a 4-tier pyramid diagram ("Testing strategy pyramid · speed vs. cost"):
- Four widening tiers from apex to base:
  1. E2E journeys · Slowest · ~20 specs (focal burnt-tangerine apex)
  2. Contract tests · API boundaries · ~120 specs
  3. Integration tests · DB & queues · ~600 specs
  4. Unit tests · Milliseconds · ~4,000 specs
Return one complete native Mermaid block with the editorial theme (and keep the %% pyramid-tiers marker for SVG export).
```
