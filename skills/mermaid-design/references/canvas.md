# Canvas and connectors

Use this system for every new diagram unless one of these applies:

- The user asks for plain, minimal or unstyled Mermaid.
- The destination is known to run a Mermaid version that lacks `layout: grid` or the template's grammar.

In those cases use a plain [core blueprint](blueprints.md). An unknown version is not a reason to switch. The system was tested with Mermaid 12.4.1. A renderer that does not know `layout: grid` falls back to its default layout, so positions and routes change. Mention that limit when you deliver the diagram if the destination is unknown.

## Start from a finished template

Copy the closest [gallery template](screenshot-templates.md) and replace its facts. In a flowchart template, keep everything from `theme: base` through `themeCSS` unchanged. That shared header is what makes separate diagrams match. Adjust the `flowchart` and `grid` settings below it to fit your cards. Good starting points:

| Need | Template |
| --- | --- |
| Ordered steps, with or without a branch | [flowchart](../assets/screenshot-templates/flowchart.mmd), [steps](../assets/screenshot-templates/steps.mmd) |
| Decision with distinct outcomes | [flowchart](../assets/screenshot-templates/flowchart.mmd) |
| Requests and replies over time | [sequence](../assets/screenshot-templates/sequence.mmd) |
| Data changing as it moves | [data-flow](../assets/screenshot-templates/data-flow.mmd) |
| Zones with services and stores | [architecture](../assets/screenshot-templates/architecture.mmd), [deployment](../assets/screenshot-templates/deployment.mmd) |
| Fan-in and fan-out around a platform | [dp-integration](../assets/screenshot-templates/dp-integration.mmd) |
| Role lanes with handoffs | [swimlane](../assets/screenshot-templates/swimlane.mmd), [process](../assets/screenshot-templates/process.mmd) |
| Hierarchy with shared trunk lines | [tree](../assets/screenshot-templates/tree.mmd), [org-chart](../assets/screenshot-templates/org-chart.mmd) |
| Matrix or stacked layers | [dp-security-matrix](../assets/screenshot-templates/dp-security-matrix.mmd), [layers](../assets/screenshot-templates/layers.mmd) |

Drop the parts of a template that your facts do not need, such as lanes, a second column or extra headings. A three-step process needs three cards, not a full swimlane.

## Sequences and charts

Sequence, Gantt, chart and similar templates have their own header with the same palette. They have no `grid.placements`, and many have no canvas group or legend. Do not add these to a grammar that lacks them.

Some of their `themeCSS` rules point at sample data. Update or remove each one when the data changes:

- `rect[name="…"]` in [sequence](../assets/screenshot-templates/sequence.mmd) names a participant ID.
- `[data-id="i…"]` in the sequence template picks one message, and `text.messageText:nth-of-type(…)` moves one message label. Remove the `nth-of-type` rule unless that message is a self-call that needs it.
- `:nth-of-type(…)` in the bar, waterfall, packet, fishbone and journey templates picks one mark or line. The Git graph template styles commits by class name.

## Structure

1. `subgraph canvas["Title"]` wraps the whole drawing. Its fill keeps labels legible on light and dark pages.
2. `subgraph body[" "]` inside it holds the diagram. Named subgraphs inside `body` are real boundaries.
3. `legend["…"]:::legend` sits below the body. Explain each color and line style that carries meaning. Use `*text*` for rust and `**text**` for blue.
4. ER diagrams use `subgraph canvas`, class diagrams use `namespace canvas`, and block diagrams use `block:canvas`.

Write card labels as Markdown strings: a bold name, then short detail lines.

## Placement

- Give every node a row and column under `grid.placements`. Coordinates are local to the node's direct parent.
- Put connected nodes in the same row or column whenever possible. The arrow is then one straight, centered line.
- Keep `rowGap` and `columnGap` at 28 or more between connected cards, and wider than the longest edge label between columns. A smaller gap leaves stub arrows or fails with `GRID_ROUTE_NOT_FOUND`.
- Set `minNodeWidth` so peer cards share one width.

## Connectors

- For a handoff that changes both row and column, wrap one endpoint in an unlabeled group styled `fill:none,stroke:none`. The route becomes a clean elbow with centered ports. Without the group it can land on a card's corner.
- When several edges reach one card from another group, give them ordered IDs such as `a e1@--> x` and `b e2@--> x`, top to bottom. Ports follow ID order, which avoids crossings.
- When three or more arrows enter one side of a card, make that card tall enough to leave about 25px between arrowheads, for example by putting its details on separate lines. Closer inlets make the lines cross or run side by side. If they still cross, wrap every second source in an unlabeled group.
- Leave a group's title empty when arrows must enter from above. A titled group blocks its top side and forces a detour.
- Label only one direction when two cards have edges both ways. Explain the return line in the legend.
- Solid lines are calls or main flow, dashed lines are replies, async or exception paths. Rust marks the single focal path, blue marks a cross-boundary or external call.
- In `linkStyle`, write `color:` before `stroke:` to keep the label color.
- Draw lane separators as lines between two `ghost` anchors and set `lineHops: false`.

## Shapes

| Meaning | Shape | Class |
| --- | --- | --- |
| Step or service | rectangle | default |
| Store | cylinder | `subtle` |
| Actor or outside system | rectangle | `external` |
| Decision | diamond | default |
| File or export | `doc` | default |
| Replicated service | `st-rect` | default |
| Focal element, at most two | any of the above | `focal` |

Set a named shape in its own statement, `id@{ shape: doc }`, after the statement that defines the label.

## Styling limits

- Mermaid drops all of `themeCSS` when it contains `>`. Use descendant selectors.
- `themeCSS` cannot style the root `<svg>`. Charts without a container paint the canvas through a wide stroke on their first shape, as in [gantt](../assets/screenshot-templates/gantt.mmd).
- Avoid the class name `label`. Mermaid uses it internally.
- Fonts fall back to the reader's system fonts when Geist is not installed.

Render the result and look at it. Check that arrows meet card edges, labels sit clear of cards, and nothing crosses a title.
