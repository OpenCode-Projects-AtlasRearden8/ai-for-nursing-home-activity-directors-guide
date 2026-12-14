import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'docs');
const siteDir = path.join(root, 'site');

async function read(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8');
}

async function exists(absolutePath) {
  try {
    await stat(absolutePath);
    return true;
  } catch {
    return false;
  }
}

async function walk(directory, options = {}) {
  const { skip = [] } = options;
  const results = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (skip.includes(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walk(absolute, options)));
    } else if (entry.isFile()) {
      results.push(absolute);
    }
  }
  return results;
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function localLinks(markdown) {
  const links = [];
  const pattern = /!?\[[^\]]*\]\(([^)\s]+)\)/g;
  let match;
  while ((match = pattern.exec(markdown)) !== null) {
    const target = match[1];
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(target)) continue;
    links.push(target);
  }
  return links;
}

test('idea.md passes the quality gate with exactly six labeled lines', async () => {
  const text = await read('idea.md');
  const lines = text.split('\n').filter((line) => line.trim() !== '');
  assert.equal(lines.length, 6, 'idea.md should contain exactly six non-empty lines');
  const labels = ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:', 'VERDICT:'];
  lines.forEach((line, index) => {
    assert.ok(line.startsWith(labels[index]), `line ${index + 1} should start with ${labels[index]}`);
  });
  for (const line of lines.slice(0, 5)) {
    assert.ok(line.length >= 140, 'each gate line should contain a specific, substantive example');
  }
  assert.equal(lines[5], 'VERDICT: BUILD');
});

test('LICENSE contains the exact required copyright line', async () => {
  const license = await read('LICENSE');
  assert.ok(license.includes('MIT License'));
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
  assert.ok(!license.includes('Copyright (c) 2025'));
});

test('README has a Usage section with working copy-paste commands and credit', async () => {
  const readme = await read('README.md');
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /npm test/);
  assert.match(readme, /npm run build/);
  assert.match(readme, /npm run serve/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /\[MIT License\]\(LICENSE\)/);
  assert.match(readme, /not medical advice/i);
});

test('README links to every guide and printable resource', async () => {
  const readme = await read('README.md');
  const guideEntries = await readdir(docsDir, { withFileTypes: true });
  const guides = guideEntries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort();
  for (const guide of guides) {
    assert.ok(readme.includes(`docs/${guide}`), `README should link to docs/${guide}`);
  }
  const printables = [
    'monthly-calendar',
    'weekly-rhythm',
    'supply-budget-worksheet',
    'activity-supply-list',
    'family-newsletter-planner',
    'no-medical-advice-checklist'
  ];
  for (const printable of printables) {
    assert.ok(
      readme.includes(`site/printables/${printable}.html`),
      `README should link to site/printables/${printable}.html`
    );
  }
});

test('at least four guides are substantive, with 3000 or more words each', async () => {
  const entries = await readdir(docsDir, { withFileTypes: true });
  const guides = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort();
  assert.ok(guides.length >= 4, `expected at least four guides, found ${guides.length}`);
  for (const guide of guides) {
    const text = await readFile(path.join(docsDir, guide), 'utf8');
    const count = wordCount(text);
    assert.ok(count >= 3000, `${guide} has only ${count} words`);
    assert.match(text, /^#\s+\S/m, `${guide} should have a top-level title`);
    const headings = text.match(/^##\s+\S/gm) || [];
    assert.ok(headings.length >= 6, `${guide} should have at least six sections`);
  }
});

test('all local Markdown links resolve to real files', async () => {
  const markdownFiles = [path.join(root, 'README.md'), ...(await walk(docsDir))];
  for (const file of markdownFiles) {
    if (!file.endsWith('.md')) continue;
    const text = await readFile(file, 'utf8');
    for (const target of localLinks(text)) {
      const clean = target.split('#')[0].split('?')[0];
      if (!clean) continue;
      const resolved = path.resolve(path.dirname(file), clean);
      assert.ok(await exists(resolved), `broken link in ${path.relative(root, file)}: ${target}`);
    }
  }
});

test('printable pages exist and contain the expected planning tools', async () => {
  const printables = [
    ['site/printables/monthly-calendar.html', 'calendar'],
    ['site/printables/weekly-rhythm.html', 'weekly-grid'],
    ['site/printables/supply-budget-worksheet.html', 'budget-table'],
    ['site/printables/activity-supply-list.html', 'supply-list'],
    ['site/printables/family-newsletter-planner.html', 'newsletter-planner'],
    ['site/printables/no-medical-advice-checklist.html', 'checklist']
  ];
  for (const [relative, marker] of printables) {
    const html = await read(relative);
    assert.ok(html.includes(marker), `${relative} should include ${marker}`);
    assert.match(html, /@media print|print\.css/, `${relative} should be print-ready`);
    assert.match(html, /Education only|Not medical advice/i, `${relative} should state its scope`);
  }
});

test('published content has no unfinished markers', async () => {
  const files = [path.join(root, 'README.md'), path.join(root, 'idea.md')];
  if (await exists(path.join(root, 'STATUS.md'))) files.push(path.join(root, 'STATUS.md'));
  files.push(...(await walk(docsDir)));
  files.push(...(await walk(siteDir)));
  const markers = [
    /\bTODO\b/,
    /\bTBD\b/,
    /lorem ipsum/i,
    /coming soon/i,
    /\bplaceholder\b/i,
    /<insert\b/i,
    /fill this in later/i
  ];
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    for (const marker of markers) {
      assert.doesNotMatch(text, marker, `unfinished marker in ${path.relative(root, file)}`);
    }
  }
});

test('published content contains no personal email addresses or phone numbers', async () => {
  const files = [path.join(root, 'README.md'), path.join(root, 'idea.md')];
  if (await exists(path.join(root, 'STATUS.md'))) files.push(path.join(root, 'STATUS.md'));
  files.push(...(await walk(docsDir)));
  files.push(...(await walk(siteDir)));
  const email = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
  const phone = /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}/;
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    assert.doesNotMatch(text, email, `email-like text in ${path.relative(root, file)}`);
    assert.doesNotMatch(text, phone, `phone-like text in ${path.relative(root, file)}`);
  }
});

test('no high-confidence secrets are committed', async () => {
  const files = await walk(root, { skip: ['.git', 'node_modules', 'test'] });
  const patterns = [
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bghp_[A-Za-z0-9]{30,}\b/,
    /\bsk-[A-Za-z0-9]{20,}\b/,
    /(?:api[_-]?key|client[_-]?secret|password)\s*[:=]\s*['"][^'"]{8,}['"]/i
  ];
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    for (const pattern of patterns) {
      assert.doesNotMatch(text, pattern, `possible secret in ${path.relative(root, file)}`);
    }
  }
});

test('no GitHub Actions workflow files are present', async () => {
  assert.equal(await exists(path.join(root, '.github', 'workflows')), false);
});
