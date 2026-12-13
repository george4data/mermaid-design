import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';

const gallery = new URL('../../gallery/', import.meta.url);
const galleryBlueprints = new URL('../../gallery/blueprints/', import.meta.url);
const templates = new URL('../../skills/mermaid-design/assets/screenshot-templates/', import.meta.url);
const coreTemplates = new URL('../../skills/mermaid-design/assets/templates/', import.meta.url);

test('the gallery and isolated skill catalog cover the same screenshot templates and core blueprints', async () => {
  const expected = (await readdir(templates)).filter(name => name.endsWith('.mmd')).sort();
  assert.equal(expected.length, 54);
  const found = [];
  for (const entry of await readdir(gallery)) {
    if (!entry.endsWith('.md')) continue;
    const slug = entry.slice(0, -3);
    const file = slug + '.mmd';
    const markdown = await readFile(new URL(entry, gallery), 'utf8');
    const { blocks, diagnostics } = readMarkdown(markdown);
    if (slug === 'high-level') {
      assert.equal(blocks.length, 0, entry);
      assert.deepEqual(diagnostics.map(issue => issue.code), ['MD004'], entry);
      assert.ok(markdown.includes(`](../skills/mermaid-design/assets/screenshot-templates/${file})`), entry);
      assert.match(markdown, /^!\[[^\]]+\]\(previews\/high-level-layout\.svg\)$/m, entry);
      assert.match(await readFile(new URL('previews/high-level-layout.svg', gallery), 'utf8'), /^<svg\b/, entry);
    } else {
      assert.deepEqual(diagnostics, [], entry);
      assert.equal(blocks.length, 1, entry);
      assert.deepEqual(blocks[0].diagnostics, [], entry);
      assert.equal(blocks[0].source + '\n', await readFile(new URL(file, templates), 'utf8'), entry);
    }
    assert.match(markdown, /^## Sample prompt\n\n```text\n[\s\S]+?\n```$/m, entry);
    found.push(file);
  }
  assert.deepEqual(found.sort(), expected);

  const expectedCore = (await readdir(coreTemplates)).filter(name => name.endsWith('.mmd')).sort();
  assert.equal(expectedCore.length, 6);
  const foundCore = [];
  for (const entry of await readdir(galleryBlueprints)) {
    if (!entry.endsWith('.md')) continue;
    const id = entry.slice(0, -3);
    const file = id + '.mmd';
    const markdown = await readFile(new URL(entry, galleryBlueprints), 'utf8');
    const { blocks, diagnostics } = readMarkdown(markdown);
    assert.deepEqual(diagnostics, [], entry);
    assert.equal(blocks.length, 1, entry);
    assert.deepEqual(blocks[0].diagnostics, [], entry);
    assert.equal(blocks[0].source + '\n', await readFile(new URL(file, coreTemplates), 'utf8'), entry);
    assert.match(markdown, /^## Sample prompt\n\n```text\n[\s\S]+?\n```$/m, entry);
    foundCore.push(file);
  }
  assert.deepEqual(foundCore.sort(), expectedCore);

  const catalog = await readFile(new URL('../../skills/mermaid-design/references/screenshot-templates.md', import.meta.url), 'utf8');
  const links = [...catalog.matchAll(/\]\(\.\.\/assets\/screenshot-templates\/([\w-]+\.mmd)\)/g)];
  assert.deepEqual(links.map(match => match[1]).sort(), expected);
});
