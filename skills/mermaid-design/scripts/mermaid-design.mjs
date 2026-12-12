#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { parseArgs } from 'node:util';
import { diagnostic } from './lib/diagnostics.mjs';

const help = [
  'Mermaid Design',
  '',
  '  mermaid-design --help',
  '  mermaid-design --version',
  '  mermaid-design doctor [--json]',
  '  mermaid-design check INPUT [--block N] [--json]',
  '',
  'Check UTF-8 Markdown (.md) or Mermaid (.mmd) without writing files.',
  'Markdown checks select all Mermaid fences by default. Block numbers start at 1.',
  'Browser validation and standalone exports are pending.',
  '',
  'Example: mermaid-design check README.md --block 2 --json',
  'Exits: 0 completed (possibly with warnings), 1 content error, 2 usage error, 3 infrastructure error.',
].join('\n');

const [command = '--help', ...args] = process.argv.slice(2);
const json = process.argv.slice(2).includes('--json');
const result = {
  schemaVersion: 1, command, input: null, status: 'passed', verification: 'none',
  blocksFound: null, blocksChecked: [], outputs: [], diagnostics: [],
};

function error(exit, code, message, hint) {
  process.exitCode = Math.max(process.exitCode ?? 0, exit);
  result.diagnostics.push(diagnostic(code, 'error', message, hint));
}

function usage(message, hint = 'Run mermaid-design --help for supported usage.') {
  error(2, 'IO001', message, hint);
}

async function check() {
  const { values, positionals, tokens } = parseArgs({
    args, allowPositionals: true, tokens: true,
    options: { json: { type: 'boolean' }, block: { type: 'string' }, render: { type: 'boolean' } },
  });
  const [input] = positionals;
  result.input = input ?? null;
  const selectedIndex = values.block === undefined ? null : Number(values.block);
  if (positionals.length !== 1) return usage('Provide exactly one input file.');
  if (tokens.filter(token => token.name === 'block').length > 1 ||
      selectedIndex !== null && (!/^[1-9]\d*$/.test(values.block) || !Number.isSafeInteger(selectedIndex))) {
    return usage('Use one positive, 1-based integer for --block.');
  }

  const extension = extname(input).toLowerCase();
  if (extension !== '.mmd' && extension !== '.md') return usage('Input must end in .md or .mmd.');
  if (extension === '.mmd' && selectedIndex !== null) return usage('--block applies to Markdown files.');

  let bytes;
  try {
    bytes = await readFile(input);
  } catch (problem) {
    if (['ENOENT', 'EISDIR', 'ENOTDIR', 'EACCES', 'EPERM'].includes(problem.code)) {
      return usage('Could not read the input file.', 'Check that the path refers to a readable file.');
    }
    return error(3, 'IO002', 'The input could not be read.', 'Check the filesystem and retry.');
  }

  let source;
  try {
    source = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return usage('The input is not valid UTF-8.', 'Open the source with its original encoding and save a UTF-8 copy.');
  }

  let blocks;
  if (extension === '.md') {
    const { readMarkdown } = await import('./lib/markdown.mjs');
    const document = readMarkdown(source);
    blocks = document.blocks;
    result.diagnostics.push(...document.diagnostics);
  } else {
    blocks = [{ index: 1, source, diagnostics: [], location: (line, column) => ({ block: 1, line, column }) }];
  }
  result.blocksFound = blocks.length;
  if (selectedIndex !== null && selectedIndex > blocks.length) {
    return usage('Mermaid block ' + selectedIndex + ' does not exist.', 'Select a block between 1 and the document block count.');
  }

  const selected = selectedIndex === null ? blocks : [blocks[selectedIndex - 1]];
  const { checkSource } = await import('./lib/source.mjs');
  result.blocksChecked = selected.map(block => block.index);
  for (const block of selected) result.diagnostics.push(...checkSource(block));
  if (selected.length) result.verification = 'static';
  if (values.render) {
    error(3, 'RUN001', 'Browser validation is unavailable in this release.',
      'Use a compatible local Mermaid renderer for syntax verification.');
  }
}

async function doctor() {
  parseArgs({ args, options: { json: { type: 'boolean' } } });
  result.versions = { node: process.versions.node };
  result.browserPath = null;
  result.readiness = { authoring: true, static: false, render: false };
  try {
    await import('./lib/markdown.mjs');
    result.readiness.static = true;
  } catch {
    error(3, 'RUN001', 'Static dependencies could not be loaded.', 'Install the skill’s locked dependencies with npm ci.');
  }
  error(3, 'RUN001', 'Browser validation and its smoke test are pending.', 'Use check for static checks.');
}

function emit() {
  if (result.diagnostics.some(issue => issue.severity === 'error')) {
    process.exitCode = Math.max(process.exitCode ?? 0, 1);
    result.status = 'failed';
  } else if (result.diagnostics.length) {
    result.status = 'warning';
  }
  result.diagnostics.sort((left, right) =>
    (left.block ?? 0) - (right.block ?? 0) ||
    (left.line ?? 0) - (right.line ?? 0) ||
    (left.column ?? 0) - (right.column ?? 0) ||
    left.code.localeCompare(right.code));

  if (json) {
    console.log(JSON.stringify(result));
    return;
  }
  console.log([command, result.input, result.status, result.verification + ' verification'].filter(Boolean).join(' · '));
  if (result.blocksFound !== null) {
    console.log('Mermaid blocks found: ' + result.blocksFound + ' · Checked: ' + (result.blocksChecked.join(', ') || 'none'));
  }
  if (result.readiness) {
    console.log('Node ' + result.versions.node + ' · Static checks ' + (result.readiness.static ? 'ready' : 'unavailable'));
  }
  for (const issue of result.diagnostics) {
    const location = [issue.block && 'block ' + issue.block, issue.line && 'line ' + issue.line + ':' + issue.column].filter(Boolean).join(', ');
    console.log([issue.severity, issue.code, location, issue.message, issue.hint].filter(Boolean).join(' · '));
  }
}

try {
  if ((command === '--help' || command === 'help') && !args.length) {
    console.log(help);
  } else if (command === '--version' && !args.length) {
    const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
    console.log(manifest.version);
  } else {
    if (command === 'check') await check();
    else if (command === 'doctor') await doctor();
    else usage('Unknown command or option.');
    emit();
  }
} catch (problem) {
  if (['ERR_PARSE_ARGS_UNKNOWN_OPTION', 'ERR_PARSE_ARGS_INVALID_OPTION_VALUE', 'ERR_PARSE_ARGS_UNEXPECTED_POSITIONAL'].includes(problem.code)) {
    usage(problem.message);
  } else if (problem.code === 'ERR_MODULE_NOT_FOUND') {
    error(3, 'RUN001', 'A static dependency could not be loaded.', 'Install the skill’s locked dependencies with npm ci.');
  } else {
    error(3, 'RUN001', 'The checker could not finish processing the input.', 'Verify the install and report the issue with a minimal example.');
  }
  emit();
}
