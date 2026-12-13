# Entity-relationship diagram

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/er.mmd)

**Content platform · data model** — Authors write articles. Articles and tags connect through the ArticleTag join entity.

```mermaid
---
config:
  theme: base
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
    direction LR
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
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142
    class ARTICLE focal
```
## Sample prompt

```text
Use the mermaid-design skill (er template) to create a left-to-right logical ER diagram for a course platform:
- Entities: Instructor, Course (make Course the single focal entity), Enrollment, and Student.
- Include realistic attributes with PK/FK/UK markers and labeled crow's-foot relationships (TEACHES, HAS, ENROLLED_IN).
Return one complete native Mermaid block with the editorial theme.
```
