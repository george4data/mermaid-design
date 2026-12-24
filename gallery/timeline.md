# Timeline

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/timeline.mmd)

**Product launch · fourteen months** — Timeline showing product milestones from the first post in February 2025 through three design versions and the schematic skill in April 2026.

```mermaid
---
title: "Product launch · fourteen months"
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
    %% Timeline showing product milestones from the first post in February 2025 through three design versions and the schematic skill in April 2026.
    columns 1
    block:canvas
        columns 17
        heading(["Product launch · fourteen months"]):17
        space:2 textV1["APR 2025
        Design v1"]:3 space:6 textV3["JAN 2026
        Design v3
        complexity budget"]:3 space:3
        axisStart[" "] first((" ")) space v1((" ")) space:4 v2((" ")) space:3 v3((" ")) space:2 skill((" ")) axisEnd[" "]
        textFirst["FEB 2025
        First post"]:3 space:4 textV2["SEP 2025
        Design v2
        typography pass"]:3 space:4 textSkill["APR 2026 · NOW
        Schematic skill
        eight diagram types"]:3
        legend(["● Event · orange = major milestone · spacing is proportional to elapsed time"]):17
    end

    axisStart --- first
    first --- v1
    v1 --- v2
    v2 --- v3
    v3 --- skill
    skill --- axisEnd
    textV1 --- v1
    textV3 --- v3
    first --- textFirst
    v2 --- textV2
    skill --- textSkill
    classDef dot fill:#2d3142,stroke:#2d3142
    class first,v1,v2 dot
    classDef major fill:#bf4520,stroke:#bf4520
    class v3,skill major
    classDef milestone fill:none,stroke:none,color:#2d3142,font-size:13px
    class textFirst,textV1,textV2 milestone
    classDef majorText fill:none,stroke:none,color:#bf4520,font-size:13px
    class textV3,textSkill majorText
    classDef anchor fill:none,stroke:none,color:transparent
    class axisStart,axisEnd anchor
    style canvas fill:#f5f5f5,stroke:#dcdde2
    classDef caption fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:12px
    class heading,legend caption
```

The five milestone dates match the reference. One grid column stands for one month, so the spacing is proportional to elapsed time.

## Sample prompt

```text
Use the mermaid-design skill (timeline template) to create a horizontal milestone timeline ("Platform migration · twelve months"):
- Five milestones from Q1 2026 to Q1 2027: Jan 2026 (Audit legacy APIs), Apr 2026 (Dual-write shadow mode), Jul 2026 (First 10% traffic cutover — focal milestone), Oct 2026 (100% cutover complete), Jan 2027 (Decommission legacy cluster).
Return one complete native Mermaid block with the editorial theme.
```
