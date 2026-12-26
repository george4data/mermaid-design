import { diagnostic } from './diagnostics.mjs';

const flow = /^(?:flowchart|graph)(?:[ \t]+(?:LR|RL|TB|TD|BT))?[ \t]*(?=;|$)/;
const sequence = /^sequenceDiagram[ \t]*(?=;|$)/;
const other = /^(?:(?:architecture-beta|erDiagram|classDiagram(?:-v2)?|stateDiagram(?:-v2)?|gantt|timeline|mindmap|journey|gitGraph|quadrantChart|radar-beta|sankey(?:-beta)?|treemap(?:-beta)?|venn-beta|wardley-beta|kanban|requirementDiagram|xychart(?:-beta)?|block(?:-beta)?|packet(?:-beta)?|swimlane-beta|eventmodeling|ishikawa(?:-beta)?|C4(?:Context|Container|Component|Deployment|Dynamic)|zenuml)[ \t]*|pie(?:[ \t]+showData)?[ \t]*)(?=;|$)/;
const id = '[\\p{L}\\p{N}_](?:[\\p{L}\\p{N}_]|-(?=[\\p{L}\\p{N}_]))*';
const shape = '(\\[\\[.*?\\]\\]|\\[[^\\]]*\\]|\\({1,3}[^)]*\\){1,3}|\\{{1,2}[^}]*\\}{1,2})';
const nodePattern = new RegExp('^(' + id + ')(?:\\s*' + shape + ')?(?::::([-\\w]+))?(?=\\s|[<ox=\\-]|$)', 'u');
const sequenceMessage = new RegExp('^(' + id + ')\\s*<?(?:--?|==)(?:>>?|x|\\)|\\|)[+-]?\\s*(' + id + ')\\s*:', 'u');
const sequenceDeclaration = new RegExp('^(?:participant|actor|create\\s+(?:participant|actor))\\s+(' + id + ')', 'u');
const directEdge = /^(?:[<ox]?-{2,}[>ox]?|<?-\.+-+>?|<?={2,}>?)/;
const labeledEdge = /^(?:--\s+(.+?)\s+-{2,}>|-\.\s+(.+?)\s+\.-+>|==\s+(.+?)\s+={2,}>)/d;

function flowStatements(text, column) {
  const statements = [];
  let start = 0;
  let quote = false;
  let edgeLabel = false;
  let shapeDepth = 0;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (character === '"') quote = !quote;
    if (quote) continue;
    if (character === '|' && shapeDepth === 0) edgeLabel = !edgeLabel;
    if (edgeLabel) continue;
    if ('([{'.includes(character)) shapeDepth++;
    if (')]}'.includes(character) && shapeDepth > 0) shapeDepth--;
    if (shapeDepth) continue;

    if (character === '%' && text[index + 1] === '%') {
      statements.push({ text: text.slice(start, index), column: column + start });
      return statements;
    }
    if (character === ';') {
      statements.push({ text: text.slice(start, index), column: column + start });
      start = index + 1;
    }
  }
  statements.push({ text: text.slice(start), column: column + start });
  return statements;
}

function readFlowChain(content, column, row) {
  const mask = content.replace(/"[^"]*"/g, match => '"' + 'x'.repeat(match.length - 2) + '"');
  const nodes = [];
  const labels = [];
  let position = 0;
  let edges = 0;
  let complete = false;
  let node = nodePattern.exec(mask);
  while (node) {
    nodes.push({ id: node[1], className: node[3], label: node[2] ? content.slice(position, position + node[0].length) : '' });
    position += node[0].length;
    const next = mask.slice(position).trimStart();
    position = mask.length - next.length;
    if (!next) {
      complete = true;
      break;
    }

    const edge = labeledEdge.exec(next) ?? directEdge.exec(next);
    if (!edge) break;
    const inlineRange = edge.indices?.slice(1).find(Boolean);
    if (inlineRange) {
      const [start, end] = inlineRange.map(offset => position + offset);
      labels.push({ value: content.slice(start, end), row, column: column + start });
    }
    position += edge[0].length;
    position += /^\s*/.exec(mask.slice(position))[0].length;
    if (mask[position] === '|') {
      const end = mask.indexOf('|', position + 1);
      if (end === -1) break;
      labels.push({ value: content.slice(position + 1, end), row, column: column + position + 1 });
      position = end + 1;
    }
    position += /^\s*/.exec(mask.slice(position))[0].length;
    node = nodePattern.exec(mask.slice(position));
    if (node) edges++;
  }
  return { nodes, labels, edges, complete };
}

