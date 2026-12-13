# SBGN process diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/sbgn.mmd)

**Beta-carotene splits in two** — Seven carotenoid species in cytosol cleaved by six processes; beta-carotene yields B-10-apo and B-ionone, with cryptoxanthin and zeaxanthin feeding the same products.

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
    accTitle: Beta-carotene splits in two
    accDescr: Seven carotenoid species in cytosol cleaved by six processes; beta-carotene yields B-10-apo and B-ionone, with cryptoxanthin and zeaxanthin feeding the same products.
    subgraph cytosol["CYTOSOL"]
        bcar("`**B-carotene**
    bcar`"):::focal
        bcry("`**B-crypto**
    bcry`"):::subtle
        zea("`**Zeaxanthin**
    zea`"):::subtle
        b10("`**B-10-apo**
    b10`"):::subtle
        ohb10("`**OH-B-10**
    ohb10`"):::subtle
        bio("`**B-ionone**
    bio`"):::subtle
        ohbio("`**OH-B-ionone**
    ohbio`"):::subtle
        bcar --> v1["v1"] --> b10
        v1 --> bio
        b10 --> v2["v2"] --> bio
        bcry --> v3["v3"] --> b10
        v3 --> ohbio
        bcry --> v4["v4"] --> ohb10
        v4 --> bio
        ohb10 --> v5["v5"] --> ohbio
        zea --> v6["v6"] --> ohb10
        v6 --> ohbio
    end

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
```

Flowchart shapes represent the compartment, species and processes; arrows preserve consumption and production.

## Sample prompt

```text
Use the mermaid-design skill (sbgn template) to create a biological process diagram (SBGN style) inside a named cellular compartment ("Mitochondrial matrix"):
- Show Pyruvate and CoA consumed by the Pyruvate Dehydrogenase Complex (focal enzyme/process node) to produce Acetyl-CoA, NADH, and CO2.
- Use distinct shapes for species, enzyme catalyst, and process node with clear consumption/production arrows.
Return one complete native Mermaid block with the editorial theme.
```
