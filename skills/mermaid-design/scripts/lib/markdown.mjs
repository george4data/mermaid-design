import { fromMarkdown } from 'mdast-util-from-markdown';
import { parse, postprocess, preprocess } from 'micromark';
import { diagnostic } from './diagnostics.mjs';
import { mediaDiagnostics } from './media.mjs';

function* walk(node, heading = null) {
  yield { node, heading };
  for (const child of node.children ?? []) {
    if (child.type === 'heading') heading = headingText(child);
    yield* walk(child, heading);
  }
}

function headingText(node) {
  return node.value ?? node.alt ?? (node.children ?? []).map(headingText).join('');
}

function fencePositions(markdown) {
  const events = postprocess(parse().document().write(preprocess()(markdown, undefined, true)));
  const fences = new Map();
  let current;

  for (const [phase, token, context] of events) {
    if (phase === 'enter') {
      if (token.type === 'codeFenced') current = { opening: null, closing: null, lines: new Map() };
      continue;
    }
    if (!current) continue;
    if (token.type === 'codeFencedFence') {
      const delimiter = {
        line: token.start.line,
        column: token.start.column,
        offset: token.start.offset,
        end: token.end.offset,
        marker: context.sliceSerialize(token).match(/^[~\x60]+/)[0],
      };
      if (current.opening) current.closing = delimiter;
      else current.opening = delimiter;
    } else if (token.type === 'codeFlowValue') {
      current.lines.set(token.start.line, {
        column: token.start.column,
        offset: token.start.offset,
      });
    } else if (token.type === 'codeFenced') {
      fences.set(token.start.offset, current);
      current = null;
    }
  }
  return fences;
}

export function readMarkdown(source) {
  // Mask leading YAML frontmatter while retaining document positions.
  const markdown = source.replace(/^---[ \t]*(?:\r\n|[\r\n])(?=(?:[ \t]*(?:#[^\r\n]*)?(?:\r\n|[\r\n]))*[ \t]*[\w-]+[ \t]*:)[\s\S]*?^(?:---|\.\.\.)[ \t]*(?=\r?$)/m,
    (match, offset) => offset === 0 ? match.replace(/[^\r\n]/g, ' ') : match);
  const nodes = [...walk(fromMarkdown(markdown))];
  const fences = fencePositions(markdown);
  const lineStarts = [0];
  for (const newline of source.matchAll(/\r\n|[\r\n]/g)) lineStarts.push(newline.index + newline[0].length);
  const blocks = [];
  for (const { node, heading } of nodes) {
    if (node.type !== 'code' || node.lang?.toLowerCase() !== 'mermaid') continue;

    const { opening, closing, lines } = fences.get(node.position.start.offset);
    const index = blocks.length + 1;
    const payloadStart = lineStarts[opening.line] ?? source.length;
    const payloadEnd = closing ? lineStarts[closing.line - 1] : Math.max(payloadStart, node.position.end.offset);
    const payloadLines = node.value.split(/\r\n|[\r\n]/);
    const prefixes = payloadLines.map((_, row) => {
      const line = opening.line + row + 1;
      const position = lines.get(line);
      return position ? source.slice(lineStarts[line - 1], position.offset) : null;
    });
    const block = {
      index, heading, opening, closing, source: node.value, markdown: true,
      payloadRange: { start: payloadStart, end: payloadEnd },
      prefixes,
      location(row, column = 1) {
        const line = opening.line + row;
        return { block: index, line, column: (lines.get(line)?.column ?? 1) + column - 1 };
      },
      diagnostics: [],
    };
    if (!closing || !node.value.trim()) {
      block.diagnostics.push(diagnostic(
        'MD002', 'error', !closing ? 'The Mermaid fence is unclosed.' : 'The Mermaid fence is empty.',
        'Use a matching closing fence and include one complete Mermaid diagram.',
        { block: index, line: opening.line, column: opening.column },
      ));
    }
    blocks.push(block);
  }

  const diagnostics = mediaDiagnostics(nodes.map(({ node }) => node), source, lineStarts);
  if (!blocks.length) {
    diagnostics.push(diagnostic('MD004', 'warning', 'No Mermaid blocks found.', 'Use an editable Mermaid fence for each diagram.'));
  }
  return { blocks, diagnostics };
}
