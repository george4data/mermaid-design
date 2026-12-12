# Mermaid diagram gallery

Browse the [six core blueprints](#core-blueprints) or the [54 screenshot templates](#screenshot-templates). Copy a Mermaid block or open its template to start a new diagram.

## Core blueprints

- [Process](#process)
- [Decision](#decision)
- [Data pipeline](#data-pipeline)
- [Fan-in](#fan-in)
- [Request-response](#request-response)
- [Service topology](#service-topology)

### Process

Show what happens next in an ordered workflow.

```mermaid
flowchart LR
    accTitle: Exhibit preparation
    accDescr: The team unpacks the exhibit, checks its condition and mounts it.
    unpack["Unpack exhibit"] --> check["Check condition"] --> mount["Mount exhibit"]
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/process.md) · [Mermaid template](../skills/mermaid-design/assets/templates/process.mmd)

### Decision

Show how a condition leads to distinct outcomes.

```mermaid
flowchart TB
    accTitle: Building access decision
    accDescr: An active pass opens the gate. An inactive pass requires a desk check.
    scan["Scan pass"] --> active{"Pass active?"}
    active -->|Yes| open["Open gate"]
    active -->|No| desk["Check at desk"]
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/decision.md) · [Mermaid template](../skills/mermaid-design/assets/templates/decision.mmd)

### Data pipeline

Follow data through a transformation to storage.

```mermaid
flowchart LR
    accTitle: Water quality data pipeline
    accDescr: A normalizer converts probe readings into samples and persists them in the lab archive.
    probe["Water probe"] -->|Readings| normalize["Normalize readings"]
    normalize -->|Samples| archive[("Lab archive")]
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/data-pipeline.md) · [Mermaid template](../skills/mermaid-design/assets/templates/data-pipeline.mmd)

### Fan-in

Show independent inputs converging on a shared destination.

```mermaid
flowchart LR
    accTitle: Room scheduling intake
    accDescr: The scheduling desk receives independent requests from Mapmaking and Language Studies.
    maps["Mapmaking"] --> desk["Scheduling desk"]
    languages["Language Studies"] --> desk
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/fan-in.md) · [Mermaid template](../skills/mermaid-design/assets/templates/fan-in.mmd)

### Request-response

Show who sends each message and when the response is returned.

```mermaid
sequenceDiagram
    accTitle: Permit status request
    accDescr: The desk returns the permit status after receiving the record from the registry.
    participant resident as Resident
    participant desk as Permit desk
    participant registry as Registry
    resident->>desk: Request permit status
    desk->>registry: Find permitId
    registry-->>desk: Permit record
    desk-->>resident: Return status
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/request-response.md) · [Mermaid template](../skills/mermaid-design/assets/templates/request-response.mmd)

### Service topology

Show where services run and how they connect.

```mermaid
flowchart LR
    accTitle: Museum ticketing topology
    accDescr: A kiosk outside the ticketing network sends requests to the desk service, which reads the seat store inside the network.
    kiosk["Visitor kiosk"]
    subgraph ticketing["Ticketing network"]
        desk["Desk service"]
        seats[("Seat store")]
    end
    kiosk --> desk --> seats
```

[Blueprint guide](../skills/mermaid-design/references/blueprints/service-topology.md) · [Mermaid template](../skills/mermaid-design/assets/templates/service-topology.mmd)

## Screenshot templates

These 54 editable Mermaid templates are adapted from the pinned diagram-design screenshot directory, including two supplemental examples.

Browse the previews below or open the standalone Mermaid template.

[Upstream screenshots at bba7a08](https://github.com/cathrynlavery/diagram-design/tree/bba7a08388a2a9f41c1922435d8e54347dd13c4f/docs/screenshots) · [Upstream MIT license](../skills/mermaid-design/assets/LICENSE.diagram-design)

These examples preserve the source labels, data, relationships and visual emphasis where the Mermaid grammar allows. Native renderers control placement and can differ from the reference SVGs. The category pages document layout and grammar adaptations. The local render checks use Mermaid 12.4.1. Support for newer diagram types varies by Markdown host.

[Skill template catalog](../skills/mermaid-design/references/screenshot-templates.md)

For a local preview with the reference palette, pass the [screenshot theme](../skills/mermaid-design/assets/screenshot-theme.json) to the pinned Mermaid CLI with the template as input. The preview theme includes the reference emphasis for the fifth bar and the two flaky-rerun ribbons.

~~~sh
mmdc -i bar.mmd -c screenshot-theme.json -o bar.svg
~~~

### Systems and architecture

[Preview all 8 diagrams](systems.md)

| Screenshot | Editable Mermaid |
| --- | --- |
| [Content site in production](systems.md#architecture) | [architecture.mmd](../skills/mermaid-design/assets/screenshot-templates/architecture.mmd) |
| [Order fulfilment, before and after](systems.md#architecture-delta) | [architecture-delta.mmd](../skills/mermaid-design/assets/screenshot-templates/architecture-delta.mmd) |
| [TypeScript monorepo dependency graph](systems.md#dependency) | [dependency.mmd](../skills/mermaid-design/assets/screenshot-templates/dependency.mmd) |
| [Checkout service, production](systems.md#deployment) | [deployment.mmd](../skills/mermaid-design/assets/screenshot-templates/deployment.mmd) |
| [Generic data platform integration topology](systems.md#dp-integration) | [dp-integration.mmd](../skills/mermaid-design/assets/screenshot-templates/dp-integration.mmd) |
| [High-level architecture · End-to-end stack](systems.md#high-level) | [high-level.mmd](../skills/mermaid-design/assets/screenshot-templates/high-level.mmd) |
| [Order platform — request path](systems.md#import-drawio) | [import-drawio.mmd](../skills/mermaid-design/assets/screenshot-templates/import-drawio.mmd) |
| [Northwind Retail current IT landscape](systems.md#it-state) | [it-state.mmd](../skills/mermaid-design/assets/screenshot-templates/it-state.mmd) |

### Workflows and delivery

[Preview all 19 diagrams](workflows.md)

| Screenshot | Editable Mermaid |
| --- | --- |
| [Role-scoped analytics data flow](workflows.md#data-flow) | [data-flow.mmd](../skills/mermaid-design/assets/screenshot-templates/data-flow.mmd) |
| [Checkout p99 latency · Root-cause fishbone](workflows.md#fishbone) | [fishbone.mmd](../skills/mermaid-design/assets/screenshot-templates/fishbone.mmd) |
| [Should you write this as a skill?](workflows.md#flowchart) | [flowchart.mmd](../skills/mermaid-design/assets/screenshot-templates/flowchart.mmd) |
| [Q2 product launch · 12-week plan](workflows.md#gantt) | [gantt.mmd](../skills/mermaid-design/assets/screenshot-templates/gantt.mmd) |
| [1.2.0 release train](workflows.md#git-graph) | [git-graph.mmd](../skills/mermaid-design/assets/screenshot-templates/git-graph.mmd) |
| [Trial to paid: the first week](workflows.md#journey) | [journey.mmd](../skills/mermaid-design/assets/screenshot-templates/journey.mmd) |
| [Platform team board · Kanban](workflows.md#kanban) | [kanban.mmd](../skills/mermaid-design/assets/screenshot-templates/kanban.mmd) |
| [The self-improving loop](workflows.md#loop) | [loop.mmd](../skills/mermaid-design/assets/screenshot-templates/loop.mmd) |
| [Five-tier e-commerce analytics medallion](workflows.md#medallion) | [medallion.mmd](../skills/mermaid-design/assets/screenshot-templates/medallion.mmd) |
| [An expense claim waits a day for its approver](workflows.md#procedure-chart) | [procedure-chart.mmd](../skills/mermaid-design/assets/screenshot-templates/procedure-chart.mmd) |
| [Order fulfillment across four teams](workflows.md#process) | [process.mmd](../skills/mermaid-design/assets/screenshot-templates/process.mmd) |
| [Illustrative five-task schedule](workflows.md#schedule-network) | [schedule-network.mmd](../skills/mermaid-design/assets/screenshot-templates/schedule-network.mmd) |
| [Article request, cold cache](workflows.md#sequence) | [sequence.mmd](../skills/mermaid-design/assets/screenshot-templates/sequence.mmd) |
| [Trial to paid — what the customer never sees](workflows.md#service-blueprint) | [service-blueprint.mmd](../skills/mermaid-design/assets/screenshot-templates/service-blueprint.mmd) |
| [Article lifecycle](workflows.md#state) | [state.mmd](../skills/mermaid-design/assets/screenshot-templates/state.mmd) |
| [From question to shipped decision](workflows.md#steps) | [steps.mmd](../skills/mermaid-design/assets/screenshot-templates/steps.mmd) |
| [Reporting, first release · User story map](workflows.md#story-map) | [story-map.mmd](../skills/mermaid-design/assets/screenshot-templates/story-map.mmd) |
| [Publishing an article](workflows.md#swimlane) | [swimlane.mmd](../skills/mermaid-design/assets/screenshot-templates/swimlane.mmd) |
| [Product launch · fourteen months](workflows.md#timeline) | [timeline.mmd](../skills/mermaid-design/assets/screenshot-templates/timeline.mmd) |

### Models and hierarchies

[Preview all 13 diagrams](models.md)

| Screenshot | Editable Mermaid |
| --- | --- |
| [Commerce schema · public + billing](models.md#db-schema) | [db-schema.mmd](../skills/mermaid-design/assets/screenshot-templates/db-schema.mmd) |
| [Content platform · data model](models.md#er) | [er.mmd](../skills/mermaid-design/assets/screenshot-templates/er.mmd) |
| [Illustrative event modeling](models.md#event-modeling) | [event-modeling.mmd](../skills/mermaid-design/assets/screenshot-templates/event-modeling.mmd) |
| [AI app stack · Where the work actually happens](models.md#layers) | [layers.mmd](../skills/mermaid-design/assets/screenshot-templates/layers.mmd) |
| [The Project Guidance Hierarchy](models.md#nested) | [nested.mmd](../skills/mermaid-design/assets/screenshot-templates/nested.mmd) |
| [Agent team org chart](models.md#org-chart) | [org-chart.mmd](../skills/mermaid-design/assets/screenshot-templates/org-chart.mmd) |
| [Illustrative frame](models.md#packet-structure) | [packet-structure.mmd](../skills/mermaid-design/assets/screenshot-templates/packet-structure.mmd) |
| [Illustrative requirement traceability](models.md#requirement-traceability) | [requirement-traceability.mmd](../skills/mermaid-design/assets/screenshot-templates/requirement-traceability.mmd) |
| [Beta-carotene splits in two](models.md#sbgn) | [sbgn.mmd](../skills/mermaid-design/assets/screenshot-templates/sbgn.mmd) |
| [Claude Code skill taxonomy](models.md#tree) | [tree.mmd](../skills/mermaid-design/assets/screenshot-templates/tree.mmd) |
| [Payments domain · UML class diagram](models.md#uml-class) | [uml-class.mmd](../skills/mermaid-design/assets/screenshot-templates/uml-class.mmd) |
| [Good design · Desirable × Feasible × Viable](models.md#venn) | [venn.mmd](../skills/mermaid-design/assets/screenshot-templates/venn.mmd) |
| [AI assistant product · Wardley map](models.md#wardley) | [wardley.mmd](../skills/mermaid-design/assets/screenshot-templates/wardley.mmd) |

### Charts and quantitative views

[Preview all 11 diagrams](charts.md)

| Screenshot | Editable Mermaid |
| --- | --- |
| [Sprint velocity · 8-sprint view](charts.md#bar) | [bar.mmd](../skills/mermaid-design/assets/screenshot-templates/bar.mmd) |
| [The week payments went dark](charts.md#heatmap) | [heatmap.mmd](../skills/mermaid-design/assets/screenshot-templates/heatmap.mmd) |
| [Weekly signups · Organic leads the growth](charts.md#line) | [line.mmd](../skills/mermaid-design/assets/screenshot-templates/line.mmd) |
| [Request demand by UTC window](charts.md#polar) | [polar.mmd](../skills/mermaid-design/assets/screenshot-templates/polar.mmd) |
| [Content ideas · Impact × Effort](charts.md#quadrant) | [quadrant.mmd](../skills/mermaid-design/assets/screenshot-templates/quadrant.mmd) |
| [Storage backends · Capability radar](charts.md#radar) | [radar.mmd](../skills/mermaid-design/assets/screenshot-templates/radar.mmd) |
| [CI compute budget · a month of pipeline minutes](charts.md#sankey) | [sankey.mmd](../skills/mermaid-design/assets/screenshot-templates/sankey.mmd) |
| [Deploy frequency vs. lead time · 12 teams](charts.md#scatter) | [scatter.mmd](../skills/mermaid-design/assets/screenshot-templates/scatter.mmd) |
| [World population · six continents](charts.md#treemap) | [treemap.mmd](../skills/mermaid-design/assets/screenshot-templates/treemap.mmd) |
| [Release readiness, 64 percent complete](charts.md#unit-grid) | [unit-grid.mmd](../skills/mermaid-design/assets/screenshot-templates/unit-grid.mmd) |
| [Cloud budget bridge · FY25 → FY26](charts.md#waterfall) | [waterfall.mmd](../skills/mermaid-design/assets/screenshot-templates/waterfall.mmd) |

### Matrices and spatial diagrams

[Preview all 3 diagrams](matrices.md)

| Screenshot | Editable Mermaid |
| --- | --- |
| [Data platform access matrix](matrices.md#dp-security-matrix) | [dp-security-matrix.mmd](../skills/mermaid-design/assets/screenshot-templates/dp-security-matrix.mmd) |
| [Content pyramid · what compounds](matrices.md#pyramid) | [pyramid.mmd](../skills/mermaid-design/assets/screenshot-templates/pyramid.mmd) |
| [Workplace 2030 · Remote × AI automation](matrices.md#quadrant-consultant) | [quadrant-consultant.mmd](../skills/mermaid-design/assets/screenshot-templates/quadrant-consultant.mmd) |
