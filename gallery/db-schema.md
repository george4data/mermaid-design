# Database schema

[Template catalog](../skills/mermaid-design/references/screenshot-templates.md) · Models and hierarchies · [Editable template](../skills/mermaid-design/assets/screenshot-templates/db-schema.mmd)

**Commerce schema · public + billing** — Physical database schema diagram showing five commerce tables with column-level foreign keys, SQL types, and constraint chips, including a cascading delete from orders into order_items and a billing schema group.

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
    accTitle: Commerce schema · public + billing
    accDescr: Physical database schema diagram showing five commerce tables with column-level foreign keys, SQL types, and constraint chips, including a cascading delete from orders into order_items and a billing schema group.
    direction LR
    CUSTOMERS ||--o{ ORDERS : "ON DELETE RESTRICT"
    ORDERS ||--o{ ORDER_ITEMS : "ON DELETE CASCADE"
    PRODUCTS ||--o{ ORDER_ITEMS : "ON DELETE RESTRICT"
    ORDERS ||--o{ INVOICES : "ON DELETE RESTRICT"
    CUSTOMERS["public.customers"] {
        uuid id PK
        text email UK "NN"
        timestamptz created_at "NN"
    }
    ORDERS["public.orders"] {
        uuid id PK
        uuid customer_id FK "NN · idx_orders_customer_id"
        text status "NN · idx_orders_status"
        numeric total "numeric(12,2) · NN"
        timestamptz placed_at "NN"
    }
    ORDER_ITEMS["public.order_items"] {
        uuid id PK
        uuid order_id FK "NN"
        uuid product_id FK "NN"
        integer qty "NN"
        numeric unit_price "numeric(12,2) · NN"
    }
    PRODUCTS["public.products"] {
        uuid id PK
        text sku UK "NN · uq_products_sku"
        text name "NN"
        numeric price "numeric(12,2) · NN · three more columns omitted upstream"
    }
    INVOICES["billing.invoices"] {
        uuid id PK
        uuid order_id FK "NN"
        timestamptz issued_at "NN"
    }
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142
    class ORDER_ITEMS focal
```

Table prefixes carry the public and billing schema names. Native relationship labels retain the delete policies.

## Sample prompt

```text
Use the mermaid-design skill (db-schema template) to create a left-to-right physical PostgreSQL database schema across two schemas (core + payments):
- Tables: core.accounts, core.subscriptions, core.plans, payments.charges (make payments.charges the single focal table), and payments.refunds.
- Include SQL column types, PK/FK/UK keys, NN/index annotations, and ON DELETE RESTRICT / ON DELETE CASCADE relationship labels.
Return one complete native Mermaid block with the editorial theme.
```
