---
name: mermaid-design
description: Create, edit, review, or export editorial Mermaid diagrams (architecture, architecture delta, sequence, flowchart, data flow, ER, DB schema, UML class, state, Gantt, Kanban, Sankey, Wardley, medallion, pyramid, radar, quadrant, timeline, swimlane, and more). Use when Mermaid is requested, when creating diagrams for Markdown docs, or when the target already contains Mermaid fences or .mmd files.
license: MIT
metadata:
  version: "0.1.0"
---

# Mermaid Design

1. Identify the reader's question, destination and confirmed entities, links, order, guards, boundaries and literals. Ask if a missing fact changes meaning or several blocks are equally plausible.
2. For a new view, read the [style guide](references/style-guide.md), pick a pattern from the [catalog](references/blueprints.md), and use only its guide and template. For a requested screenshot style or a type outside the core patterns, check the [screenshot templates](references/screenshot-templates.md). For themed output or a set of matching diagrams, follow [canvas and connectors](references/canvas.md). Replace all example facts. Honor explicit grammar and view count.
3. In Markdown, write one complete native `mermaid` fence per view. Keep it even if the host shows code. Use built-in shapes and named groups, with plain labels unless you follow the canvas system. Keep diagram images, embeds, renderer links and fallbacks outside the document. In chat, return a complete fence. For standalone source, write plain `.mmd`.
4. For targeted edits, preserve existing IDs, notation and all bytes outside changed lines. Update affected accessible descriptions. For review, give located findings and fixes. For ambiguous image conversions, identify missing facts before replacing the embed. For these workflows, see [source handling](references/source.md).
5. Trace main and exceptional paths, check exact literals and inspect the diff. Run the [static checker](references/source.md#static-checks) if available. State whether you reviewed source, rendered it or checked the destination. For a requested separate graphic, see [exports](references/source.md#separate-exports).
