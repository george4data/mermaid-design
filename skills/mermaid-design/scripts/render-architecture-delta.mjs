#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

const paper = '#f5f5f5';
const ink = '#2d3142';
const slate = '#4f5d75';
const rule = '#bfc0c0';
const ruleHairline = '#dcdee2';
const accent = '#bf4520';
const accentTint = '#faeae3';
const storeFill = '#e9ebf1';

function xml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseNodes(source) {
  const nodes = new Map();
  const pattern = /([\w-]+)(?:\[\("([^"]+)"\)\]|(?:\(\[|\[|\()"([^"]+)"(?:\]\)|\]|\)))/g;
  for (const match of source.matchAll(pattern)) {
    const [, id, cylinderLabel, boxLabel] = match;
    const raw = cylinderLabel ?? boxLabel;
    const lines = raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    nodes.set(id, { id, lines, shape: cylinderLabel !== undefined ? 'cylinder' : 'box' });
  }
  return nodes;
}

function parseClasses(source) {
  const classes = new Map();
  for (const [, ids, name] of source.matchAll(/^[ \t]*class[ \t]+([\w,\s-]+?)[ \t]+([\w-]+)[ \t]*\r?$/gm)) {
    for (const id of ids.split(/\s*,\s*/)) classes.set(id, name);
  }
  return classes;
}

function parseEdges(source) {
  const edges = [];
  const pattern = /^[ \t]*([\w-]+)[ \t]+(--|-\.)[ \t]+"([^"]+)"[ \t]+(-->|\.->)[ \t]+([\w-]+)[ \t]*\r?$/gm;
  for (const [, from, startToken, label, , to] of source.matchAll(pattern)) {
    edges.push({ from, to, label: label.trim(), dashed: startToken === '-.' });
  }
  return edges;
}

function collectChain(startIds, edges, nodes, classes) {
  const outgoing = new Map();
  const incoming = new Set();
  for (const edge of edges) {
    if (!startIds.has(edge.from) && !startIds.has(edge.to)) continue;
    outgoing.set(edge.from, edge);
    incoming.add(edge.to);
  }
  const head = [...startIds].find(id => !incoming.has(id) && outgoing.has(id)) ?? [...startIds][0];
  const items = [];
  const chainEdges = [];
  const visited = new Set();
  let current = head;
  while (current && !visited.has(current)) {
    visited.add(current);
    const node = nodes.get(current);
    if (node) items.push({ ...node, status: classes.get(current) ?? 'plain' });
    const edge = outgoing.get(current);
    if (!edge) break;
    chainEdges.push(edge);
    current = edge.to;
  }
  return { items, edges: chainEdges };
}

