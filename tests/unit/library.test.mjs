import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import test from 'node:test';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';
import { checkSource } from '../../skills/mermaid-design/scripts/lib/source.mjs';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);
const ids = ['data-pipeline', 'decision', 'fan-in', 'process', 'request-response', 'service-topology'];

test('the catalog links to exactly one portable template and a valid worked example per blueprint', async () => {
  const templates = new URL('assets/templates/', skill);
  const guides = new URL('references/blueprints/', skill);
  const catalog = await readFile(new URL('references/blueprints.md', skill), 'utf8');
  assert.deepEqual((await readdir(templates)).sort(), ids.map(id => id + '.mmd'));
  for (const id of ids) {
    assert.ok(catalog.includes('](' + 'blueprints/' + id + '.md)'));
    assert.ok(catalog.includes('](../assets/templates/' + id + '.mmd)'));
    const guide = await readFile(new URL(id + '.md', guides), 'utf8');
    const { blocks } = readMarkdown(guide);
    assert.equal(blocks.length, 1, id);
    assert.deepEqual(checkSource(blocks[0]), [], id);

    const source = await readFile(new URL(id + '.mmd', templates), 'utf8');
    assert.deepEqual(checkSource({ source, diagnostics: [], location: (line, column) => ({ line, column }) }), [], id);
    assert.doesNotMatch(source, /[@{]\s*icon:|https?:|classDef/);
  }
});

test('every relative Markdown resource link resolves inside the portable skill', async () => {
  async function inspect(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.name === 'node_modules') continue;
      const url = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
      if (entry.isDirectory()) {
        await inspect(url);
      } else if (entry.name.endsWith('.md')) {
        const source = await readFile(url, 'utf8');
        for (const [, link] of source.matchAll(/\]\(([^)\s]+)\)/g)) {
          const target = new URL(link, url);
          assert.ok(target.href.startsWith(skill.href), link);
          assert.ok((await stat(target)).isFile(), link);
        }
      }
    }
  }
  await inspect(skill);
});
