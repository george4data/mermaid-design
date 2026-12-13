import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../../', import.meta.url);

async function readJson(relativePath) {
  return JSON.parse(await readFile(new URL(relativePath, root), 'utf8'));
}

test('cross-agent plugin and marketplace manifests are valid and share consistent metadata', async () => {
  const pkg = await readJson('skills/mermaid-design/package.json');
  const agy = await readJson('plugin.json');
  const claude = await readJson('.claude-plugin/plugin.json');
  const claudeMarketplace = await readJson('.claude-plugin/marketplace.json');
  const codex = await readJson('.codex-plugin/plugin.json');
  const codexMarketplace = await readJson('.agents/plugins/marketplace.json');
  const skillMd = await readFile(new URL('skills/mermaid-design/SKILL.md', root), 'utf8');

  await access(new URL('LICENSE', root));
  await access(new URL(agy.logo, root));

  for (const manifest of [agy, claude, codex]) {
    assert.equal(manifest.name, pkg.name);
    assert.equal(manifest.version, pkg.version);
    assert.ok(manifest.description.length > 20);
  }

  assert.equal(claudeMarketplace.name, pkg.name);
  assert.equal(claudeMarketplace.plugins[0].name, pkg.name);
  assert.equal(claudeMarketplace.plugins[0].source, './');
  assert.equal(claudeMarketplace.plugins[0].version, pkg.version);

  assert.equal(codexMarketplace.name, pkg.name);
  assert.equal(codexMarketplace.plugins[0].name, pkg.name);
  assert.deepEqual(codexMarketplace.plugins[0].source, { source: 'local', path: './' });

  assert.match(skillMd, /^name:\s*mermaid-design$/m);
  assert.match(skillMd, /^license:\s*MIT$/m);
  assert.match(skillMd, new RegExp(`^\\s+version:\\s*"${pkg.version.replace(/\./g, '\\.')}"$`, 'm'));
});
