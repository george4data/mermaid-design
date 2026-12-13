#!/usr/bin/env node
import { readFile } from 'node:fs/promises';

const width = 1440;
const height = 696;

// Card bounds are [left, top, width, height]. Connectors meet the card borders.
const cards = {
  web: [28, 92, 180, 88, 'EXT'],
  ftp: [28, 201, 180, 88, 'EXT'],
  db: [28, 310, 180, 88, 'EXT'],
  legacy: [28, 419, 180, 88, 'EXT'],
  nifi: [256, 167, 215, 103, 'COLL'],
  trino: [533, 153, 230, 100, 'VIRT'],
  minio: [533, 311, 230, 103, 'STORE'],
  model: [861, 211, 233, 102, 'ANLZ'],
  dashboards: [1173, 211, 218, 102, 'DASH'],
};

// The middle points are perpendicular bends. The two storage arrows have separate ports.
const routes = {
  'web:nifi': [[208, 136], [228, 136], [228, 190], [256, 190]],
  'ftp:nifi': [[208, 245], [256, 245]],
  'db:nifi': [[208, 354], [288, 354], [288, 270]],
  'legacy:nifi': [[208, 463], [329, 463], [329, 270]],
  'airflow:nifi': [[366, 140], [366, 167]],
  'airflow:trino': [[648, 140], [648, 153]],
  'airflow:model': [[977, 140], [977, 211]],
  'nifi:trino': [[471, 203], [533, 203]],
  'nifi:minio': [[471, 234], [501, 234], [501, 357], [533, 357]],
  'trino:minio': [[632, 253], [632, 311]],
  'minio:trino': [[654, 311], [654, 253]],
  'trino:model': [[763, 203], [817, 203], [817, 245], [861, 245]],
  'minio:model': [[763, 359], [817, 359], [817, 277], [861, 277]],
  'model:dashboards': [[1094, 262], [1173, 262]],
};

const stages = ['sourceStage', 'ingestionStage', 'storageStage', 'modelStage', 'visualizationStage'];
const accentRoutes = new Set(['nifi:minio', 'minio:model']);

