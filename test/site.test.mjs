import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(root, 'site');

async function exists(absolutePath) {
  try {
    await stat(absolutePath);
    return true;
  } catch {
    return false;
  }
}

async function walk(directory) {
  const results = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walk(absolute)));
    } else if (entry.isFile()) {
      results.push(absolute);
    }
  }
  return results;
}

function localReferences(html) {
  const references = [];
  const pattern = /(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const target = match[1];
    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(target)) continue;
    references.push(target);
  }
  return references;
}

function visibleText(html) {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

test('the build produces five complete guide pages', async () => {
  const outputDir = path.join(siteDir, 'docs');
  const files = (await readdir(outputDir)).filter((name) => name.endsWith('.html')).sort();
  assert.ok(files.length >= 5, `expected at least five generated guides, found ${files.length}`);
  for (const file of files) {
    const html = await readFile(path.join(outputDir, file), 'utf8');
    assert.match(html, /<html lang="en">/, `${file} should declare a language`);
    assert.match(html, /<main id="main"/, `${file} should have a main landmark`);
    assert.match(html, /Before you use this guide/, `${file} should include the policy reminder`);
    assert.match(html, /not medical advice/i, `${file} should state its scope`);
    const words = visibleText(html).split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 3000, `${file} has only ${words} visible words`);
  }
});

test('every local link and asset in the site resolves', async () => {
  const files = (await walk(siteDir)).filter((file) => file.endsWith('.html'));
  assert.ok(files.length >= 5, 'site should contain the home page and guide pages');
  for (const file of files) {
    const html = await readFile(file, 'utf8');
    for (const reference of localReferences(html)) {
      const clean = reference.split('#')[0].split('?')[0];
      if (!clean) continue;
      const resolved = path.resolve(path.dirname(file), clean);
      assert.ok(await exists(resolved), `broken reference in ${path.relative(root, file)}: ${reference}`);
    }
  }
});

test('home page introduces the manual, guides, printables, and credit', async () => {
  const home = await readFile(path.join(siteDir, 'index.html'), 'utf8');
  assert.match(home, /The Calm Calendar/);
  assert.match(home, /activity director/i);
  assert.match(home, /docs\/01-plan-a-month\.html/);
  assert.match(home, /printables\/monthly-calendar\.html/);
  assert.match(home, /printables\/activity-supply-list\.html/);
  assert.match(home, /printables\/family-newsletter-planner\.html/);
  assert.match(home, /printables\/no-medical-advice-checklist\.html/);
  assert.match(home, /Asdale Dynamics, LLC/);
  assert.match(home, /Education only/i);
});

test('print styles and responsive styles are present', async () => {
  const printCss = await readFile(path.join(siteDir, 'print.css'), 'utf8');
  const styleCss = await readFile(path.join(siteDir, 'style.css'), 'utf8');
  assert.match(printCss, /@media print/);
  assert.match(printCss, /\.no-print/);
  assert.match(styleCss, /@media \(max-width: 720px\)/);
  assert.match(styleCss, /:focus-visible/);
});
