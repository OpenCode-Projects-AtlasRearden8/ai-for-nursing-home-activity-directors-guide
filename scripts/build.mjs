import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'docs');
const outputDir = path.join(root, 'site', 'docs');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function rewriteHref(href) {
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) {
    return href;
  }
  return href
    .replace(/\.md(#.*)?$/i, '.html$1')
    .replace(/^\.\.\/site\/printables\//, '../printables/')
    .replace(/^site\/printables\//, '../printables/')
    .replace(/^\.\.\/site\//, '../');
}

function inline(value) {
  const codes = [];
  let text = String(value).replace(/`([^`]+)`/g, (_, code) => {
    codes.push(code);
    return `\u0000${codes.length - 1}\u0000`;
  });
  text = escapeHtml(text);
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    return `<a href="${escapeHtml(rewriteHref(href))}">${label}</a>`;
  });
  text = text.replace(/\u0000(\d+)\u0000/g, (_, index) => {
    return `<code>${escapeHtml(codes[Number(index)])}</code>`;
  });
  return text;
}

function isTableSeparator(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  return row.split('|').map((cell) => cell.trim());
}

function startsBlock(line) {
  return (
    /^\s*$/.test(line) ||
    /^```/.test(line) ||
    /^#{1,6}\s+/.test(line) ||
    /^---+$/.test(line.trim()) ||
    /^>\s?/.test(line) ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    (line.includes('|') && isTableSeparator(line))
  );
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const body = [];
  let title = 'The Calm Calendar';
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (/^\s*$/.test(line)) {
      index += 1;
      continue;
    }

    if (/^```/.test(line)) {
      const language = line.replace(/^```/, '').trim();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      const languageClass = language ? ` class="language-${escapeHtml(language)}"` : '';
      body.push(`<pre><code${languageClass}>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const headingText = heading[2].trim();
      if (level === 1 && title === 'The Calm Calendar') {
        title = headingText;
      } else {
        body.push(`<h${level}>${inline(headingText)}</h${level}>`);
      }
      index += 1;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      body.push('<hr>');
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ''));
        index += 1;
      }
      body.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`);
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^[-*]\s+/, ''));
        index += 1;
      }
      body.push(`<ul>${items.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ''));
        index += 1;
      }
      body.push(`<ol>${items.map((item) => `<li>${inline(item)}</li>`).join('')}</ol>`);
      continue;
    }

    if (line.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) {
      const headers = splitTableRow(line);
      index += 2;
      const rows = [];
      while (index < lines.length && lines[index].includes('|') && lines[index].trim() !== '') {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      const head = headers.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('');
      const tableRows = rows
        .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`)
        .join('');
      body.push(
        `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${tableRows}</tbody></table></div>`
      );
      continue;
    }

    const paragraph = [];
    while (index < lines.length && !startsBlock(lines[index])) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    if (paragraph.length > 0) {
      body.push(`<p>${inline(paragraph.join(' '))}</p>`);
    }
  }

  return { title, html: body.join('\n') };
}

function pageTemplate({ title, html, description }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)} | The Calm Calendar</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="stylesheet" href="../style.css">
  <link rel="stylesheet" href="../print.css" media="print">
</head>
<body class="doc-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header no-print">
    <a class="brand" href="../index.html">
      <span class="brand-mark" aria-hidden="true">CC</span>
      <span>The Calm Calendar</span>
    </a>
    <nav aria-label="Main navigation">
      <a href="../index.html">Home</a>
      <a href="../index.html#guides">Guides</a>
      <a href="../printables/monthly-calendar.html">Printables</a>
      <a href="../printables/no-medical-advice-checklist.html">Safety checklist</a>
    </nav>
  </header>
  <main id="main" class="prose">
    <p class="eyebrow">Education only · Not medical advice</p>
    <h1>${escapeHtml(title)}</h1>
    ${html}
    <aside class="callout callout-strong">
      <h2>Before you use this guide</h2>
      <p>Check your facility's policy first. Review any activity or communication with the appropriate licensed staff and the resident's care plan. This page is general education, not a prescription or a care plan.</p>
    </aside>
    <p class="back-link no-print"><a href="../index.html">Back to the guide home</a></p>
  </main>
  <footer class="site-footer no-print">
    <p><strong>The Calm Calendar</strong> by Asdale Dynamics, LLC. Education only; not medical advice.</p>
    <p>Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License.</p>
  </footer>
</body>
</html>
`;
}

async function build() {
  await mkdir(outputDir, { recursive: true });
  const entries = await readdir(docsDir, { withFileTypes: true });
  const guides = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort();

  for (const file of guides) {
    const source = await readFile(path.join(docsDir, file), 'utf8');
    const { title, html } = renderMarkdown(source);
    const target = path.join(outputDir, file.replace(/\.md$/, '.html'));
    const description = `The Calm Calendar guide: ${title}. Practical, beginner-friendly education for activity directors in nursing homes and assisted-living communities.`;
    await writeFile(target, pageTemplate({ title, html, description }), 'utf8');
    console.log(`built site/docs/${path.basename(target)}`);
  }

  console.log(`Built ${guides.length} guide page${guides.length === 1 ? '' : 's'}.`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
