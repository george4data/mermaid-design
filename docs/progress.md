# Implementation status

## 2026-12-12 · Authoring milestone

| Task | Delivered | Verification and remaining work |
| --- | --- | --- |
| T01 · Package | Portable skill, locked Node package, help and version, and three test scripts | Isolated install with development dependencies omitted. Invoked the copied helper from an unrelated working directory. |
| T02 · Skill library | Compact entry point, shared conventions, six blueprint guides, templates, worked examples and support matrix | Skill metadata, links and all 12 library diagrams checked. Paired briefs and fresh-agent acceptance runs are prepared. Independent runs and Markdown-host checks remain pending. |
| T03 · Markdown integrity | Positioned CommonMark extraction and selection, document-level media diagnostics, read-only helpers | Tests cover lists, quotes, longer fences, CRLF, mixed-case info strings, empty and unclosed fences, and known replacement formats. The targeted-edit test preserves bytes and is idempotent. Image-recovery and ambiguity behavior still need agent exercises. |
| T04 · Static checks | Versioned JSON, flow and sequence budgets, metadata, source checks and exit codes | Static checks cover supported constructs and report limits. Mermaid syntax validation through the bundled CLI is pending. |

## Checks run

- `npm test` passed all 13 unit tests on Node 24.14.1.
- `npm run test:package` passed the isolation test with a populated npm cache and browser-free installation.
- `npm run test:render` passed all 12 fixture renders using Mermaid 12.4.1, Mermaid CLI 12.2.0, Puppeteer 25.19.0 and Chrome 158.0.8127.108. The test parsed each SVG, checked positive bounds and verified accessible title and description references.
- Inspected local previews for all 12 fixtures with the default theme and plain SVG labels. Flow edge labels can show the connector beneath the label text, and a sequence guard can overlap a lifeline. Record and address these native layout limits during publishing work.
- The Codex skill validator passed. The README's Mermaid block passed static checks.

The package engine floor is Node 22.13.0. Execution on that version is pending. Token use has not been benchmarked. The entry point has 232 words and routes to one blueprint per new view.

## Next

T05 adds browser readiness and real parser validation to the helper. T06–T10 cover profiles, safe export replacement, icon packs, cloud topology and release evaluation. The optional catalog builder is T11.

## 2026-12-24 · Canvas and connector alignment

- Reworked the 54 screenshot templates against the upstream screenshots. Flow-style templates now share one header, canvas, legend and set of classes, with explicit grid placement and right-angle connectors.
- Added [canvas and connectors](../skills/mermaid-design/references/canvas.md) so new diagrams can follow the same system.
- The data flow, medallion and pyramid exports accept the new template structure.
- Rebuilt the fishbone as a block diagram with slanted bones, one-line causes and a rectangular effect box.
- Unit, render and package tests passed with Mermaid 12.4.1. GitHub drew the timeline (block) and swimlane (grid) pages as intended on this date. Other Markdown hosts were not checked. A host without `layout: grid` falls back to its default layout.

## 2026-12-25 · Gallery style by default

- New diagrams now start from the gallery templates. The core blueprints are used only for plain requests and for destinations known to run an older Mermaid version. Before this, an unstated version sent agents to the plain blueprints.
- Added guidance for sequences and charts, whose `themeCSS` can point at sample data.
- The static checker no longer warns about bold text inside Markdown string labels.
