# Mermaid Design

Mermaid Design gives agents six reusable patterns for editable diagrams. A compact skill entry point routes each request to the shared style guide and one relevant blueprint. Markdown output stays in complete native Mermaid fences.

This is the authoring milestone. It includes the skill, templates, worked examples and a read-only checker for Markdown structure and common flowchart and sequence conventions.

[Browse the six core blueprints](gallery/README.md#core-blueprints) or [explore the 54 upstream screenshot templates](gallery/README.md#screenshot-templates).

## Use the skill

Copy [skills/mermaid-design](skills/mermaid-design/) to a skill directory your agent already discovers, or give the agent the path to its [SKILL.md](skills/mermaid-design/SKILL.md). For authoring and review, an agent and a text editor are enough.

For a new view, describe what the reader needs to learn and give the agent the relevant facts. For a narrow edit, specify the section or block number and the one change to make. For example, “In the order reply diagram below, change the invalid order response from 422 to 400. Preserve the queue acceptance path.” The visible reply and its accessible description both need the update.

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

Set `SKILL` to the absolute path of the skill directory. Use Node 22.13.0 or newer. Development verification currently uses Node 24.14.1.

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

## Preview a separate asset

With the development dependencies and local Chrome installed, copy the selected diagram's complete source into a temporary `.mmd` file. The pinned upstream CLI can generate a new preview directly. Inspect it before using it as a separate asset.

~~~sh
PUPPETEER_SKIP_DOWNLOAD=1 npm --prefix "$SKILL" ci
export PUPPETEER_EXECUTABLE_PATH="/absolute/path/to/chrome"
"$SKILL/node_modules/.bin/mmdc" -i "$TMP_SOURCE" -o "$NEW_PREVIEW"
~~~

Use a fresh `.svg` or `.png` path for `NEW_PREVIEW`. Keep the Markdown source in its complete Mermaid fence. The skill's planned export command will check assets and manage replacement.

## Develop and evaluate

Run these from `skills/mermaid-design/` after installing the locked development dependencies.

- `npm test` runs extraction, source, CLI and catalog tests.
- `npm run test:package` copies the skill into a clean directory and verifies an offline, production-only install using the npm cache populated at setup.
- `npm run test:render` uses local Chrome to render the core blueprints and the upstream screenshot templates. Set `PUPPETEER_EXECUTABLE_PATH` to a compatible browser.

See the [support matrix](docs/support.md), [evaluation briefs](evals/briefs.md) and [implementation status](docs/progress.md).
