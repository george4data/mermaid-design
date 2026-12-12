import assert from 'node:assert/strict';
import test from 'node:test';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';
import { checkSource } from '../../skills/mermaid-design/scripts/lib/source.mjs';

const tick = String.fromCharCode(96);
const fence = tick.repeat(3);
const meta = ['    accTitle: Order submission', '    accDescr: Invalid orders receive 400.'];

test('extracts true CommonMark fences with section, payload and container ranges', () => {
  const source = [
    '---', 'title: Example', '---', '', '# Main section', '',
    fence + tick + 'markdown', fence + 'mermaid', 'flowchart LR', fence, fence + tick, '',
    '<!--', fence + 'mermaid', 'flowchart LR', fence, '-->', '',
    '    ' + fence + 'mermaid', '    flowchart LR', '    ' + fence, '',
    'Inline ' + tick + fence + 'mermaid' + tick + ' is prose.', '',
    '> -   ~~~~ MeRmAiD attrs', '>     flowchart LR', '>       a --> b', '>     ~~~~~', '',
    '2. ' + fence + tick + ' mermaid', '   sequenceDiagram', '   C->>A: POST /orders',
    '   ' + fence + tick, '',
  ].join('\r\n');

  const { blocks, diagnostics } = readMarkdown(source);
  assert.deepEqual(diagnostics, []);
  assert.deepEqual(blocks.map(block => [block.index, block.heading, block.opening.line, block.closing.line, block.opening.marker]), [
    [1, 'Main section', 25, 28, '~~~~'],
    [2, 'Main section', 30, 33, fence + tick],
  ]);
  assert.equal(blocks[0].source, 'flowchart LR\r\n  a --> b');
  assert.deepEqual(blocks[0].prefixes, ['>     ', '>     ']);
  assert.deepEqual(blocks[0].location(2, 3), { block: 1, line: 27, column: 9 });
  assert.equal(source.slice(blocks[0].payloadRange.start, blocks[0].payloadRange.end),
    '>     flowchart LR\r\n>       a --> b\r\n');
  assert.equal(blocks[1].source, 'sequenceDiagram\r\nC->>A: POST /orders');
});

test('reports empty and unclosed fences, including when a container ends', () => {
  const source = ['> ~~~mermaid', '> ~~~', '', '- ' + fence + 'mermaid', '  flowchart LR', '', '# Outside'].join('\n');
  const { blocks } = readMarkdown(source);
  assert.deepEqual(blocks.map(block => block.diagnostics[0]).map(issue => [issue.code, issue.block, issue.line, issue.column]), [
    ['MD002', 1, 1, 3], ['MD002', 2, 4, 3],
  ]);
  assert.equal(blocks[1].closing, null);
});

test('a narrow edit preserves CRLF, surrounding media, other diagrams and final bytes', () => {
  const source = [
    '---', 'title: Orders', '---', '', '![build badge](https://img.shields.io/badge/build-passing-brightgreen)', '',
    '# Overview', fence + 'mermaid', 'flowchart LR', 'A --> B', fence, '',
    '# Replies', '> ~~~~mermaid', '> sequenceDiagram', ...meta.map(line => '> ' + line),
    '>     C->>A: POST /orders', '>     loop Retry after timeout', '>         C->>A: POST /orders', '>     end',
    '>     A-->>C: 400 Bad Request', '> ~~~~~', '', '# Stores', fence + 'mermaid', 'flowchart TB', 'api --> jobs', fence, '',
    '<!-- preserve this -->',
  ].join('\r\n');
  function edit(original) {
    const { blocks } = readMarkdown(original);
    const { start, end } = blocks[1].payloadRange;
    const payload = original.slice(start, end).replace('receive 400', 'receive 422').replace('400 Bad Request', '422 Unprocessable Content');
    return original.slice(0, start) + payload + original.slice(end);
  }
  const result = edit(source);
  const before = readMarkdown(source).blocks[1].payloadRange;
  const after = readMarkdown(result).blocks[1].payloadRange;
  assert.deepEqual(Buffer.from(result.slice(0, after.start)), Buffer.from(source.slice(0, before.start)));
  assert.deepEqual(Buffer.from(result.slice(after.end)), Buffer.from(source.slice(before.end)));
  assert.equal(result, source.replace('receive 400', 'receive 422').replace('400 Bad Request', '422 Unprocessable Content'));
  assert.equal(edit(result), result);
  assert.equal(readMarkdown(result).blocks.length, 3);
  assert.deepEqual(checkSource(readMarkdown(result).blocks[1]), []);
});

test('checks direct, reference, linked and HTML diagram fallbacks while leaving unrelated media alone', () => {
  const source = [
    fence + 'mermaid', 'flowchart LR', 'A --> B', fence, '',
    '![Request diagram](request.png)', '',
    '![Flowchart][reply]', '', '[reply]: ./export.svg', '',
    '[![Thumbnail](small.png)](https://mermaid.ink/img/facts)', '',
    '<svg aria-roledescription="flowchart-v2"><path /></svg>', '',
    '<picture><source srcset="order-diagram.webp"><img src="fallback.png" alt="Order diagram"></picture>', '',
    '![Architecture diagram](data:image/svg+xml;base64,PHN2Zy8+)', '',
    '[Rendered view](./order-diagram.svg)', '',
    '![Build badge](https://img.shields.io/badge/build-diagram-passing-green)', '',
    '![Unlabeled preview](slice.png)', '',
    '<!-- <img alt="Diagram" src="old.svg"> -->',
  ].join('\n');
  const { diagnostics } = readMarkdown(source);
  const strong = diagnostics.filter(issue => issue.code === 'MD001');
  assert.deepEqual(new Set(strong.map(issue => issue.line)), new Set([6, 8, 12, 14, 16, 18, 20]));
  assert.ok(diagnostics.some(issue => issue.code === 'MD003' && issue.line === 24));
  assert.ok(diagnostics.every(issue => ![22, 26].includes(issue.line)));
});
