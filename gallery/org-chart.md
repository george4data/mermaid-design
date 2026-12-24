# Org chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/org-chart.mmd)

**Agent team org chart** — Org chart showing a command center routing work to specialist agents and escalation owners.

```mermaid
---
config:
  theme: base
  look: classic
  layout: elk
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
    minNodeWidth: 110
    wrappingWidth: 1200
    nodeSpacing: 24
  elk:
    mergeEdges: true
    considerModelOrder: NODES_AND_EDGES
    forceNodeModelOrder: true
    nodePlacementStrategy: NETWORK_SIMPLEX
---
flowchart TB
    accTitle: Agent team org chart
    accDescr: Org chart showing a command center routing work to specialist agents and escalation owners.
    subgraph canvas["Agent team org chart"]
        subgraph body[" "]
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
            gaps["`**Setup gaps stay visible**
            specialists without Slack bots · approval gates · backend name mismatches`"]:::dashed
        end
        legend["`*■ Front door* · □ Pod / owner · ▤ Specialist · ┄ Needs setup / gap`"]:::legend
    end
    athena --- growth & content & commerce & systems
    growth --- buyer & maximo
    content --- rory
    commerce --- porter & atlas
    systems --- hermes
    buyer & maximo & rory & porter & atlas & hermes ~~~ gaps
    body ~~~ legend

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef dashed fill:#f5f5f5,stroke:#4f5d75,color:#2d3142,stroke-dasharray:5 4
```
## Sample prompt

```text
Use the mermaid-design skill (org-chart template) to create a top-to-bottom engineering org chart ("Platform engineering group"):
- Root: VP of Platform.
- Three leads below: Cloud Infra Lead, Developer Experience Lead (focal team), and Security & Compliance Lead.
- Two concrete sub-teams or roles under each lead (keep total nodes compact and readable).
Return one complete native Mermaid block with the editorial theme.
```
