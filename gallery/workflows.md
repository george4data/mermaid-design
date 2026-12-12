# Workflows and delivery

[All screenshot templates](README.md#screenshot-templates)

## data-flow

**Role-scoped analytics data flow**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/data-flow.mmd)

```mermaid
---
title: "Role-scoped analytics data flow"
---
block
    %% A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.
    %% Space tracks leave room for the connectors.
    columns 35
    space:5 space r1c2["01 · INGEST"]:5 space r1c3["02 · STORE"]:5 space r1c4["03 · TRANSFORM"]:5 space r1c5["04 · ANALYZE"]:5 space r1c6["05 · PUBLISH"]:5
    r2c1["DATA ENGINEER"]:5 space r2c2["Capture Events
    shop events → batch
    NiFi ingest · LS → DB"]:5 space r2c3["Land Records
    events · orders
    Object storage · DB → DB"]:5 space space:5 space space:5 space space:5
    space:35
    r3c1["DATA SCIENTIST"]:5 space space:5 space space:5 space r3c4["Clean & Model
    raw → trusted table
    Trino · notebooks · DB → TB"]:5 space r3c5["Curate Metrics
    conversion · revenue
    Trino SQL · TB → TB"]:5 space space:5
    space:35
    r4c1["ANALYTICS ANALYST"]:5 space space:5 space space:5 space space:5 space space:5 space r4c6["Publish Dashboard
    metrics → decisions
    BI workspace · TB → FL"]:5
    r2c2 --> r2c3
    r2c3 -- "RAW TABLE" --> r3c4
    r3c4 --> r3c5
    r3c5 --> r4c6

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c5,r1c6,r2c1,r3c1,r4c1 head
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r1c4,r3c4 focal
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r3c5,r4c6 plain
```

A Data Engineer ingests and stores commerce data, a Data Scientist transforms and analyzes it, and an Analyst publishes a dashboard.

Columns track the five stages. The rows show role ownership and each card retains its input and output type.

## fishbone

**Checkout p99 latency · Root-cause fishbone**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/fishbone.mmd)

```mermaid
---
title: "Checkout p99 latency · Root-cause fishbone"
---
ishikawa-beta
    %% Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.
    Checkout p99 latency · 4x for 90 minutes
        DEPLOY
            canary skipped
            config drift
        DATA
            index missing on orders.created_at · confirmed root cause
            table 3x forecast
        RUNTIME
            connection pool cap 20
            GC pauses
        OBSERVABILITY
            no p99 alert
            dashboard sampled at 5m
        PEOPLE
            on-call handover mid-incident
```

Fishbone diagram tracing a checkout latency incident to five candidate cause categories, with a missing database index under Data confirmed as the root cause.

The confirmed cause is labeled in the Data branch.

## flowchart

**Should you write this as a skill?**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/flowchart.mmd)

```mermaid
flowchart TB
    accTitle: Should you write this as a skill?
    accDescr: Flowchart showing when a new workflow should stay manual, become a project note, or be written as a reusable skill.
    start(["New workflow"])
    manual["Do it manually once"]
    repeat{"Will you repeat it >3 times?"}
    reuse{"Reusable across projects?"}
    one_off(["One-off · keep manual"]):::subtle
    note(["Project note · project-scoped"]):::subtle
    skill(["Write a skill · reusable + assets"]):::focal
    start --> manual --> repeat
    repeat --->|NO| one_off
    repeat -->|YES| reuse
    reuse --->|NO| note
    reuse -->|YES| skill
    linkStyle 5 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

## gantt

**Q2 product launch · 12-week plan**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/gantt.mmd)

```mermaid
gantt
    accTitle: Q2 product launch · 12-week plan
    accDescr: Gantt chart showing a twelve-week product launch from market research and interviews through design review, development, beta testing, and launch.
    title Q2 product launch · 12-week plan
    dateFormat YYYY-MM-DD
    axisFormat %b
    tickInterval 1month
    todayMarker off
    section DISCOVERY
    Market research : research, 2026-04-01, 14d
    User interviews : interview, 2026-04-08, 14d
    section DESIGN
    Wireframes : wireframe, 2026-04-22, 14d
    Prototype : prototype, 2026-04-29, 21d
    Design review · GATE : crit, gate, 2026-05-20, 7d
    section LAUNCH
    Development : develop, 2026-05-13, 28d
    Beta testing : beta, 2026-06-03, 14d
