import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const tool = fileURLToPath(new URL('../../skills/mermaid-design/scripts/mermaid-design.mjs', import.meta.url));
const fence = String.fromCharCode(96).repeat(3);
const flow = ['flowchart LR', '    accTitle: Handoff', '    accDescr: Intake sends all jobs to processing.', '    intake --> processing'].join('\n');

function cli(cwd, ...args) {
  const result = spawnSync(process.execPath, [tool, ...args], { cwd, encoding: 'utf8', timeout: 10000 });
  assert.ifError(result.error);
  assert.equal(result.stderr, '');
  return result;
}

async function sandbox(t) {
  const directory = await mkdtemp(join(tmpdir(), 'mermaid-design-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('reports every block by default and supports read-only selection from a different directory', async t => {
  const cwd = await sandbox(t);
  const name = 'Orders 東京.md';
  const source = [
    fence + 'mermaid', flow, fence, '',
    fence + 'mermaid', fence, '',
    fence + 'mermaid', flow, fence, '',
    '![Flowchart fallback](old.svg)', '',
  ].join('\r\n');
  await writeFile(join(cwd, name), source);

  const all = cli(cwd, 'check', name, '--json');
  assert.equal(all.status, 1);
  const report = JSON.parse(all.stdout);
  assert.equal(report.schemaVersion, 1);
  assert.equal(report.verification, 'static');
  assert.equal(report.input, name);
  assert.equal(report.blocksFound, 3);
  assert.deepEqual(report.blocksChecked, [1, 2, 3]);
  assert.deepEqual(report.diagnostics.map(issue => [issue.code, issue.block, issue.line]), [['MD001', null, 18], ['MD002', 2, 8]]);

  const selected = cli(cwd, 'check', name, '--block', '3', '--json');
  assert.equal(selected.status, 1);
  assert.deepEqual(JSON.parse(selected.stdout).blocksChecked, [3]);
  assert.deepEqual(JSON.parse(selected.stdout).diagnostics.map(issue => issue.code), ['MD001']);
  assert.deepEqual(await readFile(join(cwd, name)), Buffer.from(source));
});

test('returns distinct results for usage, an empty document, and unavailable rendering', async t => {
  const cwd = await sandbox(t);
  await writeFile(join(cwd, 'sample.mmd'), flow);
  await writeFile(join(cwd, 'empty.md'), '# No diagrams');
  await writeFile(join(cwd, 'invalid.mmd'), Buffer.from([0xff]));

  for (const args of [
    ['sample.mmd', '--block', '1'], ['empty.md', '--block', '1'],
    ['empty.md', '--block', '0'], ['sample.svg'], ['missing.md'], ['invalid.mmd'], ['sample.mmd', '--invalid'],
  ]) {
    const result = cli(cwd, 'check', ...args, '--json');
    assert.equal(result.status, 2, args.join(' '));
    assert.ok(JSON.parse(result.stdout).diagnostics.some(issue => issue.code === 'IO001'));
  }
  const empty = cli(cwd, 'check', 'empty.md', '--json');
  assert.equal(empty.status, 0);
  assert.deepEqual(JSON.parse(empty.stdout).diagnostics.map(issue => issue.code), ['MD004']);
  assert.equal(JSON.parse(empty.stdout).verification, 'none');

  const render = cli(cwd, 'check', 'sample.mmd', '--render', '--json');
  assert.equal(render.status, 3);
  assert.equal(JSON.parse(render.stdout).verification, 'static');
  assert.deepEqual(JSON.parse(render.stdout).diagnostics.map(issue => issue.code), ['RUN001']);
});
