# Sankey diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/sankey.mmd)

**CI compute budget · a month of pipeline minutes** — Sankey diagram showing 12,000 monthly CI minutes splitting into unit test, E2E, build, and lint stages, then merging into passed, failed, and flaked outcomes, with the flaky-rerun path highlighted as the one accent flow.

```mermaid
---
title: "CI compute budget · a month of pipeline minutes"
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodes .node:first-child rect { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6000px; stroke-linecap: square; stroke-linejoin: round; stroke-dasharray: none; stroke-opacity: 1; }
    .node-labels text { font-size: 13px; font-weight: 600; paint-order: stroke; stroke: #f5f5f5; stroke-width: 4px; stroke-linejoin: round; }
    .links path { stroke-opacity: 0.32; mix-blend-mode: normal; }
  sankey:
    width: 900
    height: 460
    nodeWidth: 12
    nodePadding: 34
    suffix: " min"
    linkColor: target
    nodeColors:
      "CI minutes": "#2d3142"
      "Unit tests": "#4f5d75"
      "E2E": "#4f5d75"
      "Build": "#4f5d75"
      "Lint": "#4f5d75"
      "Passed": "#4f5d75"
      "Failed": "#4f5d75"
      "Flaked": "#bf4520"
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#f5f5f5"
    primaryTextColor: "#2d3142"
    textColor: "#2d3142"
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

All 12,000 minutes are accounted for. The two flaked paths carry 1,000 minutes.

## Sample prompt

```text
Use the mermaid-design skill (sankey template) to create a 3-column Sankey budget flow ("Monthly cloud spend · $24,000"):
- Source: Cloud spend splitting into Compute (12000), Storage (6000), Network (4000), and AI APIs (2000).
- Outcomes: Production (17500), Staging (4200), and Idle waste (2300 — make Idle waste the single burnt-tangerine focal target using native sankey.nodeColors and linkColor: target).
Return one complete native Mermaid block with the editorial theme.
```
