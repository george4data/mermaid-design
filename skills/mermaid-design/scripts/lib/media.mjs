import { diagnostic } from './diagnostics.mjs';

const renderer = /^(?:https?:)?\/\/(?:[^/]+\.)?mermaid\.ink(?:[/:?#]|$)|^(?:https?:)?\/\/(?:[^/]+\.)?kroki\.io\/mermaid(?:[/?#]|$)/i;
const artwork = /(?:^|[\/_-])(?:badge|badges|logo|avatar|icon)(?=[./_?#-]|$)/i;
const diagramFile = /(?:^|[\/_-])(?:diagram|mermaid)(?=[./_?#-]|$)|\.mmd\.(?:svg|png)(?:[?#]|$)/i;
const diagramLabel = /\b(?:mermaid|diagram|flowchart)\b/i;

function classify({ url = '', description = '', isMedia, explicit = false }) {
  if (explicit || renderer.test(url)) return 'confirmed';
  if (/^(?:https?:)?\/\/(?:img\.shields\.io|badgen\.net)\//i.test(url)) return null;
  const linkedGraphic = /\.(?:svg|png|jpe?g|gif|webp)(?:[?#]|$)/i.test(url);
  if ((isMedia || linkedGraphic) && (diagramFile.test(url) ||
      diagramLabel.test(description) && !/\bscreenshot\b/i.test(description))) {
    return 'confirmed';
  }
  if (!isMedia || artwork.test(url) || /\b(?:badge|logo|avatar|screenshot)\b/i.test(description)) {
    return null;
  }
  return 'uncertain';
}

function htmlElements(value) {
  // HTML is inspected as inert text. Mask comments to keep offsets stable.
  const visible = value.replace(/<!--[\s\S]*?(?:-->|$)/g, match => match.replace(/[^\r\n]/g, ' '));
  const candidates = [];
  const tags = /<(svg|img|picture|source|object|embed|iframe|a|pre|div)\b((?:"[^"]*"|'[^']*'|[^"'<>])*)>/gi;
  for (const match of visible.matchAll(tags)) {
    const [, tag, attributes] = match;
    const fields = new Map();
    const attribute = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g;
    for (const [, name, quoted, single, bare] of attributes.matchAll(attribute)) {
      fields.set(name.toLowerCase(), quoted ?? single ?? bare ?? '');
    }
    const name = tag.toLowerCase();
    const explicit = fields.has('data-mermaid') || /\bmermaid\b/i.test(fields.get('class') ?? '') ||
      /^(?:flowchart|sequence|architecture)(?:-v\d+)?$/i.test(fields.get('aria-roledescription') ?? '');
    if (!explicit && ['pre', 'div'].includes(name)) continue;
    const title = name === 'svg'
      ? /^\s*<title\b[^>]*>([^<]*)/i.exec(visible.slice(match.index + match[0].length))?.[1]
      : '';
    candidates.push({
      offset: match.index,
      url: fields.get('src') ?? fields.get('srcset') ?? fields.get('href') ?? fields.get('data') ?? '',
      description: [fields.get('alt'), fields.get('title'), fields.get('aria-label'), title].filter(Boolean).join(' '),
      isMedia: name !== 'a',
      explicit,
    });
  }
  return candidates;
}

export function mediaDiagnostics(nodes, source, lineStarts) {
  const definitions = new Map();
  for (const node of nodes) {
    if (node.type === 'definition' && !definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
  }
  const findings = [];
  function report(candidate, { line, column }) {
    const classification = classify(candidate);
    if (classification === 'confirmed') {
      findings.push(diagnostic('MD001', 'error', 'A diagram embed or rendered diagram link was found.',
        'Replace this diagram with a complete native Mermaid fence and remove any fallback.', { line, column }));
    } else if (classification === 'uncertain') {
      findings.push(diagnostic('MD003', 'warning', 'The purpose of this media could not be determined.',
        'Check whether this is a diagram. Preserve unrelated media.', { line, column }));
    }
  }

  for (const node of nodes) {
    const start = node.position.start;
    if (['image', 'imageReference', 'link', 'linkReference'].includes(node.type)) {
      report({
        url: node.url ?? definitions.get(node.identifier),
        description: node.alt,
        isMedia: node.type.startsWith('image'),
      }, start);
    } else if (node.type === 'html') {
      const elements = htmlElements(node.value);
      if (!elements.length) continue;
      if (!source.startsWith(node.value, start.offset)) {
        // A blockquote or list can strip prefixes from multiline HTML.
        for (const element of elements) report(element, start);
        continue;
      }
      let line = start.line;
      for (const element of elements) {
        const offset = start.offset + element.offset;
        while (lineStarts[line] <= offset) line++;
        report(element, { line, column: offset - lineStarts[line - 1] + 1 });
      }
    }
  }
  return findings;
}
