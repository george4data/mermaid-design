# Venn diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/venn.mmd)

**Good design · Desirable × Feasible × Viable** — Venn diagram showing desirable, feasible, and viable product qualities intersecting at shippable.

```mermaid
---
title: "Good design · Desirable × Feasible × Viable"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .venn-title { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .venn-title { font-size: 15px; font-weight: 600; }
    .venn-area text { font-size: 15px !important; font-weight: 600; }
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    textColor: "#2d3142"
---
venn-beta
    %% Venn diagram showing desirable, feasible, and viable product qualities intersecting at shippable.
    set Feasible
    set Viable
    set Desirable
    union Desirable,Feasible:4
    union Desirable,Viable:4
    union Feasible,Viable:4
    union Desirable,Feasible,Viable["Shippable"]:2.05
    style Desirable fill:#2d3142, fill-opacity:0.04, stroke:#2d3142, stroke-width:1, color:#2d3142
    style Feasible fill:#4f5d75, fill-opacity:0.05, stroke:#4f5d75, stroke-width:1, color:#2d3142
    style Viable fill:#5a6580, fill-opacity:0.05, stroke:#5a6580, stroke-width:1, color:#2d3142
    style Desirable,Feasible,Viable fill:#2d3142, color:#ffffff
```

Desirable means people want it, feasible means we can build it, and viable means the business sustains it. Their overlap is the Shippable sweet spot.

## Sample prompt

```text
Use the mermaid-design skill (venn template) to create a 3-circle Venn diagram ("Healthy engineering platform · Fast × Safe × Simple"):
- Three equal sets: Fast, Safe, Simple with subtle tinted fills and crisp borders.
- Label the three-way center intersection "Adopted" in dark ink fill (#2d3142) with white text.
Return one complete native Mermaid block with the editorial theme.
```
