# IT current-state landscape

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Systems and architecture · [Editable template](../skills/mermaid-design/assets/screenshot-templates/it-state.mmd)

**Northwind Retail current IT landscape** — Three zones show collection, processing, and dissemination through manual file handoffs.

```mermaid
---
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
flowchart LR
    accTitle: Northwind Retail current IT landscape
    accDescr: Three zones show collection, processing, and dissemination through manual file handoffs.
    subgraph collection["COLLECTION"]
        pos["`**Point-of-Sale Exports**
    nightly · CSV`"]
        online["`**Online Store Export**
    orders · flat file`"]
        supplier["`**Supplier Price Lists**
    external · XLSX`"]:::external
    end
    subgraph process["PROCESSING"]
        drive["`**Shared Drive**
    no version control
    department folders`"]:::focal
        sheets["`**Spreadsheet Handoffs**
    local workbooks · macros
    manual reconciliation`"]
        rdbms[("`**On-prem RDBMS**
    inventory · finance`")]:::store
        drive -.->|COPY| sheets
        sheets -->|LOAD| rdbms
    end
    subgraph output["DISSEMINATION"]
        portal["`**Reporting Portal**
    manual refresh`"]:::focal
        packs["`**Email Report Packs**
    weekly · PDF`"]
        regional["`**Regional Managers**
    12 store regions`"]
        portal -->|PDF| packs
        packs -.->|EMAIL| regional
    end
    pos -->|CSV| drive
    online -->|EXPORT| drive
    supplier -.->|XLSX| drive
    sheets -->|XLSX| portal

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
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
