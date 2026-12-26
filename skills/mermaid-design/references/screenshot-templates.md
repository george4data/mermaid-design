# Gallery templates

This is the main catalog for new diagrams. Pick the example whose structure fits the reader’s question, whatever its topic, and read its standalone source. Preserve the user’s data when adapting it. Use a plain [core blueprint](blueprints.md) only in the fallback cases listed in [canvas and connectors](canvas.md).

These are editable templates tested with Mermaid 12.4.1. Preview grammars depend on the host. The intended shapes, relationships and chart values are in the Mermaid source. A local renderer can also apply the included [screenshot theme](../assets/screenshot-theme.json).

Most templates share one header, canvas, legend and set of classes. Read [canvas and connectors](canvas.md) before moving cards or adding arrows. Keep the spacer rows and columns in block diagrams with connectors.

In Mermaid 12.4.1, `wardley-beta` output has no stylesheet, so its labels use the host page font. When exporting it as a separate SVG, add `font-family="Arial, sans-serif"` to the root `<svg>` element.

## Systems and architecture

| Screenshot | Mermaid template |
| --- | --- |
| Content site in production | [architecture.mmd](../assets/screenshot-templates/architecture.mmd) |
| Order fulfilment, before and after | [architecture-delta.mmd](../assets/screenshot-templates/architecture-delta.mmd) |
| TypeScript monorepo dependency graph | [dependency.mmd](../assets/screenshot-templates/dependency.mmd) |
| Checkout service, production | [deployment.mmd](../assets/screenshot-templates/deployment.mmd) |
| Generic data platform integration topology | [dp-integration.mmd](../assets/screenshot-templates/dp-integration.mmd) |
| High-level architecture · End-to-end stack | [high-level.mmd](../assets/screenshot-templates/high-level.mmd) |
| Order platform — request path | [import-drawio.mmd](../assets/screenshot-templates/import-drawio.mmd) |
| Northwind Retail current IT landscape | [it-state.mmd](../assets/screenshot-templates/it-state.mmd) |

## Workflows and delivery

| Screenshot | Mermaid template |
| --- | --- |
| Role-scoped analytics data flow | [data-flow.mmd](../assets/screenshot-templates/data-flow.mmd) |
| Checkout p99 latency · Root-cause fishbone | [fishbone.mmd](../assets/screenshot-templates/fishbone.mmd) |
| Should you write this as a skill? | [flowchart.mmd](../assets/screenshot-templates/flowchart.mmd) |
| Q2 product launch · 12-week plan | [gantt.mmd](../assets/screenshot-templates/gantt.mmd) |
| 1.2.0 release train | [git-graph.mmd](../assets/screenshot-templates/git-graph.mmd) |
| Trial to paid: the first week | [journey.mmd](../assets/screenshot-templates/journey.mmd) |
| Platform team board · Kanban | [kanban.mmd](../assets/screenshot-templates/kanban.mmd) |
| The self-improving loop | [loop.mmd](../assets/screenshot-templates/loop.mmd) |
| Five-tier e-commerce analytics medallion | [medallion.mmd](../assets/screenshot-templates/medallion.mmd) |
| An expense claim waits a day for its approver | [procedure-chart.mmd](../assets/screenshot-templates/procedure-chart.mmd) |
| Order fulfillment across four teams | [process.mmd](../assets/screenshot-templates/process.mmd) |
| Illustrative five-task schedule | [schedule-network.mmd](../assets/screenshot-templates/schedule-network.mmd) |
| Article request, cold cache | [sequence.mmd](../assets/screenshot-templates/sequence.mmd) |
| Trial to paid — what the customer never sees | [service-blueprint.mmd](../assets/screenshot-templates/service-blueprint.mmd) |
| Article lifecycle | [state.mmd](../assets/screenshot-templates/state.mmd) |
| From question to shipped decision | [steps.mmd](../assets/screenshot-templates/steps.mmd) |
| Reporting, first release · User story map | [story-map.mmd](../assets/screenshot-templates/story-map.mmd) |
| Publishing an article | [swimlane.mmd](../assets/screenshot-templates/swimlane.mmd) |
| Product launch · fourteen months | [timeline.mmd](../assets/screenshot-templates/timeline.mmd) |

## Models and hierarchies

| Screenshot | Mermaid template |
| --- | --- |
| Commerce schema · public + billing | [db-schema.mmd](../assets/screenshot-templates/db-schema.mmd) |
| Content platform · data model | [er.mmd](../assets/screenshot-templates/er.mmd) |
| Illustrative event modeling | [event-modeling.mmd](../assets/screenshot-templates/event-modeling.mmd) |
| AI app stack · Where the work actually happens | [layers.mmd](../assets/screenshot-templates/layers.mmd) |
| The Project Guidance Hierarchy | [nested.mmd](../assets/screenshot-templates/nested.mmd) |
| Agent team org chart | [org-chart.mmd](../assets/screenshot-templates/org-chart.mmd) |
| Illustrative frame | [packet-structure.mmd](../assets/screenshot-templates/packet-structure.mmd) |
| Illustrative requirement traceability | [requirement-traceability.mmd](../assets/screenshot-templates/requirement-traceability.mmd) |
| Beta-carotene splits in two | [sbgn.mmd](../assets/screenshot-templates/sbgn.mmd) |
| Claude Code skill taxonomy | [tree.mmd](../assets/screenshot-templates/tree.mmd) |
| Payments domain · UML class diagram | [uml-class.mmd](../assets/screenshot-templates/uml-class.mmd) |
| Good design · Desirable × Feasible × Viable | [venn.mmd](../assets/screenshot-templates/venn.mmd) |
| AI assistant product · Wardley map | [wardley.mmd](../assets/screenshot-templates/wardley.mmd) |

