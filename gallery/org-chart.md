# Org chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/org-chart.mmd)

**Agent team org chart** — Org chart showing a command center routing work to specialist agents and escalation owners.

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
flowchart TB
    accTitle: Agent team org chart
    accDescr: Org chart showing a command center routing work to specialist agents and escalation owners.
    athena["`**Athena**
    @athena · route ambiguous work`"]:::focal
    growth["`**Growth**
    ads · analytics`"]
    content["`**Content**
    email · blog · SEO`"]
    commerce["`**Commerce**
    shopify · CRO`"]
    systems["`**Systems**
    agents · runtime`"]
    buyer["`**Media Buyer**
    Google · Meta`"]:::subtle
    maximo["`**Maximo**
    offers · strategy`"]:::subtle
    rory["`**Rory**
    copy · newsletter`"]:::subtle
    porter["`**Porter**
    Shopify admin`"]:::subtle
    atlas["`**Atlas**
    theme · APIs`"]:::subtle
    hermes["`**Hermes**
    Paperclip health`"]:::subtle
    athena --- growth & content & commerce & systems
    growth --- buyer & maximo
    content --- rory
    commerce --- porter & atlas
    systems --- hermes
    gaps["`**Setup gaps stay visible**
    specialists without Slack bots · approval gates · backend name mismatches`"]:::external

    %% Place the setup note below the specialists.
    buyer & maximo & rory & porter & atlas & hermes ~~~ gaps

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
```
## Sample prompt

```text
Use the mermaid-design skill (org-chart template) to create a top-to-bottom engineering org chart ("Platform engineering group"):
- Root: VP of Platform.
- Three leads below: Cloud Infra Lead, Developer Experience Lead (focal team), and Security & Compliance Lead.
- Two concrete sub-teams or roles under each lead (keep total nodes compact and readable).
Return one complete native Mermaid block with the editorial theme.
```
