# Swimlane diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Workflows and delivery · [Editable template](../skills/mermaid-design/assets/screenshot-templates/swimlane.mmd)

**Publishing an article** — Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.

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
    lineHops: false
    columnGap: 48
    rowGap: 22
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      author: {row: 0, column: 0}
      draft: {row: 0, column: 1}
      pr: {row: 0, column: 2}
      a1: {row: 1, column: 0}
      a2: {row: 1, column: 5}
      reviewer: {row: 2, column: 0}
      review: {row: 2, column: 2}
      b1: {row: 3, column: 0}
      b2: {row: 3, column: 5}
      editor: {row: 4, column: 0}
      polish: {row: 4, column: 2}
      merge: {row: 4, column: 3}
      c1: {row: 5, column: 0}
      c2: {row: 5, column: 5}
      cicd: {row: 6, column: 0}
      build: {row: 6, column: 3}
      deploy: {row: 6, column: 4}
---
flowchart LR
    accTitle: Publishing an article
    accDescr: Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.
    subgraph canvas["Publishing an article"]
        subgraph body[" "]
            author["AUTHOR"]:::heading
            author@{ shape: text }
            draft["`**Draft MDX**
            src/content/…`"]
            pr["`**Open PR**
            gh pr create`"]
            a1[" "]:::ghost
            a1@{ shape: f-circ }
            a2[" "]:::ghost
            a2@{ shape: f-circ }
            reviewer["REVIEWER"]:::heading
            reviewer@{ shape: text }
            review["`**Review content**
            fact-check · voice`"]
            b1[" "]:::ghost
            b1@{ shape: f-circ }
            b2[" "]:::ghost
            b2@{ shape: f-circ }
            editor["EDITOR"]:::heading
            editor@{ shape: text }
            polish["`**Polish copy**
            style · line edits`"]
            merge["`**Approve merge**
            squash · main`"]
            c1[" "]:::ghost
            c1@{ shape: f-circ }
            c2[" "]:::ghost
            c2@{ shape: f-circ }
            cicd["CI / CD"]:::heading
            cicd@{ shape: text }
            build["`**Build**
            astro build`"]
            deploy["`**Deploy**
            cloudflare pages`"]:::focal
        end
        legend["`□ Step · *■ Focal outcome* · → Within-lane step · ⇢ Revision loop · *→ Critical handoff*`"]:::legend
    end
    draft --> pr
    pr -->|HANDOFF| review
    review -.->|REVISE| polish
    polish --> merge
    merge -->|DEPLOY TRIGGER| build
    build --> deploy
    a1 --- a2
    b1 --- b2
    c1 --- c2
    linkStyle 4 color:#bf4520,stroke:#bf4520,stroke-width:1.5px
    linkStyle 6,7,8 stroke:#dcdde2

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef ghost fill:none,stroke:none,color:transparent
    classDef heading fill:none,stroke:none,color:#4f5d75
    classDef legend fill:none,stroke:none,color:#4f5d75
```

The four role lanes are separated by rules. Handoffs run straight down from one lane to the next.

## Sample prompt

```text
Use the mermaid-design skill (swimlane template) to create a 4-lane horizontal swimlane diagram ("Shipping a database migration"):
- Lanes: Developer, DBA Reviewer, CI Pipeline, Production.
- Trace 6 stages left-to-right from writing the migration script through schema review (focal gate), dry-run check, backup snapshot, zero-downtime apply, and metric verification, with clean right-angle handoffs between lanes.
Return one complete native Mermaid block with the editorial theme.
```