## Charts and quantitative views

| Screenshot | Mermaid template |
| --- | --- |
| Sprint velocity · 8-sprint view | [bar.mmd](../assets/screenshot-templates/bar.mmd) |
| The week payments went dark | [heatmap.mmd](../assets/screenshot-templates/heatmap.mmd) |
| Weekly signups · Organic leads the growth | [line.mmd](../assets/screenshot-templates/line.mmd) |
| Request demand by UTC window | [polar.mmd](../assets/screenshot-templates/polar.mmd) |
| Content ideas · Impact × Effort | [quadrant.mmd](../assets/screenshot-templates/quadrant.mmd) |
| Storage backends · Capability radar | [radar.mmd](../assets/screenshot-templates/radar.mmd) |
| CI compute budget · a month of pipeline minutes | [sankey.mmd](../assets/screenshot-templates/sankey.mmd) |
| Deploy frequency vs. lead time · 12 teams | [scatter.mmd](../assets/screenshot-templates/scatter.mmd) |
| World population · six continents | [treemap.mmd](../assets/screenshot-templates/treemap.mmd) |
| Release readiness, 64 percent complete | [unit-grid.mmd](../assets/screenshot-templates/unit-grid.mmd) |
| Cloud budget bridge · FY25 → FY26 | [waterfall.mmd](../assets/screenshot-templates/waterfall.mmd) |

## Matrices and spatial diagrams

| Screenshot | Mermaid template |
| --- | --- |
| Data platform access matrix | [dp-security-matrix.mmd](../assets/screenshot-templates/dp-security-matrix.mmd) |
| Content pyramid · what compounds | [pyramid.mmd](../assets/screenshot-templates/pyramid.mmd) |
| Workplace 2030 · Remote × AI automation | [quadrant-consultant.mmd](../assets/screenshot-templates/quadrant-consultant.mmd) |

## Pyramid export

Edit the labels in the same pyramid template, keeping the tier rows in apex-to-base order. The [export script](../scripts/render-pyramid.mjs) reads those labels and the `…Note` cells beside them, and draws a separate SVG with a pointed apex and continuous sides.

~~~sh
node "$SKILL/scripts/render-pyramid.mjs" "$SKILL/assets/screenshot-templates/pyramid.mmd" > pyramid.svg
~~~

## Medallion export

Edit the labels in `medallion.mmd`. Keep the five tiers and their node IDs in order. In each tier’s details, put each field name on one line and its value on the next. The [export script](../scripts/render-medallion.mjs) reads the labels from the template and draws the rounded handoff boxes and connectors above the tier cards.

~~~sh
node "$SKILL/scripts/render-medallion.mjs" "$SKILL/assets/screenshot-templates/medallion.mmd" > medallion.svg
~~~

## Architecture delta export

Edit the labels, component cards and numbered change items (`c1`, `c2`, …) in `architecture-delta.mmd`, keeping the `%% architecture-delta` marker and the three section headings (`h_before`, `h_changes`, `h_after`). The [export script](../scripts/render-architecture-delta.mjs) reads the template and draws one outer frame with three equal-height sections separated by vertical divider lines and a status legend.

~~~sh
node "$SKILL/scripts/render-architecture-delta.mjs" "$SKILL/assets/screenshot-templates/architecture-delta.mmd" > architecture-delta.svg
~~~

## Data flow export

Edit the stage headings (`r1c2`…), role lanes (`r2c1`…), cards (`r2c2`…), and connectors in `data-flow.mmd`. Keep the `%% data-flow-grid` marker. Give each card five lines: role, title, data, tool, and `input → output` types. The [export script](../scripts/render-data-flow.mjs) adds the dotted lane grid, rounded elbows, and legend.

~~~sh
node "$SKILL/scripts/render-data-flow.mjs" "$SKILL/assets/screenshot-templates/data-flow.mmd" > data-flow.svg
~~~

## High-level architecture export

The gallery displays a snapshot from the pinned Mermaid renderer so Markdown previews show the same grid. From the repository root, regenerate it with the installed Mermaid CLI.

~~~sh
"$SKILL/node_modules/.bin/mmdc" -i "$SKILL/assets/screenshot-templates/high-level.mmd" \
  -o gallery/previews/high-level-layout.svg -I high-level-layout -b '#f5f5f5' --no-font-embed
~~~

Edit labels in `high-level.mmd` and keep the stage IDs, component IDs, and connection pairs. The [export script](../scripts/render-high-level.mjs) uses precise card positions and connector bends for the end-to-end stack example. It draws the chevron ribbon, the Airflow and Identity Manager bands, and the route legend on a dotted canvas.

~~~sh
node "$SKILL/scripts/render-high-level.mjs" "$SKILL/assets/screenshot-templates/high-level.mmd" > high-level.svg
~~~
