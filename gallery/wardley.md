# Wardley map

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/wardley.mmd)

**AI assistant product · Wardley map** — Wardley map plotting an AI assistant product's value chain from the user-facing need down to raw infrastructure against genesis-to-commodity evolution, with agent orchestration commoditising toward the product band.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  wardley:
    axisFontSize: 11
    labelFontSize: 12
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    lineColor: "#4f5d75"
    gridColor: "#d8dadf"
    wardley:
      backgroundColor: "#f5f5f5"
      axisColor: "#4f5d75"
      axisTextColor: "#4f5d75"
      gridColor: "#d8dadf"
      componentFill: "#ffffff"
      componentStroke: "#2d3142"
      componentLabelColor: "#2d3142"
      linkStroke: "#4f5d75"
      evolutionStroke: "#bf4520"
      annotationStroke: "#bf4520"
---
wardley-beta
    accTitle: AI assistant product · Wardley map
    accDescr: Wardley map plotting an AI assistant product's value chain from the user-facing need down to raw infrastructure against genesis-to-commodity evolution, with agent orchestration commoditising toward the product band.
    title AI assistant product · Wardley map
    size [1000, 440]
    anchor Answer in the flow of work [0.886, 0.375]
    component Chat UI [0.771, 0.625]
    component Agent orchestration [0.657, 0.375]
    component Eval harness [0.543, 0.125]
    component Vector store [0.429, 0.625]
    component LLM API [0.314, 0.700]
    component GPU compute [0.200, 0.875]
    component Object storage [0.086, 0.875]
    Answer in the flow of work -> Chat UI
    Chat UI -> Agent orchestration
    Agent orchestration -> Eval harness
    Agent orchestration -> Vector store
    Agent orchestration -> LLM API
    Vector store -> Object storage
    LLM API -> GPU compute
    Eval harness -> LLM API
    evolve Agent orchestration 0.510
```

Coordinates are normalized from upstream SVG positions. The movement arrow points toward the product band.

Mermaid 12.4.1 clears the `wardley-beta` SVG before drawing, which also removes Mermaid's stylesheet, so labels inherit the host page font. A bare browser or the Mermaid CLI shows a serif face. For a separate SVG, add `font-family="Arial, sans-serif"` to the root `<svg>` element.

## Sample prompt

```text
Use the mermaid-design skill (wardley template) to create a Wardley map ("Developer documentation copilot"):
- Anchor: "Find accurate answer" near top-center.
- Value chain components from high visibility to commodity: Search UI -> Retrieval Pipeline (add an evolve arrow moving it right toward Product) -> Reranker Model -> Vector Index -> Embeddings API -> Cloud Compute.
Return one complete native Mermaid block with the editorial theme (with burnt-tangerine evolution arrow).
```
