# Models and hierarchies

[All screenshot templates](README.md#screenshot-templates)

## db-schema

**Commerce schema · public + billing**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/db-schema.mmd)

```mermaid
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

## er

**Content platform · data model**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/er.mmd)

```mermaid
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

## event-modeling

**Illustrative event modeling**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/event-modeling.mmd)

```mermaid
---
title: "Illustrative event modeling"
---
block
    %% Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.
    %% Space tracks leave room for the connectors.
    columns 4
    space r1c2["01 SUBMIT"] r1c3["02 PUBLISH"] r1c4["03 CLOSE"]
    r2c1["COMMAND"] r2c2["CMD-01 · Submit finding"] r2c3["CMD-02 · Publish review"] r2c4["CMD-03 · Close case"]
    space:4
    r3c1["EVENT"] r3c2["EVT-01 · FindingSubmitted"] r3c3["EVT-02 · ReviewPublished"] r3c4["EVT-03 · CaseClosed"]
    space:4
    r4c1["READ MODEL"] r4c2["VIEW-01 · Open findings"] r4c3["VIEW-02 · Published reviews"] r4c4["VIEW-03 · Closed cases"]
    r2c2 --> r3c2
    r3c2 --> r4c2
    r2c3 --> r3c3
    r3c3 --> r4c3
    r2c4 --> r3c4
    r3c4 --> r4c4

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c4,r2c1,r3c1,r4c1 head
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r1c3,r3c3 focal
    classDef blue fill:#e1eaf4,stroke:#5e7a9b,color:#2d3142
    class r2c2,r2c3,r2c4 blue
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r3c2,r3c4 plain
    classDef green fill:#e6ece2,stroke:#7c8f6f,color:#2d3142
    class r4c2,r4c3,r4c4 green
```

Three time-ordered stages. Each has a command, a resulting past-tense event, and a read model projected from that event.

The three stages run left to right. Each command produces its named event, which projects the read model below.

## layers

**AI app stack · Where the work actually happens**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/layers.mmd)

```mermaid
---
title: "AI app stack · Where the work actually happens"
---
block
    %% Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.
    columns 4
    r1c1["ABSTRACTION"]:4
    r2c1["L5 · UI surface"]:3 r2c2["chat, editor, canvas"]
    r3c1["L4 · Agent harness"]:3 r3c2["tools, memory, loop"]
    r4c1["L3 · Prompt layer"]:3 r4c2["system, few-shot, caching"]
    r5c1["L2 · SDK / client"]:3 r5c2["auth, retries, streaming"]
    r6c1["L1 · Model weights"]:3 r6c2["opus, sonnet, haiku"]
    r7c1["SILICON"]:4

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r7c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c1,r2c2 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r3c1,r3c2 focal
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r4c1,r4c2 subtle
    classDef store fill:#e9ebf1,stroke:#4f5d75,color:#2d3142
    class r5c1,r5c2 store
    classDef zone fill:#f5f5f5,stroke:#bfc0c0,color:#2d3142
    class r6c1,r6c2 zone
```

Layer stack showing model weights, SDK, prompts, agent harness, and UI surface, with the agent harness highlighted as the focal layer.

Abstraction runs from the UI at the top to model weights at the bottom.

## nested

**The Project Guidance Hierarchy**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/nested.mmd)

```mermaid
flowchart TB
    accTitle: The Project Guidance Hierarchy
    accDescr: Nested diagram showing how project guidance inherits broader scopes from the global, vault, business, and marketing levels.
    subgraph global_scope["~/.claude/ (global)"]
        subgraph vault["~/vault/ (notes)"]
            subgraph business["/business"]
                subgraph marketing["/marketing"]
                    subgraph project["/project"]
                        guidance["`**PROJECT GUIDANCE**
    inherits every level above
    no imports, no configuration
    structure IS the index`"]:::focal
                    end
                end
            end
        end
    end
    style global_scope fill:#f5f5f5,stroke:#9c9fab
    style vault fill:#f1f2f4,stroke:#9c9fab
    style business fill:#e9ebf1,stroke:#9c9fab
    style marketing fill:#e1e4ed,stroke:#9c9fab
    style project fill:#faeae3,stroke:#bf4520

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

## org-chart

**Agent team org chart**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/org-chart.mmd)

```mermaid
flowchart TB
    accTitle: Agent team org chart
    accDescr: Org chart showing a command center routing work to specialist agents and escalation owners.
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
    athena --- growth & content & commerce & systems
    growth --- buyer & maximo
    content --- rory
    commerce --- porter & atlas
    systems --- hermes
    gaps["`**Setup gaps stay visible**
    specialists without Slack bots · approval gates · backend name mismatches`"]:::external

    %% Place the setup note below the specialists.
    buyer & maximo & rory & porter & atlas & hermes ~~~ gaps

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef external fill:#f5f5f5,stroke:#7a8399,color:#2d3142,stroke-dasharray:4 3
```

## packet-structure

**Illustrative frame**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/packet-structure.mmd)

```mermaid
packet
    accTitle: Illustrative frame
    accDescr: Five fields occupy two 32-bit rows.
    0-3: "Version"
    4-7: "Flags"
    8-23: "Length"
    24-31: "Kind"
    32-63: "Sequence"
```

Five fields span two 32-bit rows and retain their original bit ranges.