function readArchitectureDelta(source) {
  if (!/^[ \t]*%% architecture-delta[ \t]*\r?$/m.test(source)) {
    throw new Error('Use a Mermaid architecture-delta template marked with %% architecture-delta.');
  }
  const nodes = parseNodes(source);
  const classes = parseClasses(source);
  const edges = parseEdges(source);

  const section = id => {
    const node = nodes.get(id);
    if (!node || !node.lines.length) throw new Error(`Missing architecture-delta heading node ${id}.`);
    return { title: node.lines[0], subtitle: node.lines.slice(1).join(' · ') };
  };

  // Partition component chains from the two connected edge subgraphs (Before first, After second).
  const adjacency = new Map();
  for (const edge of edges) {
    if (!adjacency.has(edge.from)) adjacency.set(edge.from, []);
    if (!adjacency.has(edge.to)) adjacency.set(edge.to, []);
    adjacency.get(edge.from).push(edge.to);
    adjacency.get(edge.to).push(edge.from);
  }
  const components = [];
  const seen = new Set();
  for (const edge of edges) {
    for (const id of [edge.from, edge.to]) {
      if (seen.has(id)) continue;
      const group = new Set();
      const queue = [id];
      while (queue.length) {
        const next = queue.shift();
        if (seen.has(next)) continue;
        seen.add(next);
        group.add(next);
        for (const neighbor of adjacency.get(next) ?? []) {
          if (!seen.has(neighbor)) queue.push(neighbor);
        }
      }
      components.push(group);
    }
  }
  if (components.length < 2) {
    throw new Error('Architecture delta requires two connected component chains (Before and After).');
  }

  const before = collectChain(components[0], edges, nodes, classes);
  const after = collectChain(components[1], edges, nodes, classes);

  const changes = [...nodes.values()]
    .filter(node => /^c\d+$/.test(node.id))
    .sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)))
    .map(node => {
      const full = node.lines.join(' ');
      const parts = full.split(' · ');
      if (parts.length >= 3) {
        return {
          number: parts[0],
          kind: parts[1],
          text: parts.slice(2).join(' · '),
          status: classes.get(node.id) ?? 'plain',
        };
      }
      return { number: node.id.slice(1).padStart(2, '0'), kind: 'CHANGE', text: full, status: classes.get(node.id) ?? 'plain' };
    });

  if (!changes.length) {
    throw new Error('Architecture delta requires at least one change entry (c1, c2, ...).');
  }

  const preservedNode = nodes.get('preserved');
  const preserved = preservedNode
    ? { heading: preservedNode.lines[0] ?? 'PRESERVED', detail: preservedNode.lines.slice(1).join(' · ') }
    : null;

  const title = source.match(/^title:[ \t]*([^\r\n]+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ?? 'Architecture delta';
  const desc = [...source.matchAll(/^[ \t]*%%[ \t]+(?!architecture-delta\b)(.+)$/gm)]
    .map(([, text]) => text.trim()).join(' ') || title;

  return {
    title,
    desc,
    headings: {
      before: section('h_before'),
      changes: section('h_changes'),
      after: section('h_after'),
    },
    before,
    after,
    changes,
    preserved,
  };
}

function statusTag(status) {
  switch (status) {
    case 'changed': return '~ CHANGED';
    case 'added': return '+ ADDED';
    case 'removed': return '− REMOVED';
    case 'moved': return '↔ MOVED';
    default: return '= UNCHANGED';
  }
}

function renderCard(item, x, y, width, height) {
  const fill = item.status === 'changed' ? accentTint : item.status === 'store' ? storeFill : '#ffffff';
  const stroke = item.status === 'changed' ? accent : item.status === 'added' ? ink : slate;
  const strokeWidth = item.status === 'changed' || item.status === 'added' ? '1.6' : '1.2';
  const dash = item.status === 'removed' ? ' stroke-dasharray="4 4"' : item.status === 'moved' ? ' stroke-dasharray="1.5 3.5" stroke-linecap="round"' : '';
  const name = item.lines[0] ?? item.id;
  const sub = item.lines.slice(1).join(' · ');

  const parts = [
    `<g class="component" data-id="${xml(item.id)}" data-status="${xml(item.status)}">`,
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${dash}/>`,
  ];
  if (item.status === 'changed') {
    parts.push(`<path d="M ${x + 1.5} ${y + 10} V ${y + height - 10}" fill="none" stroke="${accent}" stroke-width="3"/>`);
  } else if (item.status === 'added') {
    parts.push(`<rect x="${x + 4}" y="${y + 4}" width="${width - 8}" height="${height - 8}" rx="4" fill="none" stroke="${slate}" stroke-width="0.8"/>`);
  }
  parts.push(
    `<text x="${x + 14}" y="${y + 16}" class="eyebrow">${xml(statusTag(item.status))}</text>`,
    `<text x="${x + 14}" y="${y + 37}" class="card-title">${xml(name)}</text>`,
  );
  if (sub) {
    parts.push(`<text x="${x + 14}" y="${y + 53}" class="mono">${xml(sub)}</text>`);
  }
  parts.push('</g>');
  return parts;
}

function renderSnapshot(chain, colX, colWidth, startY, cardWidth, cardHeight, rowGap) {
  const cardX = colX + Math.round((colWidth - cardWidth) / 2);
  const centerX = cardX + Math.round(cardWidth / 2);
  const out = [];

  chain.edges.forEach((edge, index) => {
    const y1 = startY + index * (cardHeight + rowGap) + cardHeight;
    const y2 = y1 + rowGap;
    const midY = Math.round((y1 + y2) / 2);
    const isRewired = /REWIRED/i.test(edge.label);
    const isAdded = /ADDED/i.test(edge.label);
    const dash = isRewired
      ? ' stroke-dasharray="8 3 2 3"'
      : edge.dashed ? ' stroke-dasharray="4 4"' : '';
    const width = isAdded ? '2' : '1.2';
    const labelWidth = Math.max(76, edge.label.length * 6.4 + 14);
    out.push(
      `<path class="edge" d="M ${centerX} ${y1} V ${y2}" fill="none" stroke="${slate}" stroke-width="${width}"${dash} marker-end="url(#delta-arrow)"/>`,
      `<rect x="${centerX + 10}" y="${midY - 8}" width="${Math.ceil(labelWidth)}" height="16" rx="2" fill="${paper}"/>`,
      `<text x="${centerX + 14}" y="${midY + 3}" class="mono">${xml(edge.label)}</text>`,
    );
  });

  chain.items.forEach((item, index) => {
    const y = startY + index * (cardHeight + rowGap);
    out.push(...renderCard(item, cardX, y, cardWidth, cardHeight));
  });

  return out;
}

function renderArchitectureDelta(source) {
  const data = readArchitectureDelta(source);
  const margin = 16;
  const colWidth = 384;
  const width = margin * 2 + colWidth * 3;
  const headerTop = margin + 32;
  const contentTop = margin + 88;
  const cardWidth = 224;
  const cardHeight = 64;
  const rowGap = 36;
  const changeStep = 58;

  const maxCards = Math.max(data.before.items.length, data.after.items.length);
  const snapshotHeight = maxCards * cardHeight + Math.max(0, maxCards - 1) * rowGap;
  const changesHeight = data.changes.length * changeStep + (data.preserved ? 52 : 12);
  const bodyHeight = Math.max(snapshotHeight, changesHeight) + 28;
  const legendTop = contentTop + bodyHeight;
  const frameHeight = (legendTop - margin) + 64;
  const height = frameHeight + margin * 2;

  const div1X = margin + colWidth;
  const div2X = margin + colWidth * 2;
  const colStarts = [margin, div1X, div2X];

  const headers = [data.headings.before, data.headings.changes, data.headings.after].flatMap((heading, index) => {
    const x = colStarts[index] + 24;
    return [
      `<text x="${x}" y="${headerTop}" class="section-title">${xml(heading.title)}</text>`,
      heading.subtitle ? `<text x="${x}" y="${headerTop + 20}" class="section-sub">${xml(heading.subtitle)}</text>` : '',
    ].filter(Boolean);
  });

  const beforeSvg = renderSnapshot(data.before, colStarts[0], colWidth, contentTop, cardWidth, cardHeight, rowGap);
  const afterSvg = renderSnapshot(data.after, colStarts[2], colWidth, contentTop, cardWidth, cardHeight, rowGap);

  const ledgerX = colStarts[1] + 24;
  const ledgerRight = div2X - 24;
  const changesSvg = data.changes.flatMap((item, index) => {
    const y = contentTop + 14 + index * changeStep;
    const isFocal = item.status === 'changed';
    const parts = [
      `<g class="change-item" data-status="${xml(item.status)}">`,
      `<text x="${ledgerX}" y="${y + 2}" class="mono${isFocal ? ' accent' : ''}">${xml(item.number)}</text>`,
      `<text x="${ledgerX + 30}" y="${y}" class="eyebrow${isFocal ? ' accent' : ''}">${xml(item.kind)}</text>`,
      `<text x="${ledgerX + 30}" y="${y + 20}" class="change-text">${xml(item.text)}</text>`,
      '</g>',
    ];
    if (index < data.changes.length - 1) {
      parts.push(`<path d="M ${ledgerX + 30} ${y + 36} H ${ledgerRight}" stroke="${ruleHairline}" stroke-width="1"/>`);
    }
    return parts;
  });

  if (data.preserved) {
    const py = contentTop + data.changes.length * changeStep + 22;
    changesSvg.push(
      `<text x="${ledgerX}" y="${py}" class="eyebrow">${xml(data.preserved.heading)}</text>`,
      `<text x="${ledgerX}" y="${py + 18}" class="section-sub">${xml(data.preserved.detail)}</text>`,
    );
  }

  const legendY = legendTop + 24;
  const legend = [
    `<path d="M ${margin + 24} ${legendTop} H ${width - margin - 24}" stroke="${ruleHairline}" stroke-width="1"/>`,
    `<g class="legend">`,
    `<rect x="${margin + 24}" y="${legendY - 12}" width="20" height="16" rx="3" fill="#ffffff" stroke="${slate}" stroke-width="1.2"/>`,
    `<text x="${margin + 52}" y="${legendY}" class="section-sub">= Unchanged</text>`,
    `<rect x="${margin + 204}" y="${legendY - 12}" width="20" height="16" rx="3" fill="#ffffff" stroke="${ink}" stroke-width="1.4"/>`,
    `<rect x="${margin + 208}" y="${legendY - 8}" width="12" height="8" rx="1" fill="none" stroke="${slate}" stroke-width="0.8"/>`,
    `<text x="${margin + 232}" y="${legendY}" class="section-sub">+ Added</text>`,
    `<rect x="${margin + 364}" y="${legendY - 12}" width="20" height="16" rx="3" fill="#ffffff" stroke="${slate}" stroke-width="1.2" stroke-dasharray="4 4"/>`,
    `<text x="${margin + 392}" y="${legendY}" class="section-sub">− Removed</text>`,
    `<rect x="${margin + 544}" y="${legendY - 12}" width="20" height="16" rx="3" fill="${accentTint}" stroke="${accent}" stroke-width="1.4"/>`,
    `<path d="M ${margin + 545.5} ${legendY - 9} V ${legendY + 1}" stroke="${accent}" stroke-width="3"/>`,
    `<text x="${margin + 572}" y="${legendY}" class="section-sub">~ Changed</text>`,
    `<rect x="${margin + 724}" y="${legendY - 12}" width="20" height="16" rx="3" fill="#ffffff" stroke="${slate}" stroke-width="1.2" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>`,
    `<text x="${margin + 752}" y="${legendY}" class="section-sub">↔ Moved</text>`,
    `<path d="M ${margin + 894} ${legendY - 4} H ${margin + 918}" fill="none" stroke="${slate}" stroke-width="1.2" stroke-dasharray="8 3 2 3" marker-end="url(#delta-arrow)"/>`,
    `<text x="${margin + 926}" y="${legendY}" class="section-sub">⇢ Rewired</text>`,
    `</g>`,
  ];

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="architecture-delta-title architecture-delta-desc">`,
    `<title id="architecture-delta-title">${xml(data.title)}</title>`,
    `<desc id="architecture-delta-desc">${xml(data.desc)}</desc>`,
    '<style>',
    `text { fill: ${ink}; font-family: Arial, sans-serif; }`,
    '.section-title { font-size: 14px; font-weight: 600; }',
    `.section-sub { fill: ${slate}; font-size: 11px; }`,
    '.card-title { font-size: 13px; font-weight: 600; }',
    '.change-text { font-size: 12px; }',
    `.mono { fill: ${slate}; font: 10px ui-monospace, monospace; }`,
    `.eyebrow { fill: ${slate}; font: 8.5px ui-monospace, monospace; letter-spacing: 0.08em; }`,
    `.accent { fill: ${accent}; }`,
    '</style>',
    '<defs>',
    `<marker id="delta-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto" markerUnits="userSpaceOnUse"><polygon points="0 0, 8 3, 0 6" fill="${slate}"/></marker>`,
    '</defs>',
    `<rect width="${width}" height="${height}" fill="${paper}"/>`,
    `<rect class="outer-frame" x="${margin}" y="${margin}" width="${width - margin * 2}" height="${frameHeight}" rx="6" fill="${paper}" stroke="${rule}" stroke-width="1"/>`,
    `<line class="section-divider" x1="${div1X}" y1="${margin + 12}" x2="${div1X}" y2="${legendTop - 12}" stroke="${rule}" stroke-width="1"/>`,
    `<line class="section-divider" x1="${div2X}" y1="${margin + 12}" x2="${div2X}" y2="${legendTop - 12}" stroke="${rule}" stroke-width="1"/>`,
    ...headers,
    ...beforeSvg,
    ...changesSvg,
    ...afterSvg,
    ...legend,
    '</svg>',
    '',
  ].join('\n');
}

try {
  const input = process.argv[2];
  if (process.argv.length !== 3 || !input?.endsWith('.mmd')) {
    throw new Error('Usage: node render-architecture-delta.mjs INPUT.mmd > architecture-delta.svg');
  }
  process.stdout.write(renderArchitectureDelta(await readFile(input, 'utf8')));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
