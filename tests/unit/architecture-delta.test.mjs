import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);

test('the architecture-delta export draws one outer frame with two vertical dividers and three sections', async t => {
  const script = fileURLToPath(new URL('scripts/render-architecture-delta.mjs', skill));
  const template = await readFile(new URL('assets/screenshot-templates/architecture-delta.mmd', skill), 'utf8');
  const directory = await mkdtemp(join(tmpdir(), 'architecture-delta-export-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = join(directory, 'edited.mmd');
  await writeFile(input, template.replace('Orders API', 'Orders & Billing API'));

  const svg = execFileSync(process.execPath, [script, input], { encoding: 'utf8' });
  const frames = svg.match(/class="outer-frame"/g) ?? [];
  const dividers = [...svg.matchAll(/<line class="section-divider" x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"/g)];

  assert.equal(frames.length, 1);
  assert.equal(dividers.length, 2);
  for (const [, x1, y1, x2, y2] of dividers) {
    assert.equal(x1, x2);
    assert.ok(Number(y2) > Number(y1) + 200);
  }
  assert.ok(Number(dividers[1][1]) > Number(dividers[0][1]));
  assert.equal((svg.match(/class="component"/g) ?? []).length, 10);
  assert.equal((svg.match(/class="edge"/g) ?? []).length, 8);
  assert.equal((svg.match(/class="change-item"/g) ?? []).length, 7);
  assert.match(svg, /Orders &amp; Billing API/);
  assert.match(svg, />Before<\/text>/);
  assert.match(svg, />Changes<\/text>/);
  assert.match(svg, />After<\/text>/);
});