## requirement-traceability

**Illustrative requirement traceability**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/requirement-traceability.mmd)

```mermaid
---
title: "Illustrative requirement traceability"
---
block
    %% Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.
    %% Space tracks leave room for the connectors.
    columns 23
    r1c1["SOURCE"]:5 space r1c2["REQUIREMENT"]:5 space r1c3["SATISFIED BY"]:5 space r1c4["VERIFIED BY"]:5
    r2c1["SRC-01 · Review brief §1"]:5 space r2c2["REQ-01 · Retain decision source"]:5 space r2c3["DES-01 · Decision record"]:5 space r2c4["TST-01 · Source link check"]:5
    r3c1["SRC-02 · Review brief §2"]:5 space r3c2["REQ-02 · Show missing evidence"]:5 space r3c3["DES-02 · Coverage report"]:5 space r3c4["TST-02 · Gap display check"]:5
    r4c1["SRC-03 · Review brief §3"]:5 space r4c2["REQ-03 · Export trace IDs"]:5 space r4c3["DES-03 · Trace export"]:5 space r4c4["OPEN GAP · No verification linked"]:5
    r2c1 --> r2c2
    r2c2 --> r2c3
    r2c3 --> r2c4
    r3c1 --> r3c2
    r3c2 --> r3c3
    r3c3 --> r3c4
    r4c1 --> r4c2
    r4c2 --> r4c3

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r1c2,r1c3,r1c4 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c1,r2c2,r2c3,r3c1,r3c2,r3c3,r4c1,r4c2,r4c3 plain
    classDef green fill:#e6ece2,stroke:#7c8f6f,color:#2d3142
    class r2c4,r3c4 green
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c4 focal
```

Three illustrative requirements trace from source notes to design elements and verification checks. The last requirement has no linked verification and is visibly marked as open.

The open verification gap is a labeled empty outcome. The third design has no test connector.

## sbgn

**Beta-carotene splits in two**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/sbgn.mmd)

```mermaid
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

## tree

**Claude Code skill taxonomy**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/tree.mmd)

```mermaid
flowchart TB
    accTitle: Claude Code skill taxonomy
    accDescr: Tree diagram showing a Skills root branching into Design, Engineering, and Research categories and their leaf skills.
    root_node["Skills"]:::focal
    design["`**Design**
    ui · visual · ux`"]
    engineering["`**Engineering**
    ship · review · test`"]
    research["`**Research**
    investigate · analyze`"]
    polish["`**polish**
    align · space · rhythm`"]:::subtle
    critique["`**critique**
    hierarchy · density`"]:::subtle
    review["`**review**
    pre-land diff · sql`"]:::subtle
    ship["`**ship**
    merge · deploy · verify`"]:::subtle
    investigate["`**investigate**
    root cause · evidence`"]:::subtle
    root_node --- design & engineering & research
    design --- polish & critique
    engineering --- review & ship
    research --- investigate

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
```

## uml-class

**Payments domain · UML class diagram**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/uml-class.mmd)

```mermaid
classDiagram
    accTitle: Payments domain · UML class diagram
    accDescr: Class diagram showing Card and BankTransfer realizing a PaymentMethod interface, PaymentService depending on PaymentMethod, and Order composed of OrderLine while associated with Customer.
    class PaymentMethod {
        <<interface>>
        +authorize(amount: Money) AuthResult
        +capture(ref: String) void
    }
    class Card {
        -number: String
        -expiry: Date
        -cvv: String
    }
    class BankTransfer {
        -iban: String
        -accountHolder: String
    }
    class PaymentService {
        +charge(order: Order) Receipt
    }
    class Order {
        -id: String
        -placedAt: Date
        -total: Money
    }
    class OrderLine {
        -sku: String
        -qty: Int
        -price: Money
    }
    class Customer {
        -id: String
        -name: String
        -email: String
    }
    PaymentMethod <|.. Card
    PaymentMethod <|.. BankTransfer
    PaymentService ..> PaymentMethod : USES
    Order "1" *-- "1..*" OrderLine
    Order "0..*" -- "1" Customer
```

## venn

**Good design · Desirable × Feasible × Viable**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/venn.mmd)

```mermaid
---
title: "Good design · Desirable × Feasible × Viable"
---
venn-beta
    %% Venn diagram showing desirable, feasible, and viable product qualities intersecting at shippable.
    set Feasible
    set Viable
    set Desirable
    union Desirable,Feasible:4
    union Desirable,Viable:4
    union Feasible,Viable:4
    union Desirable,Feasible,Viable["Shippable"]:2.05
    style Desirable fill:#2d3142, fill-opacity:0.04, stroke:#2d3142, stroke-width:1, color:#2d3142
    style Feasible fill:#4f5d75, fill-opacity:0.05, stroke:#4f5d75, stroke-width:1, color:#2d3142
    style Viable fill:#5a6580, fill-opacity:0.05, stroke:#5a6580, stroke-width:1, color:#2d3142
    style Desirable,Feasible,Viable fill:#2d3142, color:#ffffff
```

Venn diagram showing desirable, feasible, and viable product qualities intersecting at shippable.

Desirable means people want it, feasible means we can build it, and viable means the business sustains it. Their overlap is the Shippable sweet spot.

## wardley

**AI assistant product · Wardley map**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/wardley.mmd)

```mermaid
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
