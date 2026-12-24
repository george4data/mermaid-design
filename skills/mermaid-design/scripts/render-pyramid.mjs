#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

function xml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function readTiers(source) {
  if (!/^[ \t]*%% pyramid-tiers[ \t]*\r?$/m.test(source)) {
    throw new Error('Use a Mermaid pyramid template marked with %% pyramid-tiers.');
  }
  const cells = [...source.matchAll(/(?:^|[ \t])([\w-]+)\[\/?"([^"]+)"\\?\](?::(\d+))?/gm)].map(([, id, label, span]) => ({
    id,
    lines: label.split(/\r?\n|<br[ \t]*\/?>/).map(line => line.replace(/<\/?\w+>/g, '').trim()).filter(Boolean),
    span: Number(span ?? 1),
  }));
  // Cells named axis… label the side arrow, and <tier>Note cells sit beside their tier.
  const tiers = cells.filter(({ id }) => !/^axis|Note$/.test(id)).map(tier => ({
    ...tier, note: cells.find(({ id }) => id === tier.id + 'Note')?.lines.join(' '),
  }));
  if (tiers.length < 2 || tiers.some((tier, index) =>
    !tier.lines.length || !(tier.span > (tiers[index - 1]?.span ?? 0)))) {
    throw new Error('Use at least two labeled tiers with increasing column spans, ordered from apex to base.');
  }
  return tiers;
}

function renderPyramid(source) {
  const tiers = readTiers(source);
  const title = source.match(/^title:[ \t]*([^\r\n]+)$/m)?.[1].trim().replace(/^"(.*)"$/, '$1') ?? 'Pyramid';
  const lineHeight = 21;
  const margin = 18;
  const tierHeight = 100 + Math.max(...tiers.map(tier => tier.lines.length)) * lineHeight;
  const height = tierHeight * tiers.length;
  const contents = tiers.map((tier, index) => {
    const bottom = (index + 1) * tierHeight;
    const lineSpan = (tier.lines.length - 1) * lineHeight;
    const firstBaseline = index === 0
      ? bottom - 18 - lineSpan
      : bottom - tierHeight / 2 - lineSpan / 2 + 5;
    return tier.lines.map((text, row) => ({
      text, heading: row === 0, size: row === 0 ? 16 : 13, y: firstBaseline + row * lineHeight,
    }));
  });
  const minimumWidths = contents.flat().map(line => {
    const textWidth = [...line.text].reduce((width, character) =>
      width + (character.codePointAt(0) <= 255 ? 0.7 : 1) * line.size, 0);
    return (textWidth + 36) * height / (line.y - line.size);
  });
  const base = Math.ceil(Math.max(520, ...minimumWidths));
  const noteWidth = Math.max(0, ...tiers.map(tier => (tier.note?.length ?? 0) * 9 + (tier.note ? 14 : 0)));
  const width = base + 2 * (margin + noteWidth);
  const center = width / 2;
  const drawing = contents.map((lines, index) => {
    const topHalf = base * index / (2 * tiers.length);
    const bottomHalf = base * (index + 1) / (2 * tiers.length);
    const top = margin + index * tierHeight;
    const bottom = top + tierHeight;
    const points = [
      [center - topHalf, top], [center + topHalf, top],
      [center + bottomHalf, bottom], [center - bottomHalf, bottom],
    ].map(point => point.join(',')).join(' ');
    const fill = index === 0 ? '#faeae3' : ['#e9ebef', '#f0f0f1', '#f5f5f5'][(index - 1) % 3];
    const stroke = index === 0 ? '#bf4520' : '#9c9fab';
    const labels = lines.map(line =>
      '    <text x="' + center + '" y="' + (line.y + margin) + '" font-size="' + line.size +
      '" font-weight="' + (line.heading ? '600' : '400') + '">' + xml(line.text) + '</text>');
    if (tiers[index].note) {
      labels.push('    <text x="' + (center + bottomHalf + 14) + '" y="' + (top + tierHeight / 2 + 5) +
        '" font-size="13" text-anchor="start" fill="' + (index === 0 ? '#bf4520' : '#4f5d75') + '">' + xml(tiers[index].note) + '</text>');
    }
    return ['    <polygon points="' + points + '" fill="' + fill + '" stroke="' + stroke + '"/>', ...labels];
  }).flat();

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + ' ' + (height + 2 * margin) +
      '" role="img" aria-labelledby="pyramid-title pyramid-desc">',
    '  <title id="pyramid-title">' + xml(title) + '</title>',
    '  <desc id="pyramid-desc">' + xml('From apex to base. ' + tiers.map(tier => [...tier.lines, tier.note].filter(Boolean).join(', ')).join('. ') + '.') + '</desc>',
    '  <g fill="#2d3142" font-family="Arial, sans-serif" text-anchor="middle">',
    ...drawing,
    '  </g>',
    '</svg>',
    '',
  ].join('\n');
}

try {
  const input = process.argv[2];
  if (process.argv.length !== 3 || !input.endsWith('.mmd')) {
    throw new Error('Usage: node render-pyramid.mjs INPUT.mmd > pyramid.svg');
  }
  process.stdout.write(renderPyramid(await readFile(input, 'utf8')));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
