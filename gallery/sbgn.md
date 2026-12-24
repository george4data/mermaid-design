# SBGN process diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/sbgn.mmd)

**Beta-carotene splits in two** — Seven carotenoid species in cytosol cleaved by six processes; beta-carotene yields B-10-apo and B-ionone, with cryptoxanthin and zeaxanthin feeding the same products.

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
    minNodeWidth: 20
    wrappingWidth: 1200
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 64
    rowGap: 36
    containerPadding: 0
    titleGap: 8
    placements:
      body: {row: 0, column: 0}
      legend: {row: 1, column: 0}
      bcar: {row: 0, column: 0}
      v1: {row: 0, column: 1}
      b10: {row: 0, column: 2}
      v2: {row: 0, column: 3}
      bio: {row: 0, column: 4}
      bcry: {row: 1, column: 0}
      v3: {row: 1, column: 1}
      v4: {row: 2, column: 1}
      ohb10: {row: 3, column: 2}
      v5: {row: 3, column: 3}
      ohbio: {row: 3, column: 4}
      zea: {row: 4, column: 0}
      v6: {row: 4, column: 1}
---
flowchart LR
    accTitle: Beta-carotene splits in two
    accDescr: Seven carotenoid species in cytosol cleaved by six processes; beta-carotene yields B-10-apo and B-ionone, with cryptoxanthin and zeaxanthin feeding the same products.
    subgraph canvas["CYTOSOL · BETA-CAROTENE SPLITS IN TWO"]
        subgraph body[" "]
            bcar("`**B-carotene**
            bcar`"):::focal
            v1("v1")
            b10("`**B-10-apo**
            b10`")
            v2("v2")
            bio("`**B-ionone**
            bio`")
            bcry("`**B-crypto**
            bcry`"):::subtle
            v3("v3")
            v4("v4")
            ohb10("`**OH-B-10**
            ohb10`")
            v5("v5")
            ohbio("`**OH-B-ionone**
            ohbio`")
            zea("`**Zeaxanthin**
            zea`"):::subtle
            v6("v6")
        end
        legend["`▢ Macromolecule · □ Process · → Consumption / production · *■ Focal substrate*`"]:::legend
    end
    bcar --> v1 --> b10 --> v2 --> bio
    v1 --> bio
    bcry --> v3 --> b10
    v3 --> ohbio
    bcry --> v4 --> bio
    v4 --> ohb10 --> v5 --> ohbio
    zea --> v6 --> ohb10
    v6 --> ohbio

    style canvas fill:#f5f5f5,stroke:#dcdde2
    style body fill:none,stroke:none
    classDef default fill:#ffffff,stroke:#2d3142,color:#2d3142
    classDef subtle fill:#ececec,stroke:#7a8399,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:1.5px
    classDef legend fill:none,stroke:none,color:#4f5d75
```

Flowchart shapes represent the compartment, species and processes; arrows preserve consumption and production.

## Sample prompt

```text
Use the mermaid-design skill (sbgn template) to create a biological process diagram (SBGN style) inside a named cellular compartment ("Mitochondrial matrix"):
- Show Pyruvate and CoA consumed by the Pyruvate Dehydrogenase Complex (focal enzyme/process node) to produce Acetyl-CoA, NADH, and CO2.
- Use distinct shapes for species, enzyme catalyst, and process node with clear consumption/production arrows.
Return one complete native Mermaid block with the editorial theme.
```
