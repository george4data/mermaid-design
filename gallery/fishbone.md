# Fishbone (Ishikawa)

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/fishbone.mmd)

**Checkout p99 latency · Root-cause fishbone** — Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.

```mermaid
---
title: "Checkout p99 latency · Root-cause fishbone"
config:
  theme: base
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryBorderColor: "#4f5d75"
    primaryTextColor: "#2d3142"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
---
ishikawa-beta
    %% Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.
    Checkout p99 latency · 4x for 90 minutes
        DEPLOY
            canary skipped
            config drift
        DATA
            index missing on orders.created_at · confirmed root cause
            table 3x forecast
        RUNTIME
            connection pool cap 20
            GC pauses
        OBSERVABILITY
            no p99 alert
            dashboard sampled at 5m
        PEOPLE
            on-call handover mid-incident
```

The confirmed cause is labeled in the Data branch.

## Sample prompt

```text
Use the mermaid-design skill (fishbone template) to create an Ishikawa root-cause fishbone diagram for an incident: "API error rate 5xx · 12% for 40 minutes".
Include five cause categories with 2 causes each:
- RELEASE: missing canary gate, schema migration order
- DATABASE: lock contention on sessions table · confirmed root cause, stale query stats
- INFRASTRUCTURE: autoscaler cooldown 10m, regional NAT saturation
- MONITORING: error budget alert muted, 5m log ingestion lag
- PROCESS: late rollback approval
Return one complete native Mermaid block with the editorial theme.
```
