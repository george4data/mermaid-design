# Radar chart

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Charts and quantitative views · [Editable template](../skills/mermaid-design/assets/screenshot-templates/radar.mmd)

**Storage backends · Capability radar** — Radar chart comparing MinIO, Amazon S3, Ceph, and Google Cloud Storage across five storage capabilities.

```mermaid
---
config:
  theme: base
  radar:
    width: 420
    height: 420
    marginTop: 40
    marginBottom: 40
    marginLeft: 150
    marginRight: 380
  themeVariables:
    background: "#f5f5f5"
    primaryTextColor: "#2d3142"
    textColor: "#2d3142"
    lineColor: "#4f5d75"
    cScale0: "#bf4520"
    cScale1: "#7c8f6f"
    cScale2: "#5e7a9b"
    cScale3: "#b8915a"
    radar:
      axisColor: "#bfc0c0"
      graticuleColor: "#bfc0c0"
      graticuleOpacity: 0.4
      curveOpacity: 0.18
      curveStrokeWidth: 1.5
---
radar-beta
    accTitle: Storage backends · Capability radar
    accDescr: Radar chart comparing MinIO, Amazon S3, Ceph, and Google Cloud Storage across five storage capabilities.
    axis small["Small-file handling"], large["Large-object reads"], write["Write throughput"]
    axis ops["Operational simplicity"], iceberg["Iceberg integration"]
    curve minio["MinIO · recommended"]{9, 8, 9, 9, 9}
    curve s3["Amazon S3"]{6, 10, 9, 5, 8}
    curve ceph["Ceph"]{7, 7, 7, 4, 6}
    curve gcs["Google Cloud Storage"]{6, 9, 8, 6, 7}
    graticule polygon
    ticks 5
    min 0
    max 10
```
## Sample prompt

```text
Use the mermaid-design skill (radar template) to create a 5-axis capability radar chart ("Vector database comparison"):
- Axes: Latency, Filtering, Recall, Ops simplicity, Cost efficiency (0 to 10 scale, 5 polygon ticks).
- Four curves in order: pgvector · recommended (focal burnt-tangerine), Qdrant (sage), Pinecone (dusty-blue), OpenSearch (mustard).
Return one complete native Mermaid block with the editorial theme.
```
