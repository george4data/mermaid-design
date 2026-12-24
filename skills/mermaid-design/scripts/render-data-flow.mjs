#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

const paper = '#f5f5f5';
const ink = '#2d3142';
const muted = '#4f5d75';
const soft = '#5a6580';
const accent = '#bf4520';
const link = '#2e5aa8';
const chipColors = {
  LS: '#7c8f6f',
  DB: '#5e7a9b',
  TB: '#b8915a',
  FL: '#9c6b50',
};
const chipDescriptions = {
  LS: 'Stream',
  DB: 'Dataset',
  TB: 'Table',
  FL: 'Dashboard',
};

function xml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseNodes(source) {
  const nodes = new Map();
  const pattern = /([\w-]+)(?:\(\["([^"]+)"\]\)|\["([^"]+)"\]|\("([^"]+)"\))/g;
  for (const [, id, stadium, rect, rounded] of source.matchAll(pattern)) {
    const raw = stadium ?? rect ?? rounded;
    nodes.set(id, raw.replace(/`|\*\*/g, '').split(/\r?\n/).map(line => line.trim()).filter(Boolean));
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
  for (const [, from, label, to] of source.matchAll(/^[ \t]*([\w-]+)[ \t]+(?:--[ \t]+"([^"]+)"[ \t]+)?-->[ \t]+([\w-]+)[ \t]*\r?$/gm)) {
    edges.push({ from, to, label: label?.trim() ?? '' });
  }
  return edges;
}

function readCardLabels(nodes, id) {
  const label = nodes.get(id);
  if (label) {
    const [role, title, sub, tool, types] = label;
    const chips = types?.split(/\s*→\s*/) ?? [];
    if (label.length !== 5 || chips.length !== 2 || !chips.every(Boolean)) {
      throw new Error(`Use five lines for ${id}: role, title, data, tool, and input → output types.`);
    }
    const [inChip, outChip] = chips;
    return { role, title, sub, tool, inChip, outChip };
  }

  const body = nodes.get(`${id}_body`) ?? [];
  if (!body.length) throw new Error(`Missing data-flow card body for ${id}.`);
  const heading = nodes.get(`${id}_title`)?.[0];
  const [title, sub = '', ...tool] = heading ? [heading, ...body] : body;
  return {
    role: nodes.get(`${id}_role`)?.[0] ?? '',
    title,
    sub,
    tool: tool.join(' · '),
    inChip: nodes.get(`${id}_in`)?.[0] ?? '',
    outChip: nodes.get(`${id}_out`)?.[0] ?? '',
  };
}

function readDataFlow(source) {
  if (!/^[ \t]*%% data-flow-grid[ \t]*\r?$/m.test(source)) {
    throw new Error('Use a Mermaid data-flow template marked with %% data-flow-grid.');
  }
  const nodes = parseNodes(source);
  const classes = parseClasses(source);
  const edges = parseEdges(source);

  const steps = [...nodes.entries()]
    .filter(([id]) => /^r1c(\d+)$/.test(id) && id !== 'r1c1')
    .sort(([a], [b]) => Number(a.slice(3)) - Number(b.slice(3)))
    .map(([id, lines]) => {
      const col = Number(id.slice(3)) - 2;
      const full = lines.join(' ');
      const [num, ...rest] = full.split(/\s*·\s*/);
      return {
        id,
        col,
        number: rest.length ? num : String(col + 1).padStart(2, '0'),
        label: rest.length ? rest.join(' · ') : full,
        focal: classes.get(id) === 'focalHead',
      };
    });

  const lanes = [...nodes.entries()]
    .filter(([id]) => /^r(\d+)c1$/.test(id) && id !== 'r1c1')
    .sort(([a], [b]) => Number(a.slice(1, -2)) - Number(b.slice(1, -2)))
    .map(([id, lines]) => ({
      id,
      row: Number(id.slice(1, -2)) - 2,
      lines,
    }));

  const groupedIds = [...source.matchAll(/^[ \t]*block:(r\d+c\d+)(?::\d+)?[ \t]*\r?$/gm)]
    .map(([, id]) => id);
  const cards = [];
  for (const id of new Set([...nodes.keys(), ...groupedIds])) {
    const match = /^r(\d+)c(\d+)$/.exec(id);
    if (!match) continue;
    const row = Number(match[1]) - 2;
    const col = Number(match[2]) - 2;
    if (row < 0 || col < 0) continue;
    cards.push({
      id,
      row,
      col,
      ...readCardLabels(nodes, id),
      focal: classes.get(id) === 'focalCard',
    });
  }

  if (!steps.length || !lanes.length || !cards.length) {
    throw new Error('Data flow requires step headers (r1c2..), role lanes (r2c1..), and cards (r2c2..).');
  }

  const title = source.match(/^title:[ \t]*([^\r\n]+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ??
    source.match(/^[ \t]*accTitle:[ \t]*([^\r\n]+)$/m)?.[1].trim() ?? 'Data flow';
  const desc = [...source.matchAll(/^[ \t]*%%[ \t]+(?!(?:data-flow-grid|Space tracks)\b)(.+)$/gm)]
    .map(([, text]) => text.trim()).join(' ') ||
    source.match(/^[ \t]*accDescr:[ \t]*([^\r\n]+)$/m)?.[1].trim() || title;

  return { title, desc, steps, lanes, cards, edges };
}

function renderDataFlow(source) {
  const { title, desc, steps, lanes, cards, edges } = readDataFlow(source);
  const laneLabelWidth = 140;
  const colStep = 112;
  const cardWidth = 100;
  const cardHeight = 64;
  const laneHeight = 80;
  const headerHeight = 36;
  const legendHeight = 80;
  const width = laneLabelWidth + steps.length * colStep + 28;
  const gridBottom = headerHeight + lanes.length * laneHeight;
  const height = gridBottom + legendHeight;

  const cardLeft = col => laneLabelWidth + 6 + col * colStep;
  const cardCenter = col => cardLeft(col) + cardWidth / 2;
  const laneTop = row => headerHeight + row * laneHeight;
  const cardTop = row => laneTop(row) + 8;

  const cardMap = new Map(cards.map(card => [card.id, card]));

  const gridBands = lanes.flatMap((lane, index) => {
    const y = laneTop(index);
    const items = [];
    if (index % 2 === 0) {
      items.push(`<rect x="0" y="${y}" width="${width}" height="${laneHeight}" fill="rgba(45,49,66,0.018)"/>`);
    }
    items.push(`<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="rgba(45,49,66,0.12)" stroke-width="0.8"/>`);
    return items;
  });
  gridBands.push(
    `<line x1="0" y1="${gridBottom}" x2="${width}" y2="${gridBottom}" stroke="rgba(45,49,66,0.12)" stroke-width="0.8"/>`,
    `<line x1="${laneLabelWidth}" y1="${headerHeight}" x2="${laneLabelWidth}" y2="${gridBottom}" stroke="rgba(45,49,66,0.12)" stroke-width="0.8"/>`,
  );

  const stepHeaders = steps.flatMap(step => {
    const cx = cardCenter(step.col);
    const pillFill = step.focal ? 'rgba(191,69,32,0.20)' : 'rgba(45,49,66,0.12)';
    const cls = step.focal ? ' focal-text' : '';
    return [
      `<rect x="${cx - 16}" y="6" width="32" height="16" rx="8" fill="${pillFill}"/>`,
      `<text x="${cx}" y="16.5" class="step-number${cls}">${xml(step.number)}</text>`,
      `<text x="${cx}" y="30" class="step-label${cls}">${xml(step.label)}</text>`,
    ];
  });

  const laneLabels = lanes.flatMap((lane, index) => {
    const midY = laneTop(index) + laneHeight / 2;
    const startY = midY - ((lane.lines.length - 1) * 12) / 2 + 3;
    return lane.lines.map((line, lineIdx) =>
      `<text x="${laneLabelWidth / 2}" y="${startY + lineIdx * 12}" class="lane-label">${xml(line)}</text>`);
  });

  const connectors = edges.flatMap((edge, index) => {
    const src = cardMap.get(edge.from);
    const dst = cardMap.get(edge.to);
    if (!src || !dst) return [];
    const x1 = cardLeft(src.col) + cardWidth;
    const y1 = cardTop(src.row) + cardHeight / 2;
    const crossLane = src.row !== dst.row;
    const isFocal = dst.focal || Boolean(edge.label);
    const isPublished = crossLane && !isFocal && index === edges.length - 1;
    const stroke = isFocal ? accent : isPublished ? link : muted;
    const marker = isFocal ? 'arr-accent' : isPublished ? 'arr-link' : 'arr-muted';
    const sw = isFocal ? ' stroke-width="1.2"' : '';

    if (!crossLane) {
      const x2 = cardLeft(dst.col);
      return [`<path class="connector" d="M${x1} ${y1} H${x2}" fill="none" stroke="${stroke}"${sw} marker-end="url(#${marker})"/>`];
    }

    const x2 = cardCenter(dst.col);
    const y2 = cardTop(dst.row);
    const r = 8;
    const path = `M${x1} ${y1} H${x2 - r} Q${x2} ${y1} ${x2} ${y1 + r} V${y2}`;
    const parts = [
      `<path class="connector elbow" d="${path}" fill="none" stroke="${stroke}"${sw} marker-end="url(#${marker})"/>`,
    ];
    if (edge.label) {
      const labelW = Math.max(48, edge.label.length * 5.2 + 8);
      const labelX = (x1 + x2) / 2;
      parts.push(
        `<rect x="${Math.round(labelX - labelW / 2)}" y="${y1 - 20}" width="${Math.ceil(labelW)}" height="12" rx="2" fill="${paper}"/>`,
        `<text x="${labelX}" y="${y1 - 11}" class="edge-label${isFocal ? ' focal-text' : ''}">${xml(edge.label)}</text>`,
      );
    }
    return parts;
  });

  const cardNodes = cards.flatMap(card => {
    const x = cardLeft(card.col);
    const y = cardTop(card.row);
    const cx = x + cardWidth / 2;
    const fill = card.focal ? 'rgba(191,69,32,0.07)' : paper;
    const stroke = card.focal ? accent : 'rgba(45,49,66,0.25)';
    const sw = card.focal ? ' stroke-width="1.2"' : '';
    const roleFill = card.focal ? 'rgba(191,69,32,0.20)' : 'rgba(45,49,66,0.12)';
    const roleCls = card.focal ? 'role-text focal-text' : 'role-text';
    const inColor = chipColors[card.inChip] ?? muted;
    const outColor = chipColors[card.outChip] ?? muted;
    const parts = [
      `<g class="flow-card" data-id="${xml(card.id)}"${card.focal ? ' data-focal="true"' : ''}>`,
      `<rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="6" fill="${fill}" stroke="${stroke}"${sw}/>`,
    ];
    if (card.role) {
      const rw = Math.max(18, card.role.length * 5 + 6);
      parts.push(
        `<rect x="${x + 4}" y="${y + 4}" width="${rw}" height="10" rx="3" fill="${roleFill}"/>`,
        `<text x="${x + 4 + rw / 2}" y="${y + 11}" class="${roleCls}">${xml(card.role)}</text>`,
      );
    }
    parts.push(`<text x="${cx}" y="${y + 23}" class="node-title">${xml(card.title)}</text>`);
    if (card.sub) parts.push(`<text x="${cx}" y="${y + 35}" class="node-sub">${xml(card.sub)}</text>`);
    if (card.tool) parts.push(`<text x="${cx}" y="${y + 47}" class="node-tool">${xml(card.tool)}</text>`);
    if (card.inChip) {
      parts.push(
        `<rect x="${x + 4}" y="${y + 54}" width="16" height="8" rx="3" fill="${inColor}"/>`,
        `<text x="${x + 12}" y="${y + 60}" class="chip-text">${xml(card.inChip)}</text>`,
      );
    }
    if (card.outChip) {
      parts.push(
        `<rect x="${x + cardWidth - 20}" y="${y + 54}" width="16" height="8" rx="3" fill="${outColor}"/>`,
        `<text x="${x + cardWidth - 12}" y="${y + 60}" class="chip-text">${xml(card.outChip)}</text>`,
      );
    }
    parts.push('</g>');
    return parts;
  });

  const legendStepY = gridBottom + 17;
  const legendDataY = gridBottom + 38;
  const legendFlowY = gridBottom + 60;
  const usedChips = [...new Set(cards.flatMap(card => [card.inChip, card.outChip]).filter(Boolean))];
  const legend = [
    `<text x="164" y="${legendStepY}" class="legend-label">STEPS</text>`,
    ...steps.flatMap((step, i) => {
      const lx = 180 + i * 96;
      const fill = step.focal ? 'rgba(191,69,32,0.20)' : 'rgba(45,49,66,0.12)';
      const cls = step.focal ? 'step-number focal-text' : 'step-number';
      const nice = step.label.charAt(0) + step.label.slice(1).toLowerCase();
      return [
        `<rect x="${lx}" y="${legendStepY - 9}" width="24" height="12" rx="6" fill="${fill}"/>`,
        `<text x="${lx + 12}" y="${legendStepY - 1}" class="${cls}">${xml(step.number)}</text>`,
        `<text x="${lx + 32}" y="${legendStepY}" class="legend-text">${xml(nice)}</text>`,
      ];
    }),
    `<text x="164" y="${legendDataY}" class="legend-label">DATA TYPE</text>`,
    ...usedChips.flatMap((code, i) => {
      const lx = 180 + i * 76;
      return [
        `<rect x="${lx}" y="${legendDataY - 8}" width="16" height="8" rx="3" fill="${chipColors[code] ?? muted}"/>`,
        `<text x="${lx + 8}" y="${legendDataY - 2}" class="chip-text">${xml(code)}</text>`,
        `<text x="${lx + 22}" y="${legendDataY}" class="legend-text">${xml(chipDescriptions[code] ?? code)}</text>`,
      ];
    }),
    `<text x="${180 + usedChips.length * 76 + 16}" y="${legendDataY}" class="legend-text">left chip = input · right chip = output</text>`,
    `<text x="164" y="${legendFlowY}" class="legend-label">FLOW</text>`,
    `<line x1="180" y1="${legendFlowY - 3}" x2="204" y2="${legendFlowY - 3}" stroke="${muted}" marker-end="url(#arr-muted)"/><text x="212" y="${legendFlowY}" class="legend-text">Standard handoff</text>`,
    `<line x1="324" y1="${legendFlowY - 3}" x2="348" y2="${legendFlowY - 3}" stroke="${accent}" stroke-width="1.2" marker-end="url(#arr-accent)"/><text x="356" y="${legendFlowY}" class="legend-text">Focal handoff</text>`,
    `<line x1="460" y1="${legendFlowY - 3}" x2="484" y2="${legendFlowY - 3}" stroke="${link}" marker-end="url(#arr-link)"/><text x="492" y="${legendFlowY}" class="legend-text">Published output</text>`,
  ];

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="data-flow-title data-flow-desc">`,
    `<title id="data-flow-title">${xml(title)}</title>`,
    `<desc id="data-flow-desc">${xml(desc)}</desc>`,
    '<style>',
    '.step-number, .step-label, .lane-label, .role-text, .chip-text, .legend-label, .edge-label { font-family: ui-monospace, monospace; text-anchor: middle; }',
    `.step-number { fill: ${ink}; font-size: 7px; font-weight: 600; }`,
    `.step-label { fill: ${muted}; font-size: 7px; font-weight: 500; letter-spacing: 0.12em; }`,
    `.lane-label { fill: ${muted}; font-size: 8px; font-weight: 500; letter-spacing: 0.14em; }`,
    `.role-text { fill: ${ink}; font-size: 6px; font-weight: 600; }`,
    `.node-title { fill: ${ink}; font: 600 9px Arial, sans-serif; text-anchor: middle; }`,
    `.node-sub { fill: ${muted}; font: 400 6.5px ui-monospace, monospace; text-anchor: middle; }`,
    `.node-tool { fill: ${soft}; font: 400 6.5px ui-monospace, monospace; text-anchor: middle; }`,
    '.chip-text { fill: #ffffff; font-size: 5px; font-weight: 700; }',
    `.edge-label { fill: ${muted}; font-size: 7.5px; letter-spacing: 0.06em; }`,
    `.focal-text { fill: ${accent}; }`,
    `.legend-label { fill: ${muted}; font-size: 7px; font-weight: 500; letter-spacing: 0.12em; text-anchor: end; }`,
    `.legend-text { fill: ${muted}; font: 400 7px Arial, sans-serif; }`,
    '</style>',
    '<defs>',
    '<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="0.8" fill="rgba(45,49,66,0.10)"/></pattern>',
    `<marker id="arr-muted" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="${muted}"/></marker>`,
    `<marker id="arr-accent" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="${accent}"/></marker>`,
    `<marker id="arr-link" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="${link}"/></marker>`,
    '</defs>',
    `<rect width="${width}" height="${height}" fill="${paper}"/>`,
    `<rect width="${width}" height="${height}" fill="url(#dots)"/>`,
    ...gridBands,
    ...stepHeaders,
    ...laneLabels,
    ...connectors,
    ...cardNodes,
    ...legend,
    '</svg>',
    '',
  ].join('\n');
}

try {
  const input = process.argv[2];
  if (process.argv.length !== 3 || !input?.endsWith('.mmd')) {
    throw new Error('Usage: node render-data-flow.mjs INPUT.mmd > data-flow.svg');
  }
  process.stdout.write(renderDataFlow(await readFile(input, 'utf8')));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
