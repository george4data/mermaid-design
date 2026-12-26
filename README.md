# Mermaid Design

Mermaid Design gives agents six core blueprints and 54 editorial-themed Mermaid templates for editable diagrams. New diagrams use the themed gallery style by default. The plain core blueprints are the fallback for unstyled requests and older Mermaid versions. Markdown output stays in complete native Mermaid fences, with optional standalone SVG generators and a read-only static checker.

[Browse the six core blueprints](gallery/blueprints/) or [explore the 54 themed templates](gallery/) (each on its own page with a sample LLM prompt).

## Sample diagrams

Each image is a render of an editable Mermaid template. Select one to see its source and a sample prompt.

[![Data platform integration: three sources feed object storage and a query engine, which serve a BI tool, notebooks and a partner API](gallery/previews/dp-integration.png)](gallery/dp-integration.md)

| [Architecture](gallery/architecture.md) | [Swimlane](gallery/swimlane.md) |
| :---: | :---: |
| [![Architecture: reader requests pass through Cloudflare to an Astro origin, which reads an MDX bundle and a content CMS](gallery/previews/architecture.png)](gallery/architecture.md) | [![Swimlane: an article moves from author to reviewer to editor, then through build and deploy](gallery/previews/swimlane.png)](gallery/swimlane.md) |

[![Fishbone: causes of a checkout latency incident, with the data branch marked as the confirmed root cause](gallery/previews/fishbone.png)](gallery/fishbone.md)

## Install

This repository ships native plugin and marketplace manifests for **Claude Code** (`.claude-plugin/`), **OpenAI Codex** (`.codex-plugin/` and `.agents/plugins/`), and **Antigravity** (`plugin.json`), all pointing to [skills/mermaid-design](skills/mermaid-design/).

### Claude Code

Inside a Claude Code session:

~~~text
/plugin marketplace add george4data/mermaid-design
/plugin install mermaid-design@mermaid-design
~~~

Or from your terminal:

~~~sh
claude plugin marketplace add george4data/mermaid-design
claude plugin install mermaid-design@mermaid-design
~~~

To install only the standalone skill without the plugin wrapper, copy `skills/mermaid-design` into `~/.claude/skills/mermaid-design` (global) or `.claude/skills/mermaid-design` (project).

### OpenAI Codex

From your terminal:

~~~sh
codex plugin marketplace add george4data/mermaid-design
codex plugin add mermaid-design@mermaid-design
~~~

To install only the standalone skill, copy `skills/mermaid-design` into `~/.codex/skills/mermaid-design` (global) or `.agents/skills/mermaid-design` (project).

### Antigravity (`agy`)

Install with the `agy` CLI from a local clone:

~~~sh
git clone https://github.com/george4data/mermaid-design.git /tmp/mermaid-design
agy plugin install /tmp/mermaid-design
~~~

Or clone directly into Antigravity's plugin discovery root:

~~~sh
git clone https://github.com/george4data/mermaid-design.git ~/.gemini/config/plugins/mermaid-design
~~~

For a project-scoped install, copy `skills/mermaid-design` into `.agents/skills/mermaid-design` (or clone the repo into `.agents/plugins/mermaid-design`). If you already installed the plugin in Claude Code, you can also import it via `agy plugin import claude`.

### Universal (`npx skills`)

Install the skill across supported agents (Claude Code, Codex, Antigravity, and others):

~~~sh
npx skills add george4data/mermaid-design
~~~

## Use the skill

For a new view, describe what the reader needs to learn and give the agent the relevant facts (or start from any sample prompt in [gallery/](gallery/)). You do not need to ask for a theme. For the plain core blueprints, ask for “plain unstyled Mermaid” or name a destination that runs an older Mermaid version. For a narrow edit, specify the section or block number and the one change to make. For example, “In the order reply diagram below, change the invalid order response from 422 to 400. Preserve the queue acceptance path.” The visible reply and its accessible description both need the update.

For authoring and review, an agent and a text editor are enough.

