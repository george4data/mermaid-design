# Fishbone (Ishikawa)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/fishbone.mmd)

**Checkout p99 latency · Root-cause fishbone** — Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.

```mermaid
---
title: "Checkout p99 latency · Root-cause fishbone"
config:
  block:
    padding: 2
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .nodeLabel, .label text, .label { font-family: Geist, Inter, "Helvetica Neue", Arial, sans-serif; }
    path.flowchart-link { stroke-width: 1.2px; }
    path.flowchart-link:nth-of-type(6) { stroke: #bf4520; stroke-width: 1.8px; }
    .node rect { rx: 5px; ry: 5px; }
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
    %% Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.
    columns 1
    block:canvas
        columns 90
        heading(["Checkout p99 latency · Root-cause fishbone"]):90
        space:12 people["PEOPLE"]:10 space:12 runtime["RUNTIME"]:10 space:12 deploy["DEPLOY"]:10 space:24
        space:90
        space people1["on-call handover mid-incident"]:18 space:2 people1End[" "]:3 space:8 runtime1["GC pauses"]:9 space:2 runtime1End[" "]:3 space:8 deploy1["config drift"]:9 space:2 deploy1End[" "]:3 space:22
        space:29 runtime2["connection pool cap 20"]:14 space:2 runtime2End[" "]:3 space:7 deploy2["canary skipped"]:10 space:2 deploy2End[" "]:3 space:4 effectLabel["EFFECT"]:14 space:2
        space:12 spine[" "]:3 space:8 peopleJoint((" ")):4 space:6 observabilityJoint((" ")):4 space:8 runtimeJoint((" ")):4 space:11 dataJoint((" ")):4 space:3 deployJoint((" ")):4 space:3 effect["Checkout p99 latency
        4x for 90 minutes"]:14 space:2
        space:22 observability2["no p99 alert"]:9 space:2 observability2End[" "]:3 data2["index missing on orders.created_at"]:22 space:2 data2End[" "]:3 space:27
        space:14 observability1["dashboard sampled at 5m"]:15 space:2 observability1End[" "]:3 space:10 data1["table 3x forecast"]:12 space:2 data1End[" "]:3 space:29
        space:90
        space:21 observability["OBSERVABILITY"]:12 space:16 data["DATA"]:10 space:31
        legend(["orange bone = confirmed root cause · orange box = observed effect"]):90
    end

    spine --> effect
    people --- peopleJoint
    runtime --- runtimeJoint
    deploy --- deployJoint
    observability --- observabilityJoint
    data --- dataJoint
    people1 --- people1End
    runtime1 --- runtime1End
    runtime2 --- runtime2End
    deploy1 --- deploy1End
    deploy2 --- deploy2End
    observability1 --- observability1End
    observability2 --- observability2End
    data1 --- data1End
    data2 --- data2End
    classDef category fill:#ffffff,stroke:#4f5d75,color:#2d3142,font-size:15px,font-weight:600
    class people,runtime,deploy,observability category
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,font-size:15px,font-weight:600
    class data,effect focal
    classDef cause fill:none,stroke:none,color:#2d3142,font-family:monospace,font-size:13px
    class people1,runtime1,runtime2,deploy1,deploy2,observability1,observability2,data1,data2 cause
    classDef joint fill:#4f5d75,stroke:#4f5d75,color:transparent
    class peopleJoint,runtimeJoint,deployJoint,observabilityJoint joint
    classDef focalJoint fill:#bf4520,stroke:#bf4520,color:transparent
    class dataJoint focalJoint
    classDef anchor fill:none,stroke:none,color:transparent
    class spine,people1End,runtime1End,runtime2End,deploy1End,deploy2End,observability1End,observability2End,data1End,data2End anchor
    style canvas fill:#f5f5f5,stroke:#dcdde2
    classDef caption fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:13px
    class heading,legend,effectLabel caption
```

The rust branch leads to the confirmed root cause, the missing index on `orders.created_at`.

This is a block diagram because Mermaid's own fishbone type fixes the bone angle and wraps every cause at 15 characters. To edit it, keep each row at 90 columns. A bone moves two columns per row toward the spine, so move a cause and its `End` cell together.

## Sample prompt

```text
Use the mermaid-design skill (fishbone template) to create an Ishikawa root-cause fishbone diagram for an incident: "API error rate 5xx · 12% for 40 minutes".
Include five cause categories with 2 causes each:
- RELEASE: missing canary gate, schema migration order
- DATABASE: lock contention on sessions table · confirmed root cause, stale query stats
- INFRASTRUCTURE: autoscaler cooldown 10m, regional NAT saturation
- MONITORING: error budget alert muted, 5m log ingestion lag
- PROCESS: late rollback approval
Keep the slanted bones, one-line causes and rectangular effect box, and color only the confirmed branch rust.
Return one complete native Mermaid block with the editorial theme.
```
