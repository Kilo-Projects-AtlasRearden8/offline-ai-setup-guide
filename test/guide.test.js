import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('README has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^#+\s*Usage$/m.test(readme), 'README missing a Usage heading');
  const codeBlocks = readme.match(/```[\s\S]*?```/g) || [];
  assert.ok(codeBlocks.length >= 2, 'Expected at least two copy-paste command blocks in README Usage');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('docs contains at least three Markdown guides', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  assert.ok(docs.length >= 3, `Expected 3+ docs, found ${docs.length}: ${docs.join(', ')}`);
});

test('each doc has 3000+ words', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).sort();
  for (const doc of docs) {
    const count = wordCount(read(`docs/${doc}`));
    assert.ok(count >= 3000, `${doc} has ${count} words, needs 3000+`);
  }
});

test('docs contain no stubs, TODOs, or placeholder content', () => {
  const bad = /TODO|FIXME|placeholder|lorem ipsum|XXX/gi;
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  for (const doc of docs) {
    const text = read(`docs/${doc}`);
    assert.ok(!bad.test(text), `${doc} contains stub/placeholder text`);
  }
});

test('site has an HTML page for each doc plus index and stylesheet', () => {
  const docs = readdirSync(join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  const expected = ['index.html', 'style.css', ...docs.map((d) => d.replace(/\.md$/, '.html'))];
  for (const file of expected) {
    assert.ok(existsSync(join(ROOT, 'site', file)), `Missing site/${file}`);
  }
});

test('HTML internal links resolve to existing files', () => {
  const siteFiles = readdirSync(join(ROOT, 'site')).filter((f) => f.endsWith('.html'));
  const linkRe = /href="([^"]+)"/g;
  for (const file of siteFiles) {
    const html = read(`site/${file}`);
    let match;
    while ((match = linkRe.exec(html)) !== null) {
      const href = match[1];
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) continue;
      const target = join(ROOT, 'site', href);
      assert.ok(existsSync(target), `${file} links to unresolvable ${href}`);
    }
  }
});

test('LICENSE exists with the exact Asdale Dynamics copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('MIT License'), 'LICENSE missing MIT title');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('no .github/workflows files present', () => {
  assert.ok(!existsSync(join(ROOT, '.github', 'workflows')), '.github/workflows must not exist');
});
