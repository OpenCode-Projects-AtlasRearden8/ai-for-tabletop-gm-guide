import { describe, it } from 'node:test';
import assert from 'node:assert';
import { readFile, access } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = join(ROOT, 'docs');
const SITE_DIR = join(ROOT, 'site');
const LICENSE_PATH = join(ROOT, 'LICENSE');
const README_PATH = join(ROOT, 'README.md');

let licenseContent;
let readmeContent;

describe('LICENSE', () => {
  it('must contain the exact copyright line', async () => {
    licenseContent = await readFile(LICENSE_PATH, 'utf-8');
    const expected = 'Copyright (c) 2026 Asdale Dynamics, LLC';
    assert.ok(licenseContent.includes(expected));
  });
});

describe('README.md', () => {
  it('must have a Usage section with copy-paste commands', async () => {
    readmeContent = await readFile(README_PATH, 'utf-8');
    const hasUsage = readmeContent.includes('## Usage') || readmeContent.includes('### Usage');
    assert.ok(hasUsage);
  });
});

describe('Docs', () => {
  const docFiles = [
    '01-getting-started.md',
    '02-plots-npcs.md',
    '03-encounters-sessions.md',
    '04-worldbuilding.md',
    '05-prep-sheets.md',
    '06-ethical-guardrails.md'
  ];

  it('all doc files must exist and be non-empty', async () => {
    for (const f of docFiles) {
      const content = await readFile(join(DOCS_DIR, f), 'utf-8');
      assert.ok(content.length > 0);
    }
  });

  it('total word count across 3+ docs must be 3000+', async () => {
    let total = 0;
    for (const f of docFiles) {
      const content = await readFile(join(DOCS_DIR, f), 'utf-8');
      total += content.split(/\s+/).length;
    }
    assert.ok(total >= 3000);
  });

  it('no doc file may contain TODO, STUB, or placeholder markers', async () => {
    for (const f of docFiles) {
      const content = await readFile(join(DOCS_DIR, f), 'utf-8');
      const lower = content.toLowerCase();
      assert.ok(!lower.match(/todo|stub|placeholder|filler/i));
    }
  });

  it('each doc must be 400+ words (minimum for substantive guide)', async () => {
    for (const f of docFiles) {
      const content = await readFile(join(DOCS_DIR, f), 'utf-8');
      const w = content.split(/\s+/).length;
      assert.ok(w >= 400);
    }
  });
});

describe('Local links in HTML site', () => {
  it('HTML files in site/ must reference existing local files', async () => {
    const htmlFiles = [
      'index.html',
      'getting-started.html',
      'plots-npcs.html',
      'encounters-sessions.html',
      'worldbuilding.html',
      'prep-sheets.html',
      'ethical-guardrails.html'
    ];
    for (const f of htmlFiles) {
      const path = join(SITE_DIR, f);
      const content = await readFile(path, 'utf-8');
      const links = content.match(/href="([^"]+)"/g) || [];
      const fileDir = dirname(path);
      for (const link of links) {
        const href = link.replace(/href="|"/g, '');
        if (href && !href.startsWith('http') && !href.startsWith('mailto:')) {
          const resolved = resolve(fileDir, href);
          await access(resolved);
        }
      }
    }
  });
});

describe('No secrets or API keys in docs', () => {
  it('no doc file may contain API keys or secrets', async () => {
    const apiKeyPattern = /(?:sk-[a-zA-Z0-9]{48}|api[_-]?key[_:]?[a-zA-Z0-9]{20,})/i;
    const docFiles = [
      '01-getting-started.md',
      '02-plots-npcs.md',
      '03-encounters-sessions.md',
      '04-worldbuilding.md',
      '05-prep-sheets.md',
      '06-ethical-guardrails.md'
    ];
    for (const f of docFiles) {
      const content = await readFile(join(DOCS_DIR, f), 'utf-8');
      assert.ok(!content.match(apiKeyPattern));
    }
  });
});
