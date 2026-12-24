# Shared design rules

- Name the same entity consistently across views. Use meaningful, stable IDs independent of display labels and reuse them across related views where possible. Quote flowchart labels. Preserve literals such as `POST /orders`, `orderId` and `access_token`.
- Give each view one reader question. Use LR for short progressions and TB for branching decisions or narrow columns. Declare peers in reading order. Keep important exceptions when simplifying.
- Use rectangles for steps and services, diamonds phrased as questions for decisions, cylinders for persistent stores, and named subgraphs for actual boundaries. Label outcomes on branches. Draw arrows in the direction of the interaction or dependency and name the payload when it matters.
- In sequences, use solid arrows for requests and dashed arrows for replies. Declare participants in first-use order unless ownership gives a clearer order. Make alternatives and confirmed retries explicit.
- Use one or two focal elements. Reinforce any emphasis with text, shape or line pattern. Keep Markdown independent of web fonts, icon packs and HTML labels. Core blueprints also avoid custom CSS. Themed diagrams use only the shared header from [canvas and connectors](canvas.md).
- Put a concise `accTitle:` and an `accDescr:` after the declaration. Include the consequence or contrast that matters. Keep essential information in visible labels and edges too.
- Review density above 9 flow nodes, 12 connections, 5 lifelines, 2 focal nodes or 14 characters in an edge label. Simplify redundant wording, then try direction or grouping. Keep exact identifiers, boundaries, critical branches and any required one-view constraint.
- Apply the user's requirements first, then project conventions and blueprint defaults. Give sibling diagrams in one document the same header, canvas, classes and legend style. Observe the target width before claiming a layout is legible.
