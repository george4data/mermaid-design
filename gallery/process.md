# Cross-functional process

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/process.mmd)

**Order fulfillment across four teams** — Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.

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
    padding: 8
    minNodeWidth: 96
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: false
    columnGap: 32
    rowGap: 22
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      h1: {row: 0, column: 1}
      h2: {row: 0, column: 2}
      h3: {row: 0, column: 3}
      h4: {row: 0, column: 4}
      h5: {row: 0, column: 5}
      h6: {row: 0, column: 6}
      h7: {row: 0, column: 7}
      h8: {row: 0, column: 8}
      customer: {row: 1, column: 0}
      support: {row: 3, column: 0}
      warehouse: {row: 5, column: 0}
      finance: {row: 7, column: 0}
      place: {row: 1, column: 1}
      verifyBox: {row: 3, column: 2}
      verify: {row: 0, column: 0}
      allocate: {row: 5, column: 3}
      pick: {row: 5, column: 4}
      pack: {row: 5, column: 5}
      payBox: {row: 7, column: 6}
      pay: {row: 0, column: 0}
      receive: {row: 1, column: 7}
      closeBox: {row: 3, column: 8}
      close: {row: 0, column: 0}
      a1: {row: 2, column: 0}
      a2: {row: 2, column: 9}
      b1: {row: 4, column: 0}
      b2: {row: 4, column: 9}
      c1: {row: 6, column: 0}
      c2: {row: 6, column: 9}
---
flowchart LR
    accTitle: Order fulfillment across four teams
    accDescr: Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.
    subgraph canvas["Order fulfillment across four teams"]
        subgraph body[" "]
            h1["① ORDER"]:::heading
            h1@{ shape: text }
            h2["② VERIFY"]:::heading
            h2@{ shape: text }
            h3["③ ALLOCATE"]:::headingFocal
            h3@{ shape: text }
            h4["④ PICK"]:::heading
            h4@{ shape: text }
            h5["⑤ PACK"]:::heading
            h5@{ shape: text }
            h6["⑥ PAY"]:::heading
            h6@{ shape: text }
            h7["⑦ RECEIVE"]:::heading
            h7@{ shape: text }
            h8["⑧ CLOSE"]:::heading
            h8@{ shape: text }
            customer["CUSTOMER"]:::heading
            customer@{ shape: text }
            support["SUPPORT"]:::heading
            support@{ shape: text }
            warehouse["WAREHOUSE"]:::heading
            warehouse@{ shape: text }
            finance["FINANCE"]:::heading
            finance@{ shape: text }
            place["`**Place order**
            cart → order
            storefront
            DB out`"]
            subgraph verifyBox[" "]
                verify["`**Verify order**
                order → cleared
                service desk
                DB → DB`"]
            end
            allocate["`**Allocate stock**
            order → pick list
            inventory system
            DB → LS`"]:::focal
            pick["`**Pick items**
            list → picked
            handheld scanner
            LS → LS`"]
            pack["`**Pack order**
            picked → shipment
            packing station
            LS → FL`"]
            subgraph payBox[" "]
                pay["`**Capture payment**
                shipment → receipt
                payment gateway
                FL → TB`"]
            end
            receive["`**Receive shipment**
            receipt → confirmed
            delivery portal
            TB → WB`"]
            subgraph closeBox[" "]
                close["`**Close order**
                confirmed → closed
                service desk
                WB in`"]
            end
            a1[" "]:::ghost
            a1@{ shape: f-circ }
            a2[" "]:::ghost
            a2@{ shape: f-circ }
            b1[" "]:::ghost
            b1@{ shape: f-circ }
            b2[" "]:::ghost
            b2@{ shape: f-circ }
            c1[" "]:::ghost
            c1@{ shape: f-circ }
            c2[" "]:::ghost
            c2@{ shape: f-circ }
        end
        legend["`*→ Critical handoff* · → Sequential handoff · data in → out: DB records · LS task · FL document · TB transaction · WB web status`"]:::legend
    end
    style verifyBox fill:none,stroke:none
    style payBox fill:none,stroke:none
    style closeBox fill:none,stroke:none
    place --> verify
    verify --> allocate
    allocate --> pick --> pack
    pack --> pay
    pay --> receive
    receive --> close
    a1 --- a2
    b1 --- b2
    c1 --- c2
    linkStyle 1 stroke:#bf4520,stroke-width:1.5px
    linkStyle 7,8,9 stroke:#dcdde2

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef ghost fill:none,stroke:none,color:transparent
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
```

The eight columns follow the source activity order. Roles remain on their own rows, and Allocate stock is the focal handoff.

## Sample prompt

```text
Use the mermaid-design skill (process template) to create an 8-column cross-functional process diagram ("Customer refund across four teams"):
- Rows by team: Customer, Support, Risk & Fraud, Finance.
- Trace steps left-to-right across 8 stages from submitting a refund request to issuing the statement credit, making "Verify eligibility" under Risk & Fraud the single focal handoff.
Route every handoff as a right-angle elbow between lanes, with straight arrows inside a lane.
Return one complete native Mermaid block with the editorial theme.
```
