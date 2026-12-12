import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';

const gallery = new URL('../../gallery/', import.meta.url);
const templates = new URL('../../skills/mermaid-design/assets/screenshot-templates/', import.meta.url);

test('the gallery and isolated skill catalog cover the same screenshot templates', async () => {
  const found = [];
  const expected = (await readdir(templates)).filter(name => name.endsWith('.mmd')).sort();
  const index = await readFile(new URL('README.md', gallery), 'utf8');
  assert.equal(expected.length, 54);
  for (const entry of await readdir(gallery)) {
    if (!entry.endsWith('.md') || entry === 'README.md') continue;
    const page = new URL(entry, gallery);
    await access(page);
    const { blocks, diagnostics } = readMarkdown(await readFile(page, 'utf8'));
    assert.deepEqual(diagnostics, [], entry);
    for (const block of blocks) {
      const file = block.heading + '.mmd';
      assert.ok(!found.includes(file), file);
      assert.ok(index.includes('(' + entry + '#' + block.heading + ')'), file);
      assert.deepEqual(block.diagnostics, [], file);
      assert.equal(block.source + '\n', await readFile(new URL(file, templates), 'utf8'), file);
      found.push(file);
    }
  }
  assert.deepEqual(found.sort(), expected);
  const catalog = await readFile(new URL('../../skills/mermaid-design/references/screenshot-templates.md', import.meta.url), 'utf8');
  const links = [...catalog.matchAll(/\]\(\.\.\/assets\/screenshot-templates\/([\w-]+\.mmd)\)/g)];
  assert.deepEqual(links.map(match => match[1]).sort(), expected);
});
