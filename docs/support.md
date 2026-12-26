# Support matrix

Mermaid Design adapts the blueprint selection, consistent visual roles, density guidance and accessibility conventions of diagram-design. The comparison uses the local research baseline at commit `c79585e` (version 2.6.4). The Mermaid templates and examples were written for this project. [diagram-design baseline](https://github.com/cathrynlavery/diagram-design/tree/c79585e)

| Reference use case | Skill blueprint | Retained convention | Mermaid adaptation and limit |
| --- | --- | --- | --- |
| Process, steps, procedure chart | process | Stages follow an intentional reading order | Ordered LR or TB nodes and labeled loops. Auto-layout controls placement. |
| Branching flowchart | decision | One focal rule and visible alternatives | TB diamond, distinct guard labels and explicit outcomes. |
| Data flow, data integration, medallion | data-pipeline | Trace source to destination and spotlight transformations | LR edges with short payload labels and cylinders for persistent stores. Dedicated swimlane and medallion styling is deferred. |
| Dependency convergence | fan-in | Comparable sources reach a shared destination | Parallel source declarations and directed edges. Arrow attachment points follow the layout engine. |
| Sequence | request-response | Chronological messages and bounded lifeline counts | Declared participants, solid calls, dashed replies and guarded branches. |
| Architecture, deployment, high-level and nested boundaries | service-topology | Named boundaries and identifiable dependencies | Directed grouped flowcharts with standard shapes. Explicit ports and icon packs are planned separately. |

| Coverage from the research inventory | Status |
| --- | --- |
| IT state, service blueprint, layers, procedure schedule (PERT), tree, org chart, architecture delta and story map | Deferred pending distinct blueprints and fixtures. |
| State, ER, DB schema, UML class, Gantt, timeline, quadrant, radar, Sankey, treemap, Venn, Wardley, fishbone, Kanban, journey, Git graph, packet structure, requirements, swimlane, event modeling, bar and line | Deferred pending grammar-specific tests. Explicit Mermaid requests can use these types with destination verification. |
| Polar, heatmap, unit grid, axonometric, exploded, pyramid/funnel, circular flywheel, waterfall, scatter, SBGN and DP security matrix | Unsuitable for this starter library. |

The shared conventions carry through host-default visuals. Exact coordinates, connector bends, font metrics and branded assets depend on the renderer and destination. This milestone tests native flows and sequences locally with plain labels. Markdown-host and independent agent comparisons are pending.

New diagrams start from the [gallery templates](../gallery/). The core blueprints are the plain fallback. The gallery templates also offer individually render-tested examples of the deferred and bespoke types. Those examples can be adapted as standalone Mermaid source. The table describes coverage by the six core blueprints.
