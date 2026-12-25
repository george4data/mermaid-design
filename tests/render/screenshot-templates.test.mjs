import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);
const templates = new URL('assets/screenshot-templates/', skill);
const require = createRequire(new URL('package.json', skill));
const connectorCounts = new Map([
  ['architecture-delta', 8],
  ['data-flow', 4],
  ['event-modeling', 6],
  ['medallion', 4],
  ['process', 7],
  ['requirement-traceability', 8],
  ['swimlane', 6],
]);

test('renders all upstream screenshot templates with the local theme', { timeout: 180000 }, async t => {
  const { default: puppeteer } = await import(pathToFileURL(require.resolve('puppeteer')));
  const { renderMermaid } = await import(pathToFileURL(require.resolve('@mermaid-js/mermaid-cli')));
  const browser = await puppeteer.launch({ headless: true, args: ['--disable-background-networking'] });
  t.after(() => browser.close());
  const inspection = await browser.newPage();
  await inspection.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1 });
  const config = JSON.parse(await readFile(new URL('assets/screenshot-theme.json', skill), 'utf8'));
  const options = { mermaidConfig: config, fontEmbed: false, backgroundColor: '#f5f5f5', viewport: { width: 1280, height: 800 } };
  const files = (await readdir(templates)).filter(name => name.endsWith('.mmd')).sort();
  assert.equal(files.length, 54);
  t.diagnostic(await browser.version());

  for (const file of files) {
    const name = file.slice(0, -4);
    await t.test(name, async () => {
      const source = await readFile(new URL(file, templates), 'utf8');
      const result = await renderMermaid(browser, source, 'svg', { ...options, svgId: name });
      const svg = new TextDecoder().decode(result.data);
      const info = await inspection.evaluate(svgSource => {
        const doc = new DOMParser().parseFromString(svgSource, 'image/svg+xml');
        const root = doc.documentElement;
        return {
          svg: root.localName === 'svg',
          labels: [...root.querySelectorAll('text, foreignObject')].filter(label => label.textContent.trim()).length,
          bounds: root.getAttribute('viewBox')?.trim().split(/\s+/).map(Number),
          error: Boolean(root.querySelector('.error-icon, .error-text')),
        };
      }, svg);
      assert.ok(info.svg);
      assert.ok(info.bounds?.[2] > 0 && info.bounds?.[3] > 0);
      assert.ok(info.labels > 0);
      assert.equal(info.error, false);
      if (name === 'pyramid') {
        assert.doesNotMatch(svg, /&lt;b&gt;/, 'bold tags render as markup with the theme file');
        await inspection.setContent(svg);
        const tiers = await inspection.evaluate(() => ['apex', 'guides', 'essays', 'posts'].map(id => {
          const rect = document.querySelector(`#pyramid-${id} rect.label-container`);
          const width = Number(rect.getAttribute('width'));
          const [left, right] = getComputedStyle(rect).clipPath.match(/[\d.]+(?=%)/g).map(Number).filter((_, i) => i === 0 || i === 1);
          return { bottom: width, top: width * (right - left) / 100 };
        }));
        assert.equal(tiers[0].top, 0, 'the apex comes to a point');
        tiers.slice(1).forEach((tier, index) => assert.ok(Math.abs(tier.top - tiers[index].bottom) < 1, JSON.stringify(tiers)));
      }
      const title = source.match(/^ +accTitle: (.+)$/m)?.[1];
      const description = source.match(/^ +accDescr: (.+)$/m)?.[1];
      if (title && description) {
        assert.equal(result.title, title);
        assert.equal(result.desc, description);
      } else {
        assert.match(source, /^---\ntitle: ".+"\n(?:[\s\S]*?\n)?---\n/);
        assert.match(source, /^ +%% \S/m);
      }

      const connectorCount = connectorCounts.get(name);
      const previewDirectory = process.env.MERMAID_UPSTREAM_PREVIEWS;
      if (connectorCount || previewDirectory || ['fishbone', 'high-level', 'it-state', 'journey', 'venn'].includes(name)) {
        await inspection.setContent(svg);
      }

      if (name === 'high-level') {
        const routes = await inspection.evaluate(() =>
          [...document.querySelectorAll('path.flowchart-link[marker-end]')].map(path => {
            const length = path.getTotalLength();
            const start = path.getPointAtLength(0);
            const end = path.getPointAtLength(length);
            return {
              id: path.dataset.id,
              startX: start.x, startY: start.y, endX: end.x, endY: end.y,
              detour: length - Math.abs(end.x - start.x) - Math.abs(end.y - start.y),
              rounded: path.getAttribute('d').includes('Q'),
            };
          }));
        assert.equal(routes.length, 14);
        const inlets = routes.filter(route => /^inlet[1-4]$/.test(route.id));
        assert.equal(inlets.length, 4);
        assert.ok(inlets.every(inlet => inlet.rounded && inlet.detour < 30), JSON.stringify(inlets));
        assert.ok(inlets.slice(1).every((inlet, i) => inlets[i].endY < inlet.endY));
        const [down, up] = ['L_trino_minio_0', 'L_minio_trino_0'].map(id => routes.find(route => route.id === id));
        assert.ok(down.startY < down.endY && up.startY > up.endY);
        assert.ok(Math.abs(down.startX - down.endX) < 1 && Math.abs(up.startX - up.endX) < 1);
        assert.ok(Math.abs(down.startX - up.startX) > 4, 'Storage arrows share a track');
      }

      if (name === 'high-level' || name === 'it-state') {
        const { count, gap } = await inspection.evaluate(() => {
          const sources = [...document.querySelectorAll('path.flowchart-link')]
            .filter(path => /^(inlet[1-4]|e[1-3])$/.test(path.dataset.id))
            .map(path => Array.from({ length: Math.floor(path.getTotalLength() / 2) + 1 }, (_, i) => path.getPointAtLength(i * 2)));
          let gap = Infinity;
          sources.forEach((points, i) => sources.slice(i + 1).forEach(others => points.forEach(a => others.forEach(b => {
            gap = Math.min(gap, Math.hypot(a.x - b.x, a.y - b.y));
          }))));
          return { count: sources.length, gap };
        });
        assert.equal(count, name === 'high-level' ? 4 : 3);
        assert.ok(gap > 20, `${name} source arrows come within ${gap}px of each other`);
      }

      if (name === 'fishbone') {
        const { bones, stubs } = await inspection.evaluate(() => {
          const lines = [...document.querySelectorAll('svg path.flowchart-link')].map(path => {
            const matrix = path.getScreenCTM();
            const [start, end] = [0, path.getTotalLength()].map(length => path.getPointAtLength(length).matrixTransform(matrix));
            return { x1: start.x, y1: start.y, x2: end.x, y2: end.y, arrow: path.hasAttribute('marker-end') };
          });
          const flat = line => Math.abs(line.y1 - line.y2) < 1;
          const bones = lines.filter(line => !flat(line));
          const stubs = lines.filter(line => flat(line) && !line.arrow).map(stub => Math.min(...bones.map(bone => {
            const at = (stub.y2 - bone.y1) / (bone.y2 - bone.y1);
            return at < 0 || at > 1 ? Infinity : Math.abs(bone.x1 + at * (bone.x2 - bone.x1) - stub.x2);
          })));
          return { bones, stubs };
        });
        assert.equal(bones.length, 5);
        assert.ok(bones.every(bone => bone.x2 > bone.x1), 'bones lean toward the effect');
        assert.equal(stubs.length, 9);
        assert.ok(stubs.every(gap => gap < 4), `causes touch their bone: ${stubs}`);
      }

      if (name === 'journey') {
        const { markerCount, segmentCount, connections, ruleCount, outlinedLabels } = await inspection.evaluate(() => {
          const markers = [...document.querySelectorAll('svg g.node > circle')]
            .map(circle => circle.getBoundingClientRect()).sort((left, right) => left.x - right.x);
          const paths = [...document.querySelectorAll('svg path.flowchart-link')];
          const trend = paths.filter(path => path.classList.contains('edge-thickness-thick'));
          const rules = paths.filter(path => !path.classList.contains('edge-thickness-thick'));
          const endpoints = path => {
            const matrix = path.getScreenCTM();
            return [0, path.getTotalLength()].map(length => path.getPointAtLength(length).matrixTransform(matrix));
          };
          const ends = trend.map(endpoints);
          const touches = (marker, point) => Math.hypot(point.x - (marker.x + marker.width / 2),
            point.y - (marker.y + marker.height / 2)) <= marker.width / 2 + 2;
          const connections = markers.slice(1).map((next, index) => ends.some(([start, end]) =>
            touches(markers[index], start) && touches(next, end)));
          const ruleCount = rules.map(endpoints).filter(([start, end]) => Math.abs(start.y - end.y) < 1).length;
          const outlinedLabels = [...document.querySelectorAll('svg g.node > rect')]
            .filter(rect => getComputedStyle(rect).stroke !== 'none')
            .map(rect => rect.parentElement.textContent.trim()).filter(Boolean);
          return { markerCount: markers.length, segmentCount: ends.length, connections, ruleCount, outlinedLabels };
        });
        assert.equal(markerCount, 5);
        assert.equal(segmentCount, 4);
        assert.deepEqual(connections, [true, true, true, true]);
        assert.equal(ruleCount, 6);
        assert.deepEqual(outlinedLabels, ['NO WARNING AT 80%', 'PRICING PAGE IS 3 CLICKS AWAY']);
      }

      if (name === 'venn') {
        const { setLabels, centerText, centerFill, labelFits } = await inspection.evaluate(() => {
          const setLabels = Object.fromEntries([...document.querySelectorAll('g.venn-circle > text')]
            .map(label => [label.textContent.trim(), getComputedStyle(label).fill]));
          const label = [...document.querySelectorAll('g.venn-intersection > text')]
            .find(element => element.textContent.trim() === 'Shippable');
          const overlap = label.parentElement.querySelector('path');
          const { x, y, width, height } = label.getBBox();
          const corners = [new DOMPoint(x, y), new DOMPoint(x + width, y),
            new DOMPoint(x, y + height), new DOMPoint(x + width, y + height)];
          return {
            setLabels,
            centerText: getComputedStyle(label).fill,
            centerFill: getComputedStyle(overlap).fill,
            labelFits: corners.every(point => overlap.isPointInFill(point)),
          };
        });
        assert.deepEqual(setLabels, {
          Desirable: 'rgb(45, 49, 66)', Feasible: 'rgb(45, 49, 66)', Viable: 'rgb(45, 49, 66)',
        });
        assert.equal(centerText, 'rgb(255, 255, 255)');
        assert.equal(centerFill, 'rgb(45, 49, 66)');
        assert.ok(labelFits, 'Shippable fits inside the dark overlap');
      }

      if (name === 'medallion') {
        const { cards, archiveHeader } = await inspection.evaluate(() => ({
          cards: [...document.querySelectorAll('g.tier > rect, g.tierFocal > rect, g.tierArchive > rect')].map(rect => {
            const { y, width, height } = rect.getBBox();
            return { y, width, height };
          }),
          archiveHeader: getComputedStyle(document.querySelector('g.node.tierHeadArchive > rect')).fill,
        }));
        assert.equal(cards.length, 5);
        for (const dimension of ['y', 'width', 'height']) {
          const values = cards.map(card => card[dimension]);
          assert.ok(Math.max(...values) - Math.min(...values) <= 1, `Uneven medallion ${dimension}: ${values.join(', ')}`);
        }
        assert.equal(archiveHeader, 'rgb(186, 198, 214)');
      }

      if (connectorCount) {
        const { lengths, overlaps } = await inspection.evaluate(() => {
          const root = document.querySelector('svg');
          const paths = [...root.querySelectorAll('path.flowchart-link[marker-end]')];
          const boxes = [...root.querySelectorAll('g.node:not(.outer) > rect')].map(node => node.getBoundingClientRect());
          const labels = [...root.querySelectorAll('g.edgeLabel')].filter(label => label.textContent.trim());
          const overlaps = labels.filter(label => {
            const rect = label.getBoundingClientRect();
            return boxes.some(box => Math.min(box.right, rect.right) - Math.max(box.left, rect.left) > 2 &&
              Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top) > 2);
          }).map(label => label.textContent.trim());
          return { lengths: paths.map(path => path.getTotalLength()), overlaps };
        });
        assert.equal(lengths.length, connectorCount);
        assert.ok(lengths.every(length => length >= 24), `Cramped connectors: ${lengths.join(', ')}`);
        assert.deepEqual(overlaps, []);
      }

      if (name === 'architecture-delta') {
        const { outerFrames, verticalDividers } = await inspection.evaluate(() => {
          const outerFrames = document.querySelectorAll('svg g.node.outer > rect').length;
          const dividers = [...document.querySelectorAll('svg path.flowchart-link:not([marker-end])')];
          const verticalDividers = dividers.filter(path => {
            const matrix = path.getScreenCTM();
            const start = path.getPointAtLength(0).matrixTransform(matrix);
            const end = path.getPointAtLength(path.getTotalLength()).matrixTransform(matrix);
            return Math.abs(start.x - end.x) < 2 && Math.abs(end.y - start.y) > 200;
          }).length;
          return { outerFrames, verticalDividers };
        });
        assert.equal(outerFrames, 1);
        assert.equal(verticalDividers, 2);
      }

      if (previewDirectory) {
        const graphic = await inspection.$('svg');
        const png = await graphic.screenshot();
        await writeFile(join(previewDirectory, name + '.png'), png);
      }
    });
  }
});
