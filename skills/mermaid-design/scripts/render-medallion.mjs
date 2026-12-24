#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

const ink = '#2d3142';
const slate = '#4f5d75';
const accent = '#bf4520';
const gap = 16;
const top = 80;
const handoffTrack = 28;
const handoffBend = 14;
const handoffPortOffset = 18;
const badgeHeight = 22;
const tierStyles = [
  { border: slate, header: '#ebedef', body: '#ffffff' },
  { border: ink, header: '#f2f2f3', body: '#ffffff' },
  { border: ink, header: '#f2f2f3', body: '#ffffff' },
  { border: accent, header: '#e9d0c7', body: '#f0e6e2', focal: true },
  { border: slate, header: '#bac6d6', body: '#ececec', dashed: true },
];

function xml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function readFields(lines, id) {
  const pairs = lines[0].includes(' · ')
    ? lines.map(line => {
      const [label, ...value] = line.split(' · ');
      return [label, value.join(' · ')];
    })
    : lines.filter((_, index) => index % 2 === 0).map((label, index) => [label, lines[index * 2 + 1]]);
  return pairs.map(([label, value]) => {
    if (!label || !value) throw new Error(`Each field in ${id} needs a label and a value.`);
    return { label, value };
  });
}

function readMedallion(source) {
  if (!/^[ \t]*%% medallion-tiers[ \t]*\r?$/m.test(source)) {
    throw new Error('Use a Mermaid medallion template marked with %% medallion-tiers.');
  }

  const labels = new Map([...source.matchAll(/^[ \t]+([\w-]+)(?:\(\[|\[|\()"([^"]+)"(?:\]\)|\]|\))/gm)]
    .map(([, id, label]) => [id, label.replace(/`|\*\*/g, '').split(/\r?\n/).map(line => line.trim()).filter(Boolean)]));
  const lines = (id, minimum = 1) => {
    const label = labels.get(id);
    if (!label || label.length < minimum) throw new Error(`Missing medallion label or lines in ${id}.`);
    return label;
  };
  const singleLine = id => lines(id).join(' ');
  const tiers = ['raw', 'anon', 'stage', 'agg', 'archive'].map((id, index) => {
    const detailsId = `${id}_details`;
    const fields = readFields(lines(detailsId), detailsId);
    const [exampleHeading, ...examples] = lines(`${id}_examples`, 2);
    return {
      name: singleLine(`${id}_head`),
      storage: singleLine(`${id}_bucket`),
      fields,
      exampleHeading,
      examples,
      ...tierStyles[index],
    };
  });
  return {
    title: source.match(/^title:[ \t]*([^\r\n]+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ??
      source.match(/^[ \t]*accTitle:[ \t]*([^\r\n]+)$/m)?.[1].trim() ?? 'Medallion',
    tiers,
    handoffs: ['mask_label', 'clean_label', 'aggregate_label', 'lifecycle_label'].map(singleLine),
    methods: [lines('sql', 3), lines('notebook', 3)],
  };
}

function text(label, x, y, style) {
  return `<text x="${x}" y="${y}" class="${style}">${xml(label)}</text>`;
}

function renderMedallion(source) {
  const { title, tiers, handoffs, methods } = readMedallion(source);
  const estimate = (label, fontSize) => [...label].reduce((width, character) =>
    width + (character.codePointAt(0) <= 255 ? 0.7 : 1) * fontSize, 0);
  const tierWidths = tiers.flatMap(tier => [
    estimate(tier.name, 14),
    estimate(tier.storage, 10),
    ...tier.fields.flatMap(field => [estimate(field.label, 11), estimate(field.value, 10)]),
    estimate(tier.exampleHeading, 8),
    ...tier.examples.map(example => estimate(example, 10)),
  ]);
  const methodWidth = Math.max(...methods.flat().map(label => estimate(label, 11))) + 32;
  const badgeWidths = handoffs.map(label => Math.ceil(estimate(label, 10)) + 24);
  const handoffWidth = Math.max(...badgeWidths) + 2 * (handoffBend + handoffPortOffset);
  const cardWidth = Math.ceil(Math.max(176, Math.max(...tierWidths) + 32,
    handoffWidth, 2 * methodWidth / tiers.length));
  const exampleY = 160 + 40 * Math.max(...tiers.map(tier => tier.fields.length));
  const cardHeight = Math.max(380, exampleY + 15 * Math.max(...tiers.map(tier => tier.examples.length)) + 26);
  const columnsWidth = tiers.length * cardWidth + (tiers.length - 1) * gap;
  const footerWidth = (columnsWidth - gap) / methods.length;
  const footerHeight = 60 + 14 * Math.max(...methods.map(method => method.length - 3));
  const width = columnsWidth + 2 * gap;
  const height = top + cardHeight + 2 * gap + footerHeight;
  const left = index => gap + index * (cardWidth + gap);
  const center = index => left(index) + cardWidth / 2;

  const cards = tiers.map((tier, index) => {
    const x = left(index);
    const details = tier.fields.flatMap(({ label, value }, fieldIndex) => [
      text(label, x + 16, top + 99 + 40 * fieldIndex, 'field'),
      text(value, x + 16, top + 114 + 40 * fieldIndex, 'mono'),
    ]);
    return [
      `<g class="tier"${tier.focal ? ' data-focal="true"' : ''}>`,
      `<rect x="${x}" y="${top}" width="${cardWidth}" height="${cardHeight}" rx="6" fill="${tier.body}"/>`,
      `<path d="M${x} ${top + 50} V${top + 6} Q${x} ${top} ${x + 6} ${top} H${x + cardWidth - 6} Q${x + cardWidth} ${top} ${x + cardWidth} ${top + 6} V${top + 50} Z" fill="${tier.header}"/>`,
      `<rect x="${x}" y="${top}" width="${cardWidth}" height="${cardHeight}" rx="6" fill="none" stroke="${tier.border}"${tier.focal ? ' stroke-width="1.6"' : ''}${tier.dashed ? ' stroke-dasharray="5 3"' : ''}/>`,
      text(tier.name, center(index), top + 27, 'tier-title'),
      text(tier.storage, center(index), top + 65, tier.focal ? 'mono centered accent' : 'mono centered'),
      ...details,
      text(tier.exampleHeading, x + 16, top + exampleY, 'tag'),
      ...tier.examples.map((label, row) =>
        text(label, x + 16, top + exampleY + 14 * (row + 1), tier.focal ? 'mono accent' : 'mono')),
      '</g>',
    ];
  });

  const arrows = handoffs.flatMap((label, index) => {
    const from = center(index) + handoffPortOffset;
    const to = center(index + 1) - handoffPortOffset;
    const midpoint = (from + to) / 2;
    const badgeWidth = badgeWidths[index];
    const { focal, dashed } = tiers[index + 1];
    const kind = focal ? 'accent' : 'slate';
    const bendY = handoffTrack + handoffBend;
    const route = [
      `M${from} ${top} V${bendY}`,
      `Q${from} ${handoffTrack} ${from + handoffBend} ${handoffTrack}`,
      `H${to - handoffBend}`,
      `Q${to} ${handoffTrack} ${to} ${bendY} V${top}`,
    ].join(' ');
    return [
      `<path class="handoff" d="${route}" fill="none" stroke="${focal ? accent : slate}" stroke-width="${focal ? 1.6 : 1.4}"${dashed ? ' stroke-dasharray="4 3"' : ''} marker-end="url(#medallion-arrow-${kind})"/>`,
      `<g class="handoff-label"><rect x="${midpoint - badgeWidth / 2}" y="${handoffTrack - badgeHeight / 2}" width="${badgeWidth}" height="${badgeHeight}" rx="${badgeHeight / 2}" fill="${focal ? '#faeae3' : '#f0f1f3'}" stroke="${focal ? accent : '#9c9fab'}"/>`,
      text(label, midpoint, handoffTrack + 3.5, focal ? 'mono centered accent' : 'mono centered'),
      '</g>',
    ];
  });

  const footer = methods.flatMap(([tag, name, ...details], index) => {
    const x = gap + index * (footerWidth + gap);
    const y = top + cardHeight + gap;
    return [
      `<g class="write-method"><rect x="${x}" y="${y}" width="${footerWidth}" height="${footerHeight}" rx="6" fill="#ffffff" stroke="#cdd0d4"/>`,
      text(tag, x + 16, y + 15, 'tag'),
      text(name, x + 16, y + 32, 'field'),
      ...details.map((label, row) => text(label, x + 16, y + 49 + row * 14, 'mono')),
      '</g>',
    ];
  });

  const description = handoffs.map((label, index) =>
    `${tiers[index].name} to ${tiers[index + 1].name} via ${label}`).join('. ');
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="medallion-title medallion-desc">`,
    `<title id="medallion-title">${xml(title)}</title>`,
    `<desc id="medallion-desc">${xml(description)}. Write methods include ${xml(methods.map(method => method[1]).join(' and '))}.</desc>`,
    '<style>',
    `text { fill: ${ink}; font: 11px Arial, sans-serif; }`,
    '.tier-title { font-size: 14px; font-weight: 600; text-anchor: middle; }',
    '.field { font-weight: 600; }',
    `.mono, .tag { fill: ${slate}; font: 10px ui-monospace, monospace; }`,
    '.tag { font-size: 8px; letter-spacing: 0.08em; }',
    '.centered { text-anchor: middle; }',
    `.accent { fill: ${accent}; }`,
    '</style>',
    '<defs>',
    ...[['slate', slate], ['accent', accent]].map(([kind, color]) =>
      `<marker id="medallion-arrow-${kind}" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0 0 8 3 0 6 Z" fill="${color}"/></marker>`),
    '</defs>',
    `<rect width="${width}" height="${height}" fill="#f5f5f5"/>`,
    ...cards.flat(),
    ...arrows,
    ...footer,
    '</svg>',
    '',
  ].join('\n');
}

try {
  const input = process.argv[2];
  if (process.argv.length !== 3 || !input?.endsWith('.mmd')) {
    throw new Error('Usage: node render-medallion.mjs INPUT.mmd > medallion.svg');
  }
  process.stdout.write(renderMedallion(await readFile(input, 'utf8')));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
