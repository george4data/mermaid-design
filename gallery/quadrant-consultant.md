# Scenario matrix (2×2)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/quadrant-consultant.mmd)

**Workplace 2030 · Remote × AI automation** — Scenario matrix showing four workplace futures across remote-to-in-person and human-to-AI axes, with agent teams as the headline bet.

```mermaid
---
config:
  theme: base
  look: classic
  layout: grid
  htmlLabels: false
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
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
  themeCSS: |
    .node tspan, .edgeLabel tspan, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
    .node tspan[font-weight="bold"] { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; font-size: 14px; font-weight: 600; }
    .node tspan.text-outer-tspan { font-size: 14px; }
    .edgeLabel .label { transform: translate(0, -7px); }
    .edgeLabel text { text-anchor: middle; paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan { font-size: 10px; }
    .cluster-label tspan { font-size: 10px; letter-spacing: 0.14em; fill: #5a6580; }
    .legend tspan[font-weight="bold"] { fill: #2e5aa8 !important; font: 11px "Geist Mono", ui-monospace, Menlo, Consolas, monospace; }
    .legend tspan[font-style="italic"] { fill: #bf4520 !important; font-style: normal; }
    .cluster-label text { transform: translate(0, 8px); }
    .node rect, .cluster rect { rx: 6px; ry: 6px; }
    .edge-pattern-dotted { stroke-dasharray: 5 4; }
  flowchart:
    diagramPadding: 0
    padding: 11
    minNodeWidth: 270
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 40
    rowGap: 28
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      human: {row: 0, column: 1}
      ai: {row: 0, column: 2}
      remote: {row: 1, column: 0, horizontalAlign: right}
      person: {row: 2, column: 0, horizontalAlign: right}
      q1: {row: 1, column: 1}
      q2: {row: 1, column: 2}
      q3: {row: 2, column: 1}
      q4: {row: 2, column: 2}
---
flowchart TB
    accTitle: Workplace 2030 · Remote × AI automation
    accDescr: Scenario matrix showing four workplace futures across remote-to-in-person and human-to-AI axes, with agent teams as the headline bet.
    subgraph canvas["Workplace 2030 · Remote × AI automation"]
        subgraph body[" "]
            human["HUMAN"]:::heading
            human@{ shape: text }
            ai["AI"]:::heading
            ai@{ shape: text }
            remote["REMOTE"]:::heading
            remote@{ shape: text }
            person["IN-PERSON"]:::heading
            person@{ shape: text }
            q1["`**01 · Distributed humans**
            Async-first, global hiring,
            Slack-heavy. Human-centric
            workflows, low AI leverage.`"]:::subtle
            q2["`**02 · Agent teams**
            Humans orchestrate; AI handles
            the routine layer. Small,
            high-leverage teams.`"]:::focal
            q3["`**03 · Office classic**
            Return-to-office mandates,
            manual work. Techlash prolongs
            the status quo.`"]:::subtle
            q4["`**04 · In-person + AI**
            Smart offices, AI-augmented staff.
            Physical presence is the moat,
            AI is the lever.`"]:::subtle
        end
        legend["`*■ Headline bet* · □ Alternative future · axes: remote ↕ in-person, human ↔ AI`"]:::legend
    end


    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (quadrant-consultant template) to create a 2×2 strategic scenario matrix ("AI support 2028 · Self-serve × Agent autonomy"):
- Axes: LOW AUTONOMY vs. HIGH AUTONOMY across columns, HUMAN-LED vs. SELF-SERVE across rows.
- Four rich scenario cards with bold titles and 2–3 concise traits each, highlighting the top-right headline bet ("Autonomous Resolution Desk") in burnt-tangerine.
Return one complete native Mermaid block with the editorial theme.
```
