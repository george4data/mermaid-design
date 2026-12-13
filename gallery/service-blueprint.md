# Service blueprint

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/service-blueprint.mmd)

**Trial to paid — what the customer never sees** — Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.

```mermaid
---
title: "Trial to paid — what the customer never sees"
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
    %% Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.
    columns 6
    space r1c2["1 · Sign up"] r1c3["2 · Activate"] r1c4["3 · Hit the limit"] r1c5["4 · Upgrade"] r1c6["5 · First invoice"]
    r2c1["EVIDENCE"] r2c2["Welcome email"] r2c3["Product UI"] r2c4["Paywall"] r2c5["Checkout form"] r2c6["PDF invoice"]
    r3c1["CUSTOMER"] r3c2["Create account"] r3c3["Use product"] r3c4["Retry payment"] r3c5["Pick plan"] r3c6["Read bill"]
    r4c1["FRONTSTAGE"] r4c2["Welcome"] r4c3["In-app nags"] r4c4["Pay modal"] r4c5["Checkout"] r4c6["Receipt"]
    r5c1["LINE OF VISIBILITY"]:6
    r6c1["BACKSTAGE"] r6c2["CRM write"] r6c3["Usage meter"] r6c4["dunning-job timeout · 4h"] r6c5["Tax calc"] r6c6["Ledger"]
    r7c1["SUPPORT"] r7c2["Email"] r7c3["Analytics"] r7c4["Card processor"] r7c5["—"] r7c6["GL"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c4,r1c5,r1c6,r2c1,r3c1,r4c1,r5c1,r6c1,r7c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r2c4,r2c5,r2c6,r3c2,r3c3,r3c4,r3c5,r3c6,r4c2,r4c3,r4c4,r4c5,r4c6,r6c2,r6c3,r6c5,r6c6,r7c2 plain
    class r7c3,r7c4,r7c5,r7c6 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r6c4 focal
```
## Sample prompt

```text
Use the mermaid-design skill (service-blueprint template) to create a 5-stage service blueprint ("Online return — what the shopper never sees"):
- Columns: 1 · Start return, 2 · Print label, 3 · Drop off, 4 · Inspect item, 5 · Issue refund.
- Rows: EVIDENCE, CUSTOMER, FRONTSTAGE, a full-width LINE OF VISIBILITY band, BACKSTAGE, and SUPPORT.
- Highlight the focal failure point under Stage 4 Backstage ("Warehouse scan backlog · 36h").
Return one complete native Mermaid block with the editorial theme.
```