```

The source gives relative Q2 weeks. The template uses an illustrative 2026 calendar to place the same task starts and durations.

## git-graph

**1.2.0 release train**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/git-graph.mmd)

```mermaid
gitGraph
    accTitle: 1.2.0 release train
    accDescr: Main on top. A billing feature merges, main moves one column, release/1.2 is cut from that later commit, a timeout hotfix lands on that branch, v1.2.0 is tagged, and that commit is merged back to main.
    commit id: "c0"
    branch "feat/billing" order: 2
    checkout "feat/billing"
    commit id: "c1"
    commit id: "c2"
    checkout main
    merge "feat/billing" id: "merge"
    commit id: "c3"
    branch "release/1.2" order: 1
    checkout "release/1.2"
    commit id: "cut"
    commit id: "hotfix" type: HIGHLIGHT
    commit id: "r1" type: HIGHLIGHT tag: "v1.2.0"
    checkout main
    merge "release/1.2" id: "m2"
```

## journey

**Trial to paid: the first week**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/journey.mmd)

```mermaid
---
title: "Trial to paid: the first week"
---
block
    %% Five stages share the same columns across the sentiment curve, actions and touchpoints.
    columns 35
    space:4 stageNumber1["STAGE 1"]:6 stageNumber2["STAGE 2"]:6 stageNumber3["STAGE 3"]:6 stageNumber4["STAGE 4"]:6 stageNumber5["STAGE 5"]:6 space
    space:4 stage1["Sign up"]:6 stage2["First run"]:6 stage3["Invite team"]:6 stage4["Hit the limit"]:6 stage5["Upgrade"]:6 space

    high["HIGH"]:3 high_left[" "] signup((" ")):6 space:6 invite((" ")):6 space:12 high_right[" "]
    space:35
    neutral["NEUTRAL"]:3 neutral_left[" "] space:6 first_run((" ")):6 space:12 upgrade((" ")):6 neutral_right[" "]
    space:35
    low["LOW"]:3 low_left[" "] space:18 limit((" ")):6 space:6 low_right[" "]

    space:3 action_left[" "] space:30 action_right[" "]
    actions["ACTIONS"]:3 space create["Create workspace"]:6 import_data["Import first dataset"]:6 add_team["Add 3 teammates"]:6 blocked["Export blocked mid-report"]:6 plan["Pick annual plan"]:6 space
    space:22 warning["NO WARNING AT 80%"]:6 space:7
    space:22 pricing["PRICING PAGE IS 3 CLICKS AWAY"]:6 space:7

    space:3 touch_left[" "] space:30 touch_right[" "]
    touchpoints["TOUCHPOINTS"]:3 space form["signup form"]:6 wizard["onboarding wizard"]:6 email["email invite"]:6 modal["in-app modal"]:6 billing["billing page"]:6 space

    space:3 legend_left[" "] space:30 legend_right[" "]
    legend["LEGEND"]:3 space curve_key["—●— Sentiment curve"]:6 trough_key["—●— Trough stage"]:6 pain_key["▱ Pain marker"]:6 space:13

    high_left -.- high_right
    neutral_left -.- neutral_right
    low_left -.- low_right
    action_left --- action_right
    touch_left --- touch_right
    legend_left --- legend_right
    signup === first_run
    first_run === invite
    invite === limit
    limit === upgrade

    classDef stage fill:none,stroke:none,color:#2d3142,font-weight:bold
    class stage1,stage2,stage3,stage4,stage5 stage
    classDef heading fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:12px
    class stageNumber1,stageNumber2,stageNumber3,stageNumber4,stageNumber5,high,neutral,low,actions,touchpoints,legend heading
    classDef textOnly fill:none,stroke:none,color:#2d3142
    class create,import_data,add_team,blocked,plan textOnly
    classDef touchpoint fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:13px
    class form,wizard,email,modal,billing touchpoint
    classDef anchor fill:none,stroke:none,color:transparent
    class high_left,high_right,neutral_left,neutral_right,low_left,low_right,action_left,action_right,touch_left,touch_right,legend_left,legend_right anchor
    classDef sentiment fill:#4f5d75,stroke:#4f5d75
    class signup,first_run,invite,upgrade sentiment
    classDef trough fill:#bf4520,stroke:#bf4520
    class limit trough
    classDef pain fill:#faeae3,stroke:#bf4520,color:#bf4520,stroke-dasharray:3 3,font-family:monospace,font-size:11px
    class warning,pricing pain
    classDef key fill:none,stroke:none,color:#4f5d75,font-size:12px
    class curve_key,pain_key key
    classDef accentKey fill:none,stroke:none,color:#bf4520,font-size:12px
    class trough_key accentKey
