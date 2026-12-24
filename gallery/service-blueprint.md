# Service blueprint

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/service-blueprint.mmd)

**Trial to paid — what the customer never sees** — Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.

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
    minNodeWidth: 140
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: false
    columnGap: 20
    rowGap: 14
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      s1: {row: 0, column: 1}
      s2: {row: 0, column: 2}
      s3: {row: 0, column: 3}
      s4: {row: 0, column: 4}
      s5: {row: 0, column: 5}
      r1: {row: 1, column: 0, horizontalAlign: right}
      r2: {row: 2, column: 0, horizontalAlign: right}
      r3: {row: 3, column: 0, horizontalAlign: right}
      r4: {row: 5, column: 0, horizontalAlign: right}
      r5: {row: 6, column: 0, horizontalAlign: right}
      e1: {row: 1, column: 1}
      e2: {row: 1, column: 2}
      e3: {row: 1, column: 3}
      e4: {row: 1, column: 4}
      e5: {row: 1, column: 5}
      c1: {row: 2, column: 1}
      c2: {row: 2, column: 2}
      c3: {row: 2, column: 3}
      c4: {row: 2, column: 4}
      c5: {row: 2, column: 5}
      f1: {row: 3, column: 1}
      f2: {row: 3, column: 2}
      f3: {row: 3, column: 3}
      f4: {row: 3, column: 4}
      f5: {row: 3, column: 5}
      v1: {row: 4, column: 0}
      v2: {row: 4, column: 6}
      b1: {row: 5, column: 1}
      b2: {row: 5, column: 2}
      b3: {row: 5, column: 3}
      b4: {row: 5, column: 4}
      b5: {row: 5, column: 5}
      p1: {row: 6, column: 1}
      p2: {row: 6, column: 2}
      p3: {row: 6, column: 3}
      p4: {row: 6, column: 4}
      p5: {row: 6, column: 5}
---
flowchart TB
    accTitle: Trial to paid — what the customer never sees
    accDescr: Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.
    subgraph canvas["Trial to paid — what the customer never sees"]
        subgraph body[" "]
            s1["`STAGE 1
            **Sign up**`"]:::heading
            s1@{ shape: text }
            s2["`STAGE 2
            **Activate**`"]:::heading
            s2@{ shape: text }
            s3["`STAGE 3
            **Hit the limit**`"]:::headingFocal
            s3@{ shape: text }
            s4["`STAGE 4
            **Upgrade**`"]:::heading
            s4@{ shape: text }
            s5["`STAGE 5
            **First invoice**`"]:::heading
            s5@{ shape: text }
            r1["EVIDENCE"]:::heading
            r1@{ shape: text }
            r2["CUSTOMER"]:::heading
            r2@{ shape: text }
            r3["FRONTSTAGE"]:::heading
            r3@{ shape: text }
            r4["BACKSTAGE"]:::heading
            r4@{ shape: text }
            r5["SUPPORT"]:::heading
            r5@{ shape: text }
            e1["`**Welcome email**`"]
            e2["`**Product UI**`"]
            e3["`**Paywall**`"]
            e4["`**Checkout form**`"]
            e5["`**PDF invoice**`"]
            c1["`**Create account**`"]
            c2["`**Use product**`"]
            c3["`**Retry payment**`"]
            c4["`**Pick plan**`"]
            c5["`**Read bill**`"]
            f1["`**Welcome**`"]
            f2["`**In-app nags**`"]
            f3["`**Pay modal**`"]
            f4["`**Checkout**`"]
            f5["`**Receipt**`"]
            v1[" "]:::ghost
            v1@{ shape: f-circ }
            v2[" "]:::ghost
            v2@{ shape: f-circ }
            b1["`**CRM write**`"]:::external
            b2["`**Usage meter**`"]:::external
            b3["`**dunning-job**
            timeout · 4h`"]:::focal
            b4["`**Tax calc**`"]:::external
            b5["`**Ledger**`"]:::external
            p1["`**Email**`"]:::external
            p2["`**Analytics**`"]:::external
            p3["`**Card processor**`"]:::external
            p4["`**—**`"]:::external
            p5["`**GL**`"]:::external
        end
        legend["`□ Visible to the customer · ▤ Backstage / support · *■ Focal cell: timeout* · ─ Line of visibility`"]:::legend
    end
    v1 ---|LINE OF VISIBILITY| v2
    linkStyle 0 stroke:#4f5d75,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef external fill:#e4e5ea,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef ghost fill:none,stroke:none,color:transparent
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef headingFocal fill:none,stroke:none,color:#bf4520
    classDef legend fill:none,stroke:none,color:#4f5d75
```
## Sample prompt

```text
Use the mermaid-design skill (service-blueprint template) to create a 5-stage service blueprint ("Online return — what the shopper never sees"):
- Columns: 1 · Start return, 2 · Print label, 3 · Drop off, 4 · Inspect item, 5 · Issue refund.
- Rows: EVIDENCE, CUSTOMER, FRONTSTAGE, a full-width LINE OF VISIBILITY band, BACKSTAGE, and SUPPORT.
- Highlight the focal failure point under Stage 4 Backstage ("Warehouse scan backlog · 36h").
Return one complete native Mermaid block with the editorial theme.
```
