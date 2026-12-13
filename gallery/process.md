# Cross-functional process

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/process.mmd)

**Order fulfillment across four teams** — Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.

```mermaid
---
title: "Order fulfillment across four teams"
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
    %% Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.
    %% Space tracks leave room for the connectors.
    columns 62
    space:6 space r1c2["1 · ORDER"]:6 space r1c3["2 · VERIFY"]:6 space r1c4["3 · ALLOCATE"]:6 space r1c5["4 · PICK"]:6 space r1c6["5 · PACK"]:6 space r1c7["6 · PAY"]:6 space r1c8["7 · RECEIVE"]:6 space r1c9["8 · CLOSE"]:6
    r2c1["CUSTOMER"]:6 space r2c2["Place order
    cart → order
    storefront · DB out"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r2c8["Receive shipment
    receipt → confirmed
    delivery portal · TB → WB"]:6 space space:6
    space:62
    r3c1["SUPPORT"]:6 space space:6 space r3c3["Verify order
    order → cleared
    service desk · DB → DB"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r3c9["Close order
    confirmed → closed
    service desk · WB in"]:6
    space:62
    r4c1["WAREHOUSE"]:6 space space:6 space space:6 space r4c4["Allocate stock
    order → pick list
    inventory system · DB → LS"]:6 space r4c5["Pick items
    list → picked
    handheld scanner · LS → LS"]:6 space r4c6["Pack order
    picked → shipment
    packing station · LS → FL"]:6 space space:6 space space:6 space space:6
    space:62
    r5c1["FINANCE"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r5c7["Capture payment
    shipment → receipt
    payment gateway · FL → TB"]:6 space space:6 space space:6
    r2c2 --> r3c3
    r3c3 --> r4c4
    r4c4 --> r4c5
    r4c5 --> r4c6
    r4c6 --> r5c7
    r5c7 --> r2c8
    r2c8 --> r3c9

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c5,r1c6,r1c7,r1c8,r1c9,r2c1,r3c1,r4c1,r5c1 head
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r1c4,r4c4 focal
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c8,r3c3,r3c9,r4c5,r4c6,r5c7 plain
```

The eight columns follow the source activity order. Roles remain on their own rows, and Allocate stock is the focal handoff.

## Sample prompt

```text
Use the mermaid-design skill (process template) to create an 8-column cross-functional process diagram ("Customer refund across four teams"):
- Rows by team: Customer, Support, Risk & Fraud, Finance.
- Trace steps left-to-right across 8 stages from submitting a refund request to issuing the statement credit, making "Verify eligibility" under Risk & Fraud the single focal handoff.
Keep spacer tracks so diagonal handoff arrows never crowd the boxes.
Return one complete native Mermaid block with the editorial theme.
```
