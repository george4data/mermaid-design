import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);

test('the data-flow export renders a dotted grid, rounded cards with role badges, and 90-degree elbow arrows', async t => {
  const script = fileURLToPath(new URL('scripts/render-data-flow.mjs', skill));
  const template = await readFile(new URL('assets/screenshot-templates/data-flow.mmd', skill), 'utf8');
  const directory = await mkdtemp(join(tmpdir(), 'data-flow-export-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = join(directory, 'edited.mmd');
  await writeFile(input, template.replace('Capture Events', 'Capture & Validate'));

  const svg = execFileSync(process.execPath, [script, input], { encoding: 'utf8' });
  const cards = svg.match(/class="flow-card"/g) ?? [];
  const elbows = [...svg.matchAll(/<path class="connector elbow" d="([^"]+)"/g)];

  assert.equal(cards.length, 5);
  assert.equal(elbows.length, 2);
  for (const [, path] of elbows) {
    assert.match(path, /^M[\d.]+ [\d.]+ H[\d.]+ Q[\d.]+ [\d.]+ [\d.]+ [\d.]+ V[\d.]+$/);
  }
  assert.match(svg, /id="dots"/);
  assert.match(svg, />ENG<\/text>/);
  assert.match(svg, />SCI<\/text>/);
  assert.match(svg, />ANL<\/text>/);
  assert.match(svg, />Capture &amp; Validate<\/text>/);
  assert.match(svg, />RAW TABLE<\/text>/);
});
