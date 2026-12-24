# Treemap

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/treemap.mmd)

**World population · six continents** — Treemap of world population by continent in mid-2023, where cell area is population; Asia holds about 59 percent of the world total and Oceania, at under one percent, is too small to label.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .treemapSection rect { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .treemapLeaf { fill-opacity: 1; stroke-width: 1px; }
    .treemapLabel, .treemapSectionLabel { font-weight: 600; }
    .treemapValue, .treemapSectionValue { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
  themeVariables:
    background: "#f5f5f5"
    primaryColor: "#e1e2e4"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#bfc0c0"
    textColor: "#2d3142"
    cScale0: "#f5f5f5"
---
treemap
    accTitle: World population · six continents
    accDescr: Treemap of world population by continent in mid-2023, where cell area is population; Asia holds about 59 percent of the world total and Oceania, at under one percent, is too small to label.
    "World population · mid-2023 · billions"
        "Asia · 59%" : 4.78:::asia
        "Africa · 18%" : 1.48:::africa
        "Europe · 9%" : 0.75:::europe
        "North America · 8%" : 0.61:::namerica
        "South America · 5%" : 0.43:::samerica
        "Oceania · 0.6%" : 0.05:::oceania
    classDef asia fill:#faeae3,stroke:#bf4520,color:#2d3142;
    classDef africa fill:#d5d6d9,stroke:#bfc0c0,color:#2d3142;
    classDef europe fill:#dbdcdf,stroke:#bfc0c0,color:#2d3142;
    classDef namerica fill:#e1e2e4,stroke:#bfc0c0,color:#2d3142;
    classDef samerica fill:#e7e8e9,stroke:#bfc0c0,color:#2d3142;
    classDef oceania fill:#ededee,stroke:#bfc0c0,color:#2d3142;
```

The native treemap retains the rounded populations in billions. Tile shapes depend on Mermaid’s tiling algorithm.

## Sample prompt

```text
Use the mermaid-design skill (treemap template) to create a proportional treemap ("Cloud storage footprint · 120 TB"):
- Root: "Storage footprint · TB".
- Six leaves: Event Logs · 54% (64.8, focal burnt-tangerine class), Backups · 20% (24.0), Media Assets · 12% (14.4), Analytics Marts · 8% (9.6), Search Indexes · 4% (4.8), Temp Cache · 2% (2.4) shaded across the neutral grey ramp.
Return one complete native Mermaid block with the editorial theme.
```
