import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);

test('the medallion export lays out five tiers with four rounded handoffs', async t => {
  const script = fileURLToPath(new URL('scripts/render-medallion.mjs', skill));
  const template = await readFile(new URL('assets/screenshot-templates/medallion.mmd', skill), 'utf8');
  const directory = await mkdtemp(join(tmpdir(), 'medallion-export-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = join(directory, 'edited.mmd');
  await writeFile(input, template.replace('Trino SQL', 'SQL <batch> & review').replace('MASK IDS', 'MASK KEYS'));
  const svg = execFileSync(process.execPath, [script, input], { encoding: 'utf8' });

  const cards = [...svg.matchAll(/<g class="tier"[^>]*>\n<rect x="(\d+)" y="(\d+)" width="(\d+)"/g)]
    .map(match => match.slice(1).map(Number));
  const routes = [...svg.matchAll(/<path class="handoff" d="([^"]+)"([^>]+)/g)];
  const badges = [...svg.matchAll(/<g class="handoff-label"><rect[^>]+rx="([\d.]+)"/g)];
  assert.equal(cards.length, 5);
  assert.equal(routes.length, 4);
  assert.equal(badges.length, 4);
  assert.ok(badges.every(([, radius]) => Number(radius) > 0));
  assert.equal((svg.match(/class="write-method"/g) ?? []).length, 2);
  routes.forEach(([, path], index) => {
    assert.equal(path.match(/Q/g)?.length, 2);
    const [startX, startY, endX, endY] = path.match(/^M([\d.]+) (\d+) .+ Q([\d.]+) \d+ [\d.]+ \d+ V(\d+)$/)
      .slice(1).map(Number);
    const [sourceLeft, sourceTop, sourceWidth] = cards[index];
    const [targetLeft, targetTop, targetWidth] = cards[index + 1];
    assert.equal(startY, sourceTop);
    assert.equal(endY, targetTop);
    assert.ok(startX > sourceLeft + sourceWidth / 2 && startX < sourceLeft + sourceWidth);
    assert.ok(endX > targetLeft && endX < targetLeft + targetWidth / 2);
  });
  assert.match(routes[2][2], /marker-end="url\(#medallion-arrow-accent\)"/);
  assert.match(routes[3][2], /stroke-dasharray="4 3"/);
  assert.match(svg, /SQL &lt;batch&gt; &amp; review/);
  assert.match(svg, />MASK KEYS<\/text>/);
  assert.match(svg, />Python notebooks on object storage<\/text>/);
});
