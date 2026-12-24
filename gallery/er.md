# Entity-relationship diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/er.mmd)

**Content platform · data model** — Authors write articles. Articles and tags connect through the ArticleTag join entity.

```mermaid
---
config:
  theme: base
  fontFamily: "Geist, Inter, 'Helvetica Neue', Arial, sans-serif"
  themeCSS: |
    .cluster rect { fill: #f5f5f5; stroke: #dcdde2; }
    .cluster-label text, .cluster-label tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; letter-spacing: 0.12em; fill: #5a6580; }
    .edgeLabel text { paint-order: stroke; stroke: #f5f5f5; stroke-width: 6px; stroke-linejoin: round; }
    .edgeLabel tspan, .edgeLabel span { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 10px; }
    .node .name tspan { font-weight: 600; font-size: 14px; }
    .node tspan { font-size: 12px; }
    .node .attribute-type tspan, .node .attribute-keys tspan, .node .attribute-comment tspan { font-family: "Geist Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 11px; }
  look: classic
  htmlLabels: false
  er:
    diagramPadding: 16
  layout: grid
  grid:
    curve: rounded
    edgeCornerRadius: 8
    lineHops: arc
    columnGap: 110
    rowGap: 60
    containerPadding: 28
    placements:
      canvas: {row: 0, column: 0}
      AUTHOR: {row: 0, column: 0}
      ARTICLE: {row: 0, column: 1}
      TAG: {row: 1, column: 2}
      ARTICLE_TAG: {row: 0, column: 2}
  themeVariables:
    background: "#f5f5f5"
    mainBkg: "#ffffff"
    primaryColor: "#ffffff"
    primaryTextColor: "#2d3142"
    primaryBorderColor: "#2d3142"
    nodeBorder: "#2d3142"
    nodeTextColor: "#2d3142"
    lineColor: "#4f5d75"
    textColor: "#2d3142"
    tertiaryColor: "#f0f0f1"
    edgeLabelBackground: "#f5f5f5"
    attributeBackgroundColorOdd: "#ffffff"
    attributeBackgroundColorEven: "#f5f5f5"
---
erDiagram
    accTitle: Content platform · data model
    accDescr: Authors write articles. Articles and tags connect through the ArticleTag join entity.
    subgraph canvas["Content platform · data model"]
        AUTHOR ||--o{ ARTICLE : WRITES
        ARTICLE ||--o{ ARTICLE_TAG : TAGGED
        TAG ||--o{ ARTICLE_TAG : "has association"
        AUTHOR["Author"] {
            uuid id PK
            text handle
            text name
            text bio
            text site_url
        }
        ARTICLE["Article"] {
            uuid id PK
            text title
            text slug UK
            text body_mdx
            timestamp published_at
            uuid author_id FK
            enum status
            text og_image "url"
        }
        TAG["Tag"] {
            uuid id PK
            text slug UK
            text name
            text description
        }
        ARTICLE_TAG["ArticleTag"] {
            uuid article_id FK
            uuid tag_id FK
        }
    end
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142
    class ARTICLE focal
    style canvas fill:#f5f5f5,stroke:#dcdde2
```
## Sample prompt

```text
Use the mermaid-design skill (er template) to create a left-to-right logical ER diagram for a course platform:
- Entities: Instructor, Course (make Course the single focal entity), Enrollment, and Student.
- Include realistic attributes with PK/FK/UK markers and labeled crow's-foot relationships (TEACHES, HAS, ENROLLED_IN).
Return one complete native Mermaid block with the editorial theme.
```