## Order reply example

```mermaid
sequenceDiagram
    accTitle: Order submission
    accDescr: The API returns 202 after queue acceptance. Invalid orders receive 422 without entering the queue.
    participant client as Client
    participant api as Orders API
    participant queue as Order queue
    client->>api: POST /orders
    alt Valid order
        api->>queue: Enqueue orderId
        queue-->>api: Accepted
        api-->>client: 202 Accepted
    else Invalid order
        api-->>client: 422 Unprocessable Content
    end
```

## Run static checks

Set `SKILL` to the absolute path of the installed `skills/mermaid-design` directory. Use Node 22.13.0 or newer. Development verification currently uses Node 24.14.1.

~~~sh
npm --prefix "$SKILL" ci --omit=dev --ignore-scripts
node "$SKILL/scripts/mermaid-design.mjs" check README.md
node "$SKILL/scripts/mermaid-design.mjs" check README.md --block 1 --json
~~~

Checks run without a browser or network after installation. `--block` selects a 1-based Mermaid fence. The checker also reports document-level embed risks when a block is selected.

### Troubleshooting

- An empty document reports MD004 with no verification level. Check the language tag and matching fence.
- MD003 asks for human review of ambiguous media or host-dependent behavior. Keep unrelated media in place.
- SRC002 marks constructs the static scanner cannot fully check, including parallel flow endpoints, complex node syntax and most other grammars. Use the renderer supported by the destination to validate syntax.
- If a Markdown host displays code, retain the native fence. Add a brief prose explanation where needed.
- `doctor` reports static readiness and exits 3 because the bundled browser smoke test is pending. The static checker and browser fixture suite run independently.

## Standalone SVG exports

Five zero-dependency scripts render editable `.mmd` templates directly to standalone editorial SVGs without Chrome:

~~~sh
node "$SKILL/scripts/render-architecture-delta.mjs" "$SKILL/assets/screenshot-templates/architecture-delta.mmd" > architecture-delta.svg
node "$SKILL/scripts/render-data-flow.mjs" "$SKILL/assets/screenshot-templates/data-flow.mmd" > data-flow.svg
node "$SKILL/scripts/render-high-level.mjs" "$SKILL/assets/screenshot-templates/high-level.mmd" > high-level.svg
node "$SKILL/scripts/render-medallion.mjs" "$SKILL/assets/screenshot-templates/medallion.mmd" > medallion.svg
node "$SKILL/scripts/render-pyramid.mjs" "$SKILL/assets/screenshot-templates/pyramid.mmd" > pyramid.svg
~~~

## Preview a separate asset

With the development dependencies and local Chrome installed, copy the selected diagram's complete source into a temporary `.mmd` file. The pinned upstream CLI can generate a new preview directly. Inspect it before using it as a separate asset.

~~~sh
PUPPETEER_SKIP_DOWNLOAD=1 npm --prefix "$SKILL" ci
export PUPPETEER_EXECUTABLE_PATH="/absolute/path/to/chrome"
"$SKILL/node_modules/.bin/mmdc" -i "$TMP_SOURCE" -c "$SKILL/assets/screenshot-theme.json" -o "$NEW_PREVIEW"
~~~

Use a fresh `.svg` or `.png` path for `NEW_PREVIEW`. Keep the Markdown source in its complete Mermaid fence. The skill's planned export command will check assets and manage replacement.

## Develop and evaluate

Run these from `skills/mermaid-design/` after installing the locked development dependencies.

- `npm test` runs extraction, source, CLI, manifest, SVG export and catalog tests.
- `npm run test:package` copies the skill into a clean directory and verifies an offline, production-only install using the npm cache populated at setup.
- `npm run test:render` uses local Chrome to render the core blueprints and the 54 themed templates. Set `PUPPETEER_EXECUTABLE_PATH` to a compatible browser.

See the [support matrix](docs/support.md), [evaluation briefs](evals/briefs.md) and [implementation status](docs/progress.md).
