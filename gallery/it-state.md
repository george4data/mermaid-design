# IT current-state landscape

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/it-state.mmd)

**Northwind Retail current IT landscape** — Three zones show collection, processing, and dissemination through manual file handoffs.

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
    minNodeWidth: 170
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 128
    rowGap: 52
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      collection: {row: 0, column: 0}
      posPort: {row: 0, column: 0}
      pos: {row: 0, column: 0}
      store: {row: 1, column: 0}
      supplierPort: {row: 2, column: 0}
      supplier: {row: 0, column: 0}
      level: {row: 3, column: 0}
      processing: {row: 0, column: 1}
      drive: {row: 0, column: 0}
      sheets: {row: 1, column: 0}
      rdbms: {row: 2, column: 0}
      dissemination: {row: 0, column: 2}
      portal: {row: 0, column: 0}
      packs: {row: 1, column: 0}
      managers: {row: 2, column: 0}
---
flowchart LR
    accTitle: Northwind Retail current IT landscape
    accDescr: Three zones show collection, processing, and dissemination through manual file handoffs.
    subgraph canvas["Northwind Retail current IT landscape"]
        subgraph body[" "]
            subgraph collection["COLLECTION"]
                %% The unlabeled groups and the invisible spacer keep the source arrows apart.
                subgraph posPort[" "]
                pos["`**Point-of-Sale Exports**
                nightly · CSV`"]
                pos@{ shape: doc }
                end
                store["`**Online Store Export**
                orders · flat file`"]
                store@{ shape: doc }
                subgraph supplierPort[" "]
                supplier["`**Supplier Price Lists**
                external · XLSX`"]:::dashed
                supplier@{ shape: doc }
                end
                level[" "]:::ghost
                level@{ shape: f-circ }
            end
            subgraph processing["PROCESSING"]
                drive["`**Shared Drive**
                no version control
                department folders`"]:::focal
                sheets["`**Spreadsheet Handoffs**
                local workbooks · macros
                manual reconciliation`"]
                rdbms[("`**On-prem RDBMS**
                inventory · finance`")]:::subtle
            end
            subgraph dissemination["DISSEMINATION"]
                portal["`**Reporting Portal**
                manual refresh`"]:::focal
                packs["`**Email Report Packs**
                weekly · PDF`"]
                packs@{ shape: doc }
                managers["`**Regional Managers**
                12 store regions`"]:::dashed
            end
        end
        legend["`**→ Data flow** · *→ Pain point* · ⇢ Manual or external · *■ Bottleneck*`"]:::legend
    end
    pos e1@-->|CSV| drive
    store e2@-->|EXPORT| drive
    supplier e3@-.-> drive
    drive -.->|COPY| sheets
    sheets -->|LOAD| rdbms
    sheets e4@-->|XLSX| portal
    portal -->|PDF| packs
    packs -.->|EMAIL| managers
    linkStyle 0,1,2,6,7 color:#2e5aa8,stroke:#2e5aa8,stroke-width:1.5px
    linkStyle 3,5 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style posPort fill:none,stroke:none
    style supplierPort fill:none,stroke:none
    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef ghost fill:none,stroke:none,color:transparent
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef dashed fill:#f5f5f5,stroke:#4f5d75,color:#2d3142,stroke-dasharray:5 4
```
## Sample prompt

```text
Use the mermaid-design skill (it-state template) to create a current-state IT landscape diagram for a mid-size logistics company:
- Front-office channels: Customer Portal, Partner EDI, and Driver Mobile App.
- Core systems boundary: Order Management, Legacy WMS (highlight as focal modernization target), Billing ERP, and Identity Provider.
- Reporting & Integration: Integration Bus feeding an Enterprise Data Warehouse and Finance Reports.
Show current integrations and mark legacy manual handoffs with dashed arrows.
Return one complete native Mermaid block with the editorial theme.
```