function xml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function readArchitecture(source) {
  const labels = new Map();
  for (const [, id, label] of source.matchAll(/^[ \t]*(\w+)(?:\[\/?\(?|\()"([^"]+)"/gm)) {
    labels.set(id, label.replace(/`|\*\*/g, '').split(/\r?\n/).map(line => line.trim()));
  }
  for (const id of [...stages, ...Object.keys(cards), 'airflow', 'identity']) {
    if (!labels.get(id)?.[0]) throw new Error(`Missing high-level template label for ${id}.`);
  }

  const edges = [];
  for (const [, from, arrow, to] of source.matchAll(/^[ \t]*(\w+)[ \t]+(?:\w+@)?(-->|-\.->)[ \t]+(\w+)[ \t]*\r?$/gm)) {
    const route = `${from}:${to}`;
    if (!routes[route]) throw new Error(`No high-level export route for ${from} → ${to}.`);
    edges.push({ route, dashed: arrow === '-.->' });
  }
  if (edges.length !== Object.keys(routes).length || new Set(edges.map(edge => edge.route)).size !== edges.length) {
    throw new Error('The high-level export requires the full set of template connections.');
  }

  const title = source.match(/^\s*accTitle:\s*(.+)$/m)?.[1].trim() ?? 'High-level architecture';
  const description = source.match(/^\s*accDescr:\s*(.+)$/m)?.[1].trim() ?? title;
  return { labels, edges, title, description };
}

function roundedRoute(points, radius = 10) {
  const [startX, startY] = points[0];
  const parts = [`M${startX} ${startY}`];
  for (let index = 1; index < points.length - 1; index++) {
    const [prevX, prevY] = points[index - 1];
    const [x, y] = points[index];
    const [nextX, nextY] = points[index + 1];
    const incoming = Math.abs(x - prevX) + Math.abs(y - prevY);
    const outgoing = Math.abs(nextX - x) + Math.abs(nextY - y);
    const r = Math.min(radius, incoming / 2, outgoing / 2);
    parts.push(
      `L${x - Math.sign(x - prevX) * r} ${y - Math.sign(y - prevY) * r}`,
      `Q${x} ${y} ${x + Math.sign(nextX - x) * r} ${y + Math.sign(nextY - y) * r}`,
    );
  }
  const [x, y] = points.at(-1);
  parts.push(`L${x} ${y}`);
  return parts.join(' ');
}

function renderArchitecture({ labels, edges, title, description }) {
  const ribbon = stages.map((id, index) => {
    const x = 12 + index * 284;
    const left = index ? `${x + 13},34` : `${x},34`;
    return `<polygon points="${x},14 ${x + 264},14 ${x + 278},34 ${x + 264},54 ${x},54 ${left}" fill="${index % 2 ? '#3b455b' : '#2d3142'}"/><text class="stage" x="${x + 135}" y="38">${xml(labels.get(id)[0])}</text>`;
  });

  const connectorPaths = edges.map(({ route, dashed }) => {
    const accent = accentRoutes.has(route);
    return `<path data-route="${route}" class="connector${accent ? ' accent' : ''}${dashed ? ' dashed' : ''}" d="${roundedRoute(routes[route])}" marker-end="url(#${accent ? 'accent-arrow' : 'arrow'})"/>`;
  });

  const componentCards = Object.entries(cards).map(([id, [x, y, w, h, badge]]) => {
    const [name, ...details] = labels.get(id);
    const focal = id === 'minio' ? ' focal' : '';
    return `<g id="${id}" class="card${focal}">
  <rect class="surface" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>
  <rect class="badge-box" x="${x + 11}" y="${y + 10}" width="${badge.length * 8 + 10}" height="18" rx="3"/>
  <text class="badge" x="${x + 16}" y="${y + 23}">${badge}</text>
  <text class="heading" x="${x + w / 2}" y="${y + h / 2 + 7}">${xml(name)}</text>
  <text class="detail" x="${x + w / 2}" y="${y + h / 2 + 28}">${xml(details.join(' · '))}</text>
</g>`;
  });

  const band = (id, x, y, w, h) => {
    const [name, ...details] = labels.get(id);
    return `<g id="${id}"><rect class="band" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text class="heading" x="${x + w / 2}" y="${y + 24}">${xml(name)}</text><text class="detail" x="${x + w / 2}" y="${y + 44}">${xml(details.join(' · '))}</text></g>`;
  };

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">`,
    `<title id="title">${xml(title)}</title>`,
    `<desc id="description">${xml(description)}</desc>`,
    `<style>
  text { fill: #2d3142; font-family: Arial, sans-serif; }
  .heading { font-size: 17px; font-weight: 700; text-anchor: middle; }
  .stage,.detail,.badge,.section { font-family: ui-monospace, monospace; }
  .stage { fill: #fff; font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-anchor: middle; }
  .detail { fill: #4f5d75; font-size: 12px; text-anchor: middle; }
  .section { fill: #4f5d75; font-size: 11px; letter-spacing: 1.5px; }
  .badge { fill: #4f5d75; font-size: 10px; letter-spacing: .7px; }
  .badge-box { fill: #fff; stroke: #cbd0d8; }
  .surface { fill: #fff; stroke: #bfc0c0; stroke-width: 1.2; }
  .focal .surface,.focal .badge-box { fill: #faeae3; stroke: #bf4520; }
  .focal .heading,.focal .badge { fill: #bf4520; }
  .band { fill: #e8e9ed; stroke: #c7c9d0; }
  .boundary { fill: #ececef; stroke: #bfc0c0; }
  .external { fill: #f0f0f2; stroke: #bfc0c0; stroke-dasharray: 5 4; }
  .connector { fill: none; stroke: #4f5d75; stroke-width: 1.35; stroke-linejoin: round; }
  .accent { stroke: #bf4520; stroke-width: 1.8; }
  .dashed { stroke-dasharray: 5 4; }
  .legend { fill: #4f5d75; font-size: 12px; }
</style>`,
    `<defs>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".7" fill="#c5c9d1"/></pattern>
  <marker id="arrow" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 8 4 0 8Z" fill="#4f5d75"/></marker>
  <marker id="accent-arrow" markerWidth="9" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 9 4.5 0 9Z" fill="#bf4520"/></marker>
</defs>`,
    `<rect width="${width}" height="${height}" fill="#f5f5f5"/>`,
    '<rect class="external" x="16" y="66" width="221" height="464" rx="10"/>',
    '<rect class="boundary" x="248" y="66" width="1176" height="464" rx="10"/>',
    `<rect width="${width}" height="${height}" fill="url(#dots)" opacity=".44"/>`,
    ...ribbon,
    '<text class="section" x="126" y="83" text-anchor="middle">EXTERNAL SOURCES</text>',
    '<text class="section" x="270" y="509">KUBERNETES</text>',
    band('airflow', 264, 80, 1144, 60),
    band('identity', 16, 546, 1408, 58),
    ...componentCards,
    ...connectorPaths,
    '<path d="M28 620H1412" stroke="#dcdee2"/>',
    '<text class="section" x="52" y="645">LEGEND</text>',
    '<rect class="external" x="52" y="655" width="24" height="13" rx="3"/><text class="legend" x="85" y="666">External source boundary</text>',
    '<rect class="boundary" x="334" y="655" width="24" height="13" rx="3"/><text class="legend" x="367" y="666">Kubernetes boundary</text>',
    '<path class="connector accent" d="M611 661H640" marker-end="url(#accent-arrow)"/><text class="legend" x="650" y="666">Primary path through MinIO</text>',
    '<path class="connector dashed" d="M954 661H983" marker-end="url(#arrow)"/><text class="legend" x="993" y="666">Orchestration trigger or storage return</text>',
    '</svg>',
    '',
  ].join('\n');
}

try {
  const input = process.argv[2];
  if (process.argv.length !== 3 || !input?.endsWith('.mmd')) {
    throw new Error('Usage: node render-high-level.mjs INPUT.mmd > high-level.svg');
  }
  process.stdout.write(renderArchitecture(readArchitecture(await readFile(input, 'utf8'))));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
