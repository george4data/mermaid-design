# Layer stack

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/layers.mmd)

**AI app stack · Where the work actually happens** — Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.

```mermaid
---
title: "AI app stack · Where the work actually happens"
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
    %% Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.
    columns 4
    r1c1["ABSTRACTION"]:4
    r2c1["L5 · UI surface"]:3 r2c2["chat, editor, canvas"]
    r3c1["L4 · Agent harness"]:3 r3c2["tools, memory, loop"]
    r4c1["L3 · Prompt layer"]:3 r4c2["system, few-shot, caching"]
    r5c1["L2 · SDK / client"]:3 r5c2["auth, retries, streaming"]
    r6c1["L1 · Model weights"]:3 r6c2["opus, sonnet, haiku"]
    r7c1["SILICON"]:4

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r7c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c1,r2c2 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r3c1,r3c2 focal
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r4c1,r4c2 subtle
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    class r5c1,r5c2 store
    classDef zone fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class r6c1,r6c2 zone
```

Abstraction runs from the UI at the top to model weights at the bottom.

## Sample prompt

```text
Use the mermaid-design skill (layers template) to create a 5-layer vertical architecture stack ("Modern data stack · Where governance breaks"):
- Layers top-to-bottom: BI & Dashboards, Semantic Layer (highlight as the single focal layer), Transformation (dbt), Cloud Warehouse, Ingestion & CDC.
- Include concise tool examples on each layer and clean editorial shading from top to bottom.
Return one complete native Mermaid block with the editorial theme.
```