```

User journey map of a new trial user across five stages, showing actions, touchpoints, and a sentiment curve that dips at the usage-limit stage before recovering at upgrade.

Horizontal rules separate the sentiment plot, actions, and touchpoints. Both pain notes sit under Hit the limit.

## kanban

**Platform team board · Kanban**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/kanban.mmd)

```mermaid
---
title: "Platform team board · Kanban"
---
kanban
    %% Kanban board showing a platform team's work-in-progress across backlog, in-progress, review, and done columns, with the in-progress column over its WIP limit and one blocked card awaiting a vendor maintenance window.
    backlog[Backlog · 3]
        rate[API rate limiting]@{ ticket: AVA-201, assigned: priya }
        terraform[Terraform module cleanup]@{ ticket: AVA-205, assigned: leo }
        docs[Onboarding docs refresh]@{ ticket: AVA-209, assigned: maya }
    progress[In progress · 4/3 · over WIP limit]
        postgres[Postgres 16 upgrade · blocked]@{ ticket: AVA-118, assigned: sam, priority: Very High }
        k8s[K8s node pool migration]@{ ticket: AVA-142, assigned: priya }
        token[Auth token rotation]@{ ticket: AVA-150, assigned: leo }
        dashboards[Observability dashboards]@{ ticket: AVA-161, assigned: dara }
    review[Review · 2/3]
        flags[Feature flag cleanup]@{ ticket: AVA-176, assigned: nadia }
        sso[Vendor SSO integration · waiting]@{ ticket: AVA-183, assigned: sam }
    done[Done · 2]
        retention[Log retention policy]@{ ticket: AVA-090, assigned: leo }
        cache[CI cache warmup]@{ ticket: AVA-097, assigned: maya }
