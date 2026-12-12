import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const skill = new URL('../../skills/mermaid-design/', import.meta.url);

test('an isolated copy supports text-only use and the locked static install', async t => {
  const root = await mkdtemp(join(tmpdir(), 'mermaid-design-isolated-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const isolated = join(root, 'Installed Skill');
  const project = join(root, 'Example Project');
  await mkdir(isolated);
  await mkdir(project);
  for (const name of ['SKILL.md', 'assets', 'references', 'scripts', 'package.json', 'package-lock.json']) {
    await cp(new URL(name, skill), join(isolated, name), { recursive: true });
  }
  const cli = join(isolated, 'scripts', 'mermaid-design.mjs');
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { cwd: project, encoding: 'utf8', timeout: 10000 });
  const help = run('--help');
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /check INPUT/);
  assert.match(run('--version').stdout, /^\d+\.\d+\.\d+\n$/);
  assert.equal((await readdir(join(isolated, 'assets', 'templates'))).length, 6);

  const installed = spawnSync('npm', ['ci', '--omit=dev', '--ignore-scripts', '--offline', '--no-audit', '--no-fund'], {
    cwd: isolated, encoding: 'utf8', timeout: 60000,
  });
  assert.equal(installed.status, 0, installed.error?.message ?? installed.stderr);
  const name = 'new order.mmd';
  await writeFile(join(project, name), [
    'flowchart LR', '    accTitle: Order handoff', '    accDescr: Intake sends the order to a worker.', '    intake --> worker',
  ].join('\n'));

  const check = run('check', name, '--json');
  assert.equal(check.status, 0, check.stderr || check.stdout);
  assert.deepEqual(JSON.parse(check.stdout).blocksChecked, [1]);
  const doctor = run('doctor', '--json');
  assert.equal(doctor.status, 3, doctor.stderr);
  assert.deepEqual(JSON.parse(doctor.stdout).readiness, { authoring: true, static: true, render: false });
  assert.deepEqual(await readdir(project), [name]);
  assert.ok(!((await readdir(join(isolated, 'node_modules'))).includes('puppeteer')));
  assert.ok(!isolated.startsWith(fileURLToPath(new URL('../../', import.meta.url))));
});
