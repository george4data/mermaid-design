import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);

test('the pyramid export builds a pointed apex and connected, widening tiers', () => {
  const script = fileURLToPath(new URL('scripts/render-pyramid.mjs', skill));
  const source = fileURLToPath(new URL('assets/screenshot-templates/pyramid.mmd', skill));
  const svg = execFileSync(process.execPath, [script, source], { encoding: 'utf8' });
  const tiers = [...svg.matchAll(/<polygon points="([^"]+)"/g)].map(([, points]) => points.split(' '));

  assert.equal(tiers.length, 4);
  assert.equal(tiers[0][0], tiers[0][1]);
  const width = points => Number(points[2].split(',')[0]) - Number(points[3].split(',')[0]);
  for (let index = 1; index < tiers.length; index++) {
    assert.equal(tiers[index][0], tiers[index - 1][3]);
    assert.equal(tiers[index][1], tiers[index - 1][2]);
    assert.ok(width(tiers[index]) > width(tiers[index - 1]));
  }
  for (const label of ['Flagship book', 'Every 3–5 years', 'Long-form guides', '4,000+ words', 'Essays', 'Short posts', '~240/yr']) {
    assert.ok(svg.includes(label), label);
  }
});
