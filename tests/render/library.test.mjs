import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);
const require = createRequire(new URL('package.json', skill));

test('renders the portable library on the pinned stack', { timeout: 120000 }, async t => {
  const { default: puppeteer } = await import(pathToFileURL(require.resolve('puppeteer')));
  const { renderMermaid } = await import(pathToFileURL(require.resolve('@mermaid-js/mermaid-cli')));
  const browser = await puppeteer.launch({ headless: true, args: ['--disable-background-networking'] });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const templates = new URL('assets/templates/', skill);
  const files = (await readdir(templates)).filter(name => name.endsWith('.mmd')).sort();
  const config = {
    mermaidConfig: { theme: 'default', securityLevel: 'strict', htmlLabels: false },
    fontEmbed: false,
    viewport: { width: 960, height: 600, deviceScaleFactor: 1 },
  };
  t.diagnostic(await browser.version());

  for (const file of files) {
    const id = file.replace(/\.mmd$/, '');
    const guide = await readFile(new URL('references/blueprints/' + id + '.md', skill), 'utf8');
    const template = await readFile(new URL(file, templates), 'utf8');
    const example = readMarkdown(guide).blocks[0].source;
    for (const [variant, source] of [['template', template], ['example', example]]) {
      await t.test(id + ' ' + variant, async () => {
        const slug = id + '-' + variant;
        const output = await renderMermaid(browser, source, 'svg', { ...config, svgId: slug });
        const svg = new TextDecoder().decode(output.data);
        const structure = await page.evaluate(value => {
          const doc = new DOMParser().parseFromString(value, 'image/svg+xml');
          const root = doc.documentElement;
          const reference = key => {
            const target = doc.getElementById(root.getAttribute(key));
            return target?.textContent ?? null;
          };
          return {
            svg: root.localName === 'svg',
            bounds: root.getAttribute('viewBox')?.trim().split(/\s+/).map(Number),
            title: reference('aria-labelledby'),
            description: reference('aria-describedby'),
            labels: Array.from(root.querySelectorAll('text'), node => node.textContent.trim()),
            foreignObjects: root.querySelectorAll('foreignObject').length,
          };
        }, svg);
        assert.ok(structure.svg);
        assert.ok(structure.bounds[2] > 0 && structure.bounds[3] > 0);
        assert.equal(structure.title, source.match(/^ +accTitle: (.+)$/m)[1]);
        assert.equal(structure.description, source.match(/^ +accDescr: (.+)$/m)[1]);
        assert.ok(structure.labels.some(Boolean));
        assert.equal(structure.foreignObjects, 0);
        if (id === 'request-response' && variant === 'template') {
          assert.ok(structure.labels.includes('GET /session'));
          assert.ok(structure.labels.includes('Read sessionId'));
          assert.ok(structure.labels.includes('401 Unauthorized'));
        }
        if (process.env.MERMAID_TEST_PREVIEWS) {
          await page.setContent(svg);
          await page.locator('svg').wait();
          const preview = await page.$('svg');
          const png = await preview.screenshot();
          await writeFile(join(process.env.MERMAID_TEST_PREVIEWS, slug + '.png'), png, { flag: 'wx' });
        }
      });
    }
  }
});