```

Kanban board showing a platform team's work-in-progress across backlog, in-progress, review, and done columns, with the in-progress column over its WIP limit and one blocked card awaiting a vendor maintenance window.

## loop

**The self-improving loop**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/loop.mmd)

```mermaid
---
title: "The self-improving loop"
---
block
    %% Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.
    columns 5
    space:2 r1c2["Capture
    signals in / intake"] space:2
    r2c1["Learn
    playbook updated"] space:3 r2c3["Research
    evidence pulled"]
    space:2 r3c2["Shared memory
    one record, every loop"] space:2
    r4c1["Measure
    outcomes logged"] space:3 r4c3["Decide
    human approves"]
    space:2 r5c2["Act
    work ships"] space:2
    r1c2 --> r2c3
    r2c3 --> r4c3
    r4c3 --> r5c2
    r5c2 --> r4c1
    r4c1 --> r2c1
    r2c1 --> r1c2
    r1c2 -.-> r3c2
    r2c3 -.-> r3c2
    r4c3 -.-> r3c2
    r5c2 -.-> r3c2
    r4c1 -.-> r3c2
    r2c1 -.-> r3c2

    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r1c2,r2c1,r2c3,r4c1,r5c2 plain
    classDef memory fill:#2d3142,stroke:#2d3142,color:#ffffff
    class r3c2 memory
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c3 focal
```

Six stations flow clockwise from Capture through Learn and back to Capture. Each station writes shared state into one central memory hub, with Decide highlighted as the human approval gate.

The clockwise cycle and central shared-memory writes are preserved. Dotted edges are the shared-state paths.

## medallion

**Five-tier e-commerce analytics medallion**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/medallion.mmd)

```mermaid
flowchart TB
    accTitle: Five-tier e-commerce analytics medallion
    accDescr: Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.
    %% medallion-tiers
    mask_label(["MASK IDS"])
    clean_label(["CLEAN + JOIN"])
    aggregate_label(["AGGREGATE"])
    lifecycle_label(["LIFECYCLE"])
    %% Identical hidden group titles give all five cards the same minimum width.
    subgraph r2c1["E-commerce analytics storage tier"]
        direction TB
        raw_head["Raw"]
        raw_bucket["raw-commerce"]
        raw_details["Tool
        NiFi ingest
        Format
        JSON · Parquet
        Writer
        Data Engineer"]
        raw_examples["E-COMMERCE EXAMPLE
        clickstream events
        order records"]
        raw_head ~~~ raw_bucket ~~~ raw_details ~~~ raw_examples
    end
    subgraph r2c2["E-commerce analytics storage tier"]
        direction TB
        anon_head["Anonymized"]
        anon_bucket["anon-commerce"]
        anon_details["Tool
        Trino SQL
        Format
        Iceberg · partitioned
        Writer
        Data Engineer"]
        anon_examples["E-COMMERCE EXAMPLE
        session pseudonyms
        masked customer IDs"]
        anon_head ~~~ anon_bucket ~~~ anon_details ~~~ anon_examples
    end
    subgraph r2c3["E-commerce analytics storage tier"]
        direction TB
        stage_head["Staging"]
        stage_bucket["staging-commerce"]
        stage_details["Tool
        Trino · notebooks
        Format
        Iceberg · cleaned
        Writer
        Data Scientist"]
        stage_examples["E-COMMERCE EXAMPLE
        joined order facts
        validated event rows"]
        stage_head ~~~ stage_bucket ~~~ stage_details ~~~ stage_examples
    end
    subgraph r2c4["E-commerce analytics storage tier"]
        direction TB
        agg_head["Aggregated"]
        agg_bucket["analytics-marts"]
        agg_details["Tool
        Trino INSERT
        Format
        Iceberg · metrics
        Writer
        Data Scientist"]
        agg_examples["E-COMMERCE EXAMPLE
        daily conversion rate
        revenue by channel"]
        agg_head ~~~ agg_bucket ~~~ agg_details ~~~ agg_examples
    end
    subgraph r2c5["E-commerce analytics storage tier"]
        direction TB
        archive_head["Archive"]
        archive_bucket["archive-commerce"]
        archive_details["Tool
        Object storage lifecycle
        Format
        Cold tier · immutable
        Writer
        Data Engineer"]
        archive_examples["E-COMMERCE EXAMPLE
        retained clickstream
        closed order snapshots"]
        archive_head ~~~ archive_bucket ~~~ archive_details ~~~ archive_examples
    end

    sql("SQL PATH
    Trino INSERT INTO … SELECT
    filter · join · aggregate — repeatable transforms")
    notebook("NOTEBOOK PATH
    Python notebooks on object storage
    explore · validate · model — interactive analysis")

    %% Each badge bridges one promotion between adjacent tier cards.
    mask_label --- r2c1
    mask_label --> r2c2
    clean_label --- r2c2
    clean_label --> r2c3
    aggregate_label --- r2c3
    aggregate_label --> r2c4
    lifecycle_label -.- r2c4
    lifecycle_label -.-> r2c5

    r2c1 & r2c2 ~~~ sql
    r2c4 & r2c5 ~~~ notebook

    linkStyle 19,20 stroke:#bf4520

    classDef card fill:#ffffff,stroke:#4f5d75,color:transparent
    class r2c1,r2c2,r2c3 card
    classDef focal fill:#faeae3,stroke:#bf4520,color:transparent,stroke-width:2px
    class r2c4 focal
    classDef archive fill:#ececec,stroke:#4f5d75,color:transparent,stroke-dasharray:5 3
    class r2c5 archive
    classDef heading fill:#e9ebef,stroke:none,color:#2d3142,font-size:15px,font-weight:bold
    class raw_head,anon_head,stage_head heading
    classDef archiveHead fill:#bac6d6,stroke:#7a8399,color:#2d3142,font-size:15px,font-weight:bold
    class archive_head archiveHead
    classDef focalHead fill:#efd5ca,stroke:none,color:#2d3142,font-size:15px,font-weight:bold
    class agg_head focalHead
    classDef body fill:none,stroke:none,color:#2d3142,font-size:11px
    class raw_details,anon_details,stage_details,agg_details,archive_details body
    classDef examples fill:none,stroke:none,color:#2d3142,font-size:10px
    class raw_examples,anon_examples,stage_examples,archive_examples examples
    classDef muted fill:none,stroke:none,color:#4f5d75,font-family:monospace,font-size:11px
    class raw_bucket,anon_bucket,stage_bucket,archive_bucket muted
    classDef accent fill:none,stroke:none,color:#bf4520,font-size:11px
    class agg_bucket accent
    classDef focalExamples fill:none,stroke:none,color:#bf4520,font-size:10px
    class agg_examples focalExamples
    classDef method fill:#ffffff,stroke:#bfc0c0,color:#2d3142,font-size:12px
    class sql,notebook method
    classDef handoff fill:#f0f1f3,stroke:#9c9fab,color:#2d3142,font-family:monospace
    class mask_label,clean_label,lifecycle_label handoff
    classDef focalHandoff fill:#faeae3,stroke:#bf4520,color:#bf4520,font-family:monospace
    class aggregate_label focalHandoff
```

Clickstream events and order records move from raw storage through anonymized, staging, and aggregated tiers before lifecycle archiving.

Rounded handoff labels and connectors sit above the header bands. The two write methods sit below the five tiers.

The [standalone SVG export](../skills/mermaid-design/references/screenshot-templates.md#medallion-export) uses the same rounded labels, connectors, and dashed lifecycle handoff.

## procedure-chart

**An expense claim waits a day for its approver**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/procedure-chart.mmd)

```mermaid
---
title: "An expense claim waits a day for its approver"
---
block
    %% A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.
    columns 5
    r1c1["STEP"] r1c2["PERSONNEL"] r1c3["REQUESTER"] r1c4["APPROVER"] r1c5["FINANCE OFFICE"]
    r2c1["01"] r2c2["Completes claim · requester ·
    EXP-001-01"] r2c3["Claim created · EXP-001-02 · 15
    min"] space space
    r3c1["02"] r3c2["Takes claim to approver ·
    requester · EXP-001-03"] r3c3["Claim moved · EXP-001-04 · 40 m"] r3c4["EXP-H1 Requester → Approver"] space
    r4c1["03"] space space r4c4["Claim waited in tray · EXP-001-05
    · 1 d"] space
    r5c1["04"] r5c2["Checks receipt against claim ·
    approver · EXP-001-06"] space r5c4["Claim verified · EXP-001-07 · 10
    min"] space
    r6c1["05"] r6c2["Sends claim to finance · approver
    · EXP-001-08"] space r6c4["Claim moved · EXP-001-09"] r6c5["EXP-H2 Approver → Finance office"]
    r7c1["06"] r7c2["Keys amount into voucher · finance
    office · EXP-001-10"] space space r7c5["Amount taken off · EXP-001-11 · 5
    min → Voucher created · EXP-001-12"]
    r8c1["07"] r8c2["Files claim · finance office ·
    EXP-001-13"] space space r8c5["Claim filed · EXP-001-14 · 2 min"]
    r9c1["08"] r9c2["Releases voucher to bank · finance
    office · EXP-001-15"] space space r9c5["Voucher released to bank ·
    EXP-001-16"]
    r10c1["ARTIFACTS"] r10c2["EXP-001-A1 · Expense claim form · 1 copy · requester · filed"]:2 r10c3["EXP-001-A2 · Payment voucher · 1 copy · finance · moved out"]:2

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r1c2,r1c3,r1c4,r1c5,r2c1,r3c1,r4c1,r5c1,r6c1,r7c1,r8c1,r9c1,r10c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r3c2,r3c3,r3c4,r5c2,r5c4,r6c2,r6c4,r6c5,r7c2,r7c5,r8c2,r8c5,r9c2,r9c5 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c4 focal
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
    class r10c2,r10c3 subtle
```

A procedure chart of a fictional expense claim: the personnel column shows what each role does and three organizational columns show what happens to the claim form and payment voucher, including a one-day delay in the approver tray.

EXP-001 was charted on 2026-11-27 by J. Doe, with a total charted time of 1 d 32 min. The ordered grid retains the handoffs, two artifacts and one-day wait. Operation symbols are represented by labels.

## process

**Order fulfillment across four teams**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/process.mmd)

```mermaid
---
title: "Order fulfillment across four teams"
---
block
    %% Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.
    %% Space tracks leave room for the connectors.
    columns 62
    space:6 space r1c2["1 · ORDER"]:6 space r1c3["2 · VERIFY"]:6 space r1c4["3 · ALLOCATE"]:6 space r1c5["4 · PICK"]:6 space r1c6["5 · PACK"]:6 space r1c7["6 · PAY"]:6 space r1c8["7 · RECEIVE"]:6 space r1c9["8 · CLOSE"]:6
    r2c1["CUSTOMER"]:6 space r2c2["Place order
    cart → order
    storefront · DB out"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r2c8["Receive shipment
    receipt → confirmed
    delivery portal · TB → WB"]:6 space space:6
    space:62
    r3c1["SUPPORT"]:6 space space:6 space r3c3["Verify order
    order → cleared
    service desk · DB → DB"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r3c9["Close order
    confirmed → closed
    service desk · WB in"]:6
    space:62
    r4c1["WAREHOUSE"]:6 space space:6 space space:6 space r4c4["Allocate stock
    order → pick list
    inventory system · DB → LS"]:6 space r4c5["Pick items
    list → picked
    handheld scanner · LS → LS"]:6 space r4c6["Pack order
    picked → shipment
    packing station · LS → FL"]:6 space space:6 space space:6 space space:6
    space:62
    r5c1["FINANCE"]:6 space space:6 space space:6 space space:6 space space:6 space space:6 space r5c7["Capture payment
    shipment → receipt
    payment gateway · FL → TB"]:6 space space:6 space space:6
    r2c2 --> r3c3
    r3c3 --> r4c4
    r4c4 --> r4c5
    r4c5 --> r4c6
    r4c6 --> r5c7
    r5c7 --> r2c8
    r2c8 --> r3c9

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c5,r1c6,r1c7,r1c8,r1c9,r2c1,r3c1,r4c1,r5c1 head
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r1c4,r4c4 focal
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c8,r3c3,r3c9,r4c5,r4c6,r5c7 plain
```

Process diagram showing an order moving through customer, support, warehouse, and finance ownership from placement to close.

The eight columns follow the source activity order. Roles remain on their own rows, and Allocate stock is the focal handoff.

## schedule-network

**Illustrative five-task schedule**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/schedule-network.mmd)

```mermaid
flowchart LR
    accTitle: Illustrative five-task schedule
    accDescr: A branches into B and C, then joins at D before E. Finish is nine days; C has one day of float.
    scope["`**A: Scope**
    DUR 2 days · ES 0 · EF 2
    LS 0 · LF 2 · TF 0
    CRITICAL`"]:::focal
    build["`**B: Build**
    DUR 4 days · ES 2 · EF 6
    LS 2 · LF 6 · TF 0
    CRITICAL`"]:::focal
    prepare["`**C: Prepare**
    DUR 3 days · ES 2 · EF 5
    LS 3 · LF 6 · TF 1
    FLOAT`"]:::subtle
    integrate["`**D: Integrate**
    DUR 2 days · ES 6 · EF 8
    LS 6 · LF 8 · TF 0
    CRITICAL`"]:::focal
    release["`**E: Release**
    DUR 1 day · ES 8 · EF 9
    LS 8 · LF 9 · TF 0
    CRITICAL`"]:::focal
    scope --> build --> integrate --> release
    scope --> prepare --> integrate
    linkStyle 0,1,2 stroke:#bf4520,stroke-width:2px

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    classDef subtle fill:#f0f0f1,stroke:#9c9fab,color:#2d3142
```

Project finish is nine days. All dependencies are finish-to-start with zero lag.

## sequence

**Article request, cold cache**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/sequence.mmd)

```mermaid
sequenceDiagram
    accTitle: Article request, cold cache
    accDescr: Sequence diagram showing a cold-cache article request moving from reader and browser through Cloudflare to an Astro origin and analytics beacon.
    participant reader as Reader · Browser
    participant cdn as Cloudflare · Pages cache
    participant astro as Astro Origin · SSR + MDX
    participant analytics as Analytics · Beacon
    reader->>+cdn: GET /ARTICLES/SLUG
    cdn->>+astro: CACHE MISS · ORIGIN
    astro->>astro: RENDER MDX
    astro-->>-cdn: 200 · HTML + MAX-AGE
    cdn-->>-reader: 200 · EDGE-CACHED
    reader--)analytics: PAGEVIEW BEACON
```

## service-blueprint

**Trial to paid — what the customer never sees**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/service-blueprint.mmd)

```mermaid
---
title: "Trial to paid — what the customer never sees"
---
block
    %% Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.
    columns 6
    space r1c2["1 · Sign up"] r1c3["2 · Activate"] r1c4["3 · Hit the limit"] r1c5["4 · Upgrade"] r1c6["5 · First invoice"]
    r2c1["EVIDENCE"] r2c2["Welcome email"] r2c3["Product UI"] r2c4["Paywall"] r2c5["Checkout form"] r2c6["PDF invoice"]
    r3c1["CUSTOMER"] r3c2["Create account"] r3c3["Use product"] r3c4["Retry payment"] r3c5["Pick plan"] r3c6["Read bill"]
    r4c1["FRONTSTAGE"] r4c2["Welcome"] r4c3["In-app nags"] r4c4["Pay modal"] r4c5["Checkout"] r4c6["Receipt"]
    r5c1["LINE OF VISIBILITY"]:6
    r6c1["BACKSTAGE"] r6c2["CRM write"] r6c3["Usage meter"] r6c4["dunning-job timeout · 4h"] r6c5["Tax calc"] r6c6["Ledger"]
    r7c1["SUPPORT"] r7c2["Email"] r7c3["Analytics"] r7c4["Card processor"] r7c5["—"] r7c6["GL"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c4,r1c5,r1c6,r2c1,r3c1,r4c1,r5c1,r6c1,r7c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r2c4,r2c5,r2c6,r3c2,r3c3,r3c4,r3c5,r3c6,r4c2,r4c3,r4c4,r4c5,r4c6,r6c2,r6c3,r6c5,r6c6,r7c2 plain
    class r7c3,r7c4,r7c5,r7c6 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r6c4 focal
```

Service blueprint of a trial-to-paid path across five stages, with customer and frontstage actions above a line of visibility and a focal backstage dunning-job timeout under Hit the limit.

## state

**Article lifecycle**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/state.mmd)

```mermaid
stateDiagram-v2
    accTitle: Article lifecycle
    accDescr: State machine showing an article moving from Draft through In Review and Published to Archived, including rejection and revision.
    direction LR
    state "Draft · unpublished" as draft
    state "In Review · awaiting approval" as reviewing
    state "Published · live on site" as published
    state "Archived · noindex · hidden · redirect retained" as archived
    [*] --> draft: CREATE
    draft --> reviewing: SUBMIT
    reviewing --> published: APPROVE
    published --> archived: EXPIRE
    archived --> [*]: PURGE
    reviewing --> draft: REJECT · REVISE
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class published focal
```

## steps

**From question to shipped decision**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/steps.mmd)

```mermaid
flowchart LR
    accTitle: From question to shipped decision
    accDescr: Five equal stages move from framing and research through a focal synthesis step, then decision and release.
    frame["`**01 · Frame**
    Define the decision and its success signal`"]
    research["`**02 · Research**
    Gather evidence from customers and operators`"]
    synthesize["`**03 · Synthesize**
    Turn observations into one testable direction`"]:::focal
    decide["`**04 · Decide**
    Commit the scope and name the trade-offs`"]
    ship["`**05 · Ship**
    Release, measure, and feed learning forward`"]
    frame --> research --> synthesize --> decide --> ship

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

## story-map

**Reporting, first release · User story map**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/story-map.mmd)

```mermaid
---
title: "Reporting, first release · User story map"
---
block
    %% User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.
    columns 5
    space r1c2["1 · Find the data"] r1c3["2 · Build the report"] r1c4["3 · Share it"] r1c5["4 · Trust it"]
    r2c1["WALKING SKELETON"] r2c2["Search datasets · Preview rows"] r2c3["Pick columns · Add a chart"] r2c4["Send a link"] r2c5["Check freshness"]
    r3c1["MVP"] r3c2["Keyword search · RPT-101 · 3pt"] r3c3["Table + one chart · RPT-102 · 5pt"] r3c4["Public link · RPT-103 · 2pt"] r3c5["Last-updated stamp · RPT-104 · 1pt"]
    r4c1["RELEASE CUT"]:5
    r5c1["RELEASE 2"] space r5c3["Saved filters · RPT-110 · 3pt"] r5c4["Scheduled email · RPT-112 · 5pt"] r5c5["Row-level permissions · RPT-114 ·
    3pt · RISK"]
    r6c1["LATER"] r6c2["Natural-language query · RPT-120 ·
    8pt"] space space r6c5["Alerting on anomalies · RPT-121 ·
    5pt"]

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c2,r1c3,r1c4,r1c5,r2c1,r3c1,r4c1,r5c1,r6c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r2c2,r2c3,r2c4,r2c5,r3c2,r3c3,r3c4,r3c5,r5c3,r5c4,r6c2,r6c5 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r5c5 focal
```

User story map for a reporting tool's first release: four narrative activities from finding data to trusting it, walking-skeleton steps beneath each, and three release slices sliced by an MVP release-cut line, with the row-level-permissions story flagged as the riskiest bet in Release 2.

## swimlane

**Publishing an article**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/swimlane.mmd)

```mermaid
---
title: "Publishing an article"
---
block
    %% Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.
    %% Space tracks leave room for the connectors.
    columns 47
    r1c1["AUTHOR"]:5 space:2 r1c2["Draft MDX
    src/content/…"]:5 space:2 r1c3["Open PR
    gh pr create"]:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 space:5
    space:47
    r2c1["REVIEWER"]:5 space:2 space:5 space:2 space:5 space:2 r2c4["Review content
    fact-check · voice"]:5 space:2 space:5 space:2 space:5 space:2 space:5
    space:47
    r3c1["EDITOR"]:5 space:2 space:5 space:2 space:5 space:2 r3c4["Polish copy
    style · line edits"]:5 space:2 r3c5["Approve merge
    squash · main"]:5 space:2 space:5 space:2 space:5
    space:47
    r4c1["CI / CD"]:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 space:5 space:2 r4c6["Build
    astro build"]:5 space:2 r4c7["Deploy
    cloudflare pages"]:5
    r1c2 --> r1c3
    r1c3 -- "HANDOFF" --> r2c4
    r2c4 -- "REVISE" --> r3c4
    r3c4 --> r3c5
    r3c5 -- "DEPLOY TRIGGER" --> r4c6
    r4c6 --> r4c7

    classDef head fill:#e9ebef,stroke:#bfc0c0,color:#2d3142,font-weight:bold
    class r1c1,r2c1,r3c1,r4c1 head
    classDef plain fill:#ffffff,stroke:#4f5d75,color:#2d3142
    class r1c2,r1c3,r2c4,r3c4,r3c5,r4c6 plain
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
    class r4c7 focal
```

Swimlane diagram showing an article moving from MDX draft through review, editing, approval, build, and Cloudflare Pages deployment.

The four role lanes retain their original diagonal handoffs.

## timeline

**Product launch · fourteen months**

[Editable Mermaid template](../skills/mermaid-design/assets/screenshot-templates/timeline.mmd)

```mermaid
flowchart LR
    accTitle: Product launch · fourteen months
    accDescr: Timeline showing product milestones from the first post in February 2025 through three design versions and the schematic skill in April 2026.
    first["FEB 2025 · First post"]
    v1["APR 2025 · Design v1"]
    v2["SEP 2025 · Design v2 · typography pass"]
    v3["JAN 2026 · Design v3 · complexity budget"]:::focal
    skill["APR 2026 · NOW · Schematic skill · eight diagram types"]:::focal
    first ---> v1
    v1 ------> v2
    v2 -----> v3
    v3 ----> skill

    classDef default fill:#ffffff,stroke:#4f5d75,color:#2d3142
    classDef focal fill:#faeae3,stroke:#bf4520,color:#2d3142,stroke-width:2px
```

The five milestone dates match the reference. Mermaid controls the spacing between them.