function measureFlow(lines, report) {
  const nodes = new Set();
  const groups = new Set();
  const classes = new Set(['default']);
  const classUses = [];
  const labels = [];
  let edges = 0;
  let uncertain = null;

  for (const entry of lines) {
    for (const statement of flowStatements(entry.text, entry.column)) {
      const content = statement.text.trim();
      if (!content) continue;
      const column = statement.column + statement.text.indexOf(content);
      const location = { row: entry.row, column };
      const use = /^class\s+([\w,\s-]+?)\s+([-\w]+)$/.exec(content);
      const define = /^classDef\s+([-\w,]+)\s+(.*)$/.exec(content);
      const group = /^subgraph\s+([-\w]+)(?:\s*\[|$)/.exec(content);
      if (use) {
        classUses.push({ name: use[2], ids: use[1].split(/\s*,\s*/), location });
      } else if (define) {
        for (const name of define[1].split(',')) classes.add(name);
        if (/\brgba?\(/i.test(define[2])) {
          report('SRC004', 'warning', 'A class uses a comma-delimited color function.',
            'Check Mermaid class syntax or use a compatible hex color.', location);
        }
      } else if (group) {
        groups.add(group[1]);
      } else if (/^(?:direction\s+(?:TB|TD|BT|LR|RL)|end)$/.test(content) || /^(?:style|linkStyle)\s/.test(content)) {
        continue;
      } else if (/^click\s/.test(content)) {
        report('MD003', 'warning', 'Interactive click behavior depends on the renderer.',
          'Check the destination and keep the relationship understandable without interaction.', location);
      } else {
        const chain = readFlowChain(content, column, entry.row);
        if (!chain.complete) {
          uncertain ??= location;
          continue;
        }
        edges += chain.edges;
        labels.push(...chain.labels);
        for (const node of chain.nodes) {
          nodes.add(node.id);
          if (node.className) classUses.push({ name: node.className, ids: [node.id], location });
          // Mermaid renders formatting inside a Markdown string ("`…`"), so only check the rest of the label.
          const label = node.label.replace(/"`[^`]*`"/g, '""');
          if (/<\/?(?:b|strong|em|i|code|br)(?:\s[^>]*)?\/?>|\*\*[^*]+\*\*/i.test(label)) {
            report('SRC004', 'warning', 'A flow label contains formatting that may display literally.',
              'Use plain labels for portable source or inspect the actual display.', location);
          }
        }
      }
    }
  }

  const focal = new Set();
  for (const group of groups) nodes.delete(group);
  for (const use of classUses) {
    if (use.name === 'focal') for (const member of use.ids) if (nodes.has(member)) focal.add(member);
    if (!classes.has(use.name)) {
      report('SRC004', 'warning', 'Class "' + use.name + '" has no local definition.',
        'Check that the target supplies this class or define it in the source.', use.location);
    }
  }
  return { uncertain, labels, budgets: [[nodes.size, 9, 'flow nodes'], [edges, 12, 'flow connections'], [focal.size, 2, 'focal nodes']] };
}

function measureSequence(lines) {
  const participants = new Set();
  let uncertain = null;
  for (const entry of lines) {
    const declare = sequenceDeclaration.exec(entry.text);
    const message = sequenceMessage.exec(entry.text);
    if (message) {
      participants.add(message[1]);
      participants.add(message[2]);
    } else if (declare) {
      participants.add(declare[1]);
    } else if (!/^(?:(?:alt|else|loop|opt|par|and|critical|option|break|rect|box|note|activate|deactivate|destroy|autonumber|links?|properties|details)\b|end$)/i.test(entry.text)) {
      uncertain ??= entry;
    }
    if (entry.text.includes(';')) uncertain ??= entry;
  }
  return { uncertain, labels: [], budgets: [[participants.size, 5, 'sequence participants']] };
}

function diagramLines(source) {
  const rows = source.split(/\r\n|[\r\n]/);
  let start = 0;
  if (rows[0].trim() === '---') {
    const end = rows.findIndex((row, index) => index > 0 && row.trim() === '---');
    if (end > 0) start = end + 1;
  }
  return rows.map((text, index) => ({
    text: text.trim(),
    row: index + 1,
    column: text.length - text.trimStart().length + 1,
  })).slice(start).filter(({ text }) => text && !text.startsWith('%%'));
}

export function checkSource(block) {
  if (block.diagnostics.length) return block.diagnostics;
  const diagnostics = [];
  const lines = diagramLines(block.source);
  const first = lines.shift() ?? { text: '', row: 1, column: 1 };
  first.text = first.text.split('%%', 1)[0].trimEnd();
  function report(code, severity, message, hint, { row, column } = first) {
    diagnostics.push(diagnostic(code, severity, message, hint, block.location(row, column)));
  }

  const declaration = flow.exec(first.text) ?? sequence.exec(first.text) ?? other.exec(first.text);
  if (!first.text || /^[~\x60]{3,}/.test(first.text)) {
    report('SRC002', 'error', 'Expected one complete plain Mermaid diagram.',
      'Provide a declaration and diagram content without surrounding code fences.');
    return diagnostics;
  }
  if (!declaration) {
    report('SRC002', 'warning', 'The declaration is outside the static checker’s supported source patterns.',
      'Check syntax with a compatible Mermaid renderer.');
    return diagnostics;
  }
  const remainder = first.text.slice(declaration[0].length);
  if (remainder) {
    const text = remainder.slice(1).trimStart();
    lines.unshift({ ...first, text, column: first.column + first.text.length - text.length });
  }

  const content = [];
  let title = false;
  let description = false;
  let inDescription = false;
  for (const entry of lines) {
    if (inDescription) {
      const closing = entry.text.indexOf('}');
      description ||= (closing === -1 ? entry.text : entry.text.slice(0, closing)).trim().length > 0;
      inDescription = closing === -1;
    } else if (/^accTitle\s*:/.test(entry.text)) {
      title ||= /^accTitle\s*:\s*\S/.test(entry.text);
    } else if (/^accDescr\s*:/.test(entry.text)) {
      description ||= /^accDescr\s*:\s*\S/.test(entry.text);
    } else if (/^accDescr\s*\{/.test(entry.text)) {
      const body = entry.text.slice(entry.text.indexOf('{') + 1);
      const closing = body.indexOf('}');
      description ||= (closing === -1 ? body : body.slice(0, closing)).trim().length > 0;
      inDescription = closing === -1;
    } else {
      content.push(entry);
    }
  }

  const isFlow = flow.test(first.text);
  const candidates = isFlow ? content.flatMap(entry =>
    flowStatements(entry.text, entry.column).map(statement => ({
      ...entry,
      text: statement.text.trim(),
      column: statement.column + statement.text.length - statement.text.trimStart().length,
    }))) : content;
  const second = candidates.find(({ text }, index) => {
    if (!isFlow) return flow.test(text) || sequence.test(text) || other.test(text);
    if (/^(?:flowchart|graph)\s+(?:LR|RL|TB|TD|BT)$/.test(text)) return true;
    const next = candidates[index + 1]?.text ?? '';
    // Bare grammar keywords can be valid flowchart node IDs.
    return sequence.test(text) && (sequenceDeclaration.test(next) || sequenceMessage.test(next)) ||
      text === 'architecture-beta' && /^(?:group|service|junction)\s+\w/.test(next);
  });
  if (second) {
    report('SRC002', 'error', 'Found another Mermaid declaration in this diagram.',
      'Put each diagram in its own fence or standalone file.', second);
    return diagnostics;
  }
  if (!title || !description || inDescription) {
    const missing = [!title && 'accTitle', (!description || inDescription) && 'a complete accDescr'].filter(Boolean).join(' and ');
    report('SRC003', 'warning', 'Missing ' + missing + '.',
      'Add a concise accessible title and a description of the essential relationships.');
  }
  if (!isFlow && !sequence.test(first.text)) {
    report('SRC002', 'warning', 'Design budgets are unavailable for this grammar.',
      'Review structure manually and check syntax with a compatible Mermaid renderer.');
    return diagnostics;
  }

  if (isFlow && block.markdown) {
    for (const entry of content) {
      const plain = entry.text.replace(/"[^"]*"/g, match => ' '.repeat(match.length));
      const image = /@\s*\{\s*(?:img|image)\s*:/i.exec(plain);
      if (image) {
        report('MD001', 'error', 'This Markdown diagram uses an image node.',
          'Use a standard Mermaid shape and a descriptive label.', { ...entry, column: entry.column + image.index });
      }
    }
  }

  const { uncertain, budgets, labels } = isFlow ? measureFlow(content, report) : measureSequence(content);
  if (uncertain) {
    report('SRC002', 'warning', 'A construct falls outside the static scanner. Counts may be incomplete.',
      'Review the full diagram and verify it with a compatible Mermaid renderer.', uncertain);
  }
  for (const [count, limit, name] of budgets) {
    if (count > limit) {
      report('DES001', 'warning', (uncertain ? 'At least ' : '') + count + ' ' + name + ' exceed the review threshold of ' + limit + '.',
        'Check the intended size and remove only redundant detail.');
    }
  }
  for (const label of labels) {
    const value = label.value.trim().replace(/^"(.*)"$/, '$1');
    const count = Array.from(value).length;
    if (count > 14) {
      report('DES001', 'warning', 'A flow edge label has ' + count + ' characters. The review threshold is 14.',
        'Check fit while preserving required literals.', label);
    }
  }
  return diagnostics;
}
