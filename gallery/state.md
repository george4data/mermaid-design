# State machine

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/state.mmd)

**Article lifecycle** — State machine showing an article moving from Draft through In Review and Published to Archived, including rejection and revision.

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
    minNodeWidth: 130
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 84
    rowGap: 52
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      start: {row: 0, column: 0}
      draft: {row: 0, column: 1}
      review: {row: 0, column: 2}
      published: {row: 0, column: 3}
      archived: {row: 1, column: 3}
      stop: {row: 2, column: 3}
---
flowchart LR
    accTitle: Article lifecycle
    accDescr: State machine showing an article moving from Draft through In Review and Published to Archived, including rejection and revision.
    subgraph canvas["Article lifecycle"]
        subgraph body[" "]
            start[" "]:::marker
            start@{ shape: f-circ }
            draft("`**Draft**
            unpublished`")
            review("`**In Review**
            awaiting approval`")
            published("`**Published**
            live on site`"):::focal
            archived("`**Archived**
            noindex · hidden
            redirect retained`"):::subtle
            stop[" "]
            stop@{ shape: fr-circ }
        end
        legend["`□ State · *■ Focal state* · *→ Approval* · ⇢ Reject · revise`"]:::legend
    end
    start -->|CREATE| draft
    draft -->|SUBMIT| review
    review -.-> draft
    review -->|APPROVE| published
    published -->|EXPIRE| archived
    archived -->|PURGE| stop
    linkStyle 3 color:#bf4520,stroke:#bf4520,stroke-width:1.5px

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
    classDef marker fill:#2d3142,stroke:#2d3142
```
## Sample prompt

```text
Use the mermaid-design skill (state template) to create a left-to-right state machine for a subscription invoice lifecycle:
- States: Draft (editable), Open (awaiting payment), Paid (settled · receipt sent — make this the focal state), Past Due (dunning active), Void (canceled).
- Include transitions: FINALIZE, PAY, FAIL_PAYMENT, RETRY_SUCCESS, CANCEL, and terminal transitions from Paid and Void.
Return one complete native Mermaid block with the editorial theme.
```
