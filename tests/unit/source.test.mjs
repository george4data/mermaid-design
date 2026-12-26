import assert from 'node:assert/strict';
import test from 'node:test';
import { checkSource } from '../../skills/mermaid-design/scripts/lib/source.mjs';
import { readMarkdown } from '../../skills/mermaid-design/scripts/lib/markdown.mjs';

function check(mermaid) {
  const fence = String.fromCharCode(96).repeat(3);
  const [block] = readMarkdown(fence + 'mermaid\n' + mermaid + '\n' + fence).blocks;
  return checkSource(block);
}

test('counts chained connections, unique nodes, and focal classes across nested groups', () => {
  const mermaid = [
    'flowchart LR',
    '    accTitle: Service handoff',
    '    accDescr: Rejected jobs return to the caller.',
    '    subgraph outer["Outer group"]',
    '        a["Caller"]:::focal --> b --> c --> d --> e --> f --> g',
    '        subgraph inner["Inner group"]',
    '            h-->i-->j-->k-->l-->m',
    '        end',
    '        g --> inner',
    '    end',
    '    m -->|POST /system/order-status| a',
    '    class a,b,c focal',
    '    classDef focal stroke:#bf4520',
    '    %% ignored --> comment',
  ].join('\n');
  const findings = check(mermaid);
  assert.deepEqual(findings.map(issue => issue.code), ['DES001', 'DES001', 'DES001', 'DES001']);
  assert.deepEqual(findings.map(issue => issue.message.match(/\d+/)[0]), ['13', '13', '3', '25']);
  assert.equal(findings.at(-1).line, 12);
  assert.equal(findings.at(-1).column, 11);
});

test('counts implicit lifelines and ignores notes, line literals and comment contents', () => {
  const findings = check([
    'sequenceDiagram',
    '    accTitle: Status',
    '    accDescr {',
    '        Reply follows acceptance.',
    '    }',
    '    participant A as API',
    '    actor B as Client',
    '    A->>+B: POST /orders',
    '    B-->>-C: orderId',
    '    C-xD: System signal',
    '    E-->>F: access_token',
    '    Note over A,F: a note',
    '    %% P->>Q: irrelevant',
  ].join('\n'));
  assert.deepEqual(findings.map(issue => issue.code), ['DES001']);
  assert.match(findings[0].message, /6 sequence participants/);
});

test('detects multiple declarations without using grammar keywords in labels as separators', () => {
  const input = [
    'flowchart TB',
    '    accTitle: Example',
    '    accDescr: A label mentions sequenceDiagram.',
    '    a["sequenceDiagram; graph TB"] --> b',
  ].join('\n');
  assert.deepEqual(check(input), []);
  assert.deepEqual(check(input + '\nsequenceDiagram'), []);
  assert.deepEqual(check(input + '\nsequenceDiagram\n    C->>A: Request').map(issue => [issue.code, issue.severity, issue.line]), [['SRC002', 'error', 6]]);
  assert.deepEqual(check(input + '; flowchart LR').map(issue => [issue.code, issue.severity, issue.line]), [['SRC002', 'error', 5]]);
});

test('flags unverified syntax and suspicious style without treating them as parse errors', () => {
  const findings = check([
    'flowchart LR',
    '    a["<b>Caller</b>"]:::focal --> b',
    '    c & d --> e',
    '    click a "https://example.com"',
  ].join('\n'));
  assert.deepEqual(new Set(findings.map(issue => issue.code)), new Set(['SRC002', 'SRC003', 'SRC004', 'MD003']));
  assert.ok(findings.every(issue => issue.severity === 'warning'));
  assert.deepEqual(check('erDiagram\n    accTitle: Example\n    accDescr: Parent relates to child.\n    Parent ||--o{ Child : has')
    .map(issue => [issue.code, issue.severity]), [['SRC002', 'warning']]);
});

test('accepts formatting in Markdown string labels but flags it in ordinary labels', () => {
  const codes = label => check('flowchart LR\n    accTitle: Example\n    accDescr: One step.\n    a["' + label + '"]').map(issue => issue.code);
  assert.deepEqual(codes('`**Caller**`'), []);
  assert.deepEqual(codes('**Caller**'), ['SRC004']);
});

test('detects confirmed image nodes and counts quoted inline edge labels at their source location', () => {
  const findings = check([
    'flowchart LR',
    '    accTitle: Data transfer',
    '    accDescr: The caller sends a request.',
    '    caller -- "POST /system/order-status" --> api',
    '    badge@{ img: "https://example.com/image.svg", label: "Badge" }',
  ].join('\n'));
  const image = findings.find(issue => issue.code === 'MD001');
  assert.deepEqual([image.line, image.column], [6, 10]);
  const budget = findings.find(issue => issue.code === 'DES001');
  assert.match(budget.message, /25 characters/);
  assert.deepEqual([budget.line, budget.column], [5, 15]);
});
