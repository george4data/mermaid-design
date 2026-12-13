# Scenario matrix (2×2)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Matrices and spatial diagrams · [Editable template](../skills/mermaid-design/assets/screenshot-templates/quadrant-consultant.mmd)

**Workplace 2030 · Remote × AI automation** — Scenario matrix showing four workplace futures across remote-to-in-person and human-to-AI axes, with agent teams as the headline bet.

```mermaid
---
title: "Workplace 2030 · Remote × AI automation"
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
## Sample prompt

```text
Use the mermaid-design skill (quadrant-consultant template) to create a 2×2 strategic scenario matrix ("AI support 2028 · Self-serve × Agent autonomy"):
- Axes: LOW AUTONOMY vs. HIGH AUTONOMY across columns, HUMAN-LED vs. SELF-SERVE across rows.
- Four rich scenario cards with bold titles and 2–3 concise traits each, highlighting the top-right headline bet ("Autonomous Resolution Desk") in burnt-tangerine.
Return one complete native Mermaid block with the editorial theme.
```
