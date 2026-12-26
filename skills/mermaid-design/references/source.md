# Source handling

Select the target with its heading, opening line or 1-based Mermaid block number. Read surrounding Markdown and preserve delimiters, list or quote prefixes, comments, whitespace, line endings and unrelated media. Compare the original and candidate outside the changed range, reread before applying and reconsider if the file changed. Check that applying the same request again would leave one copy of each view.

For image conversion, recover the diagram from supplied source or readable evidence. Replace only the identified diagram embed once its facts are recoverable. Leave the original asset available. Flag unrelated violations separately. For review, report the location, consequence and repair without changing files. For an explicitly foreign-format request, preserve that format.

## Static checks

Use `node "<skill>/scripts/mermaid-design.mjs" check PATH [--block N] [--json]` when Node and the locked tools are available. The checker reports actual fence positions, recognizable diagram embeds, accessible metadata and common flow and sequence budgets. It leaves inputs untouched. Treat uncertain media and unsupported constructs as prompts to inspect. On gallery templates, expect SRC002 for multi-line labels, and expect DES001 to count headings, line anchors and the legend as nodes. Review the diagram, but do not switch to a plain blueprint to clear these warnings. Static checks cover documented source patterns. Mermaid parsing, factual review and target display are separate checks.

## Separate exports

Use the selected Mermaid block as the authoritative source when a Markdown and graphic pair is requested. Render a temporary copy with an available compatible local renderer. Prefer SVG for unspecified graphics and PNG on request. For asset-only requests, keep new source temporary unless the user wants it. The bundled CLI currently supports static checks.

Inspect output at delivery size for labels, branch placement, glyphs, accessible names and visible relationships. Publish the graphic separately after verification. Keep the last usable artifact if a refresh fails and identify it as stale.
