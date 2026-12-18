import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';

const ROOT = '.';
const REQUIRED_MD = [
  'shift-notes.md',
  'ce-log.md',
  'license-renewal.md',
  'preceptor-sheet.md'
];
const REQUIRED_HTML = [
  'shift-notes.html',
  'ce-log.html',
  'license-renewal.html',
  'preceptor-sheet.html'
];

const exists = (file) => readdirSync(ROOT).includes(file);
const read = (file) => readFileSync(file, 'utf8');

function assertFileExists(file) {
  assert.ok(exists(file), `Missing required file: ${file}`);
}

function assertHasSection(file, section) {
  const content = read(file);
  assert.ok(
    content.includes(section),
    `Missing section "${section}" in ${file}`
  );
}

function assertHasCredit(file) {
  const content = read(file);
  assert.ok(
    content.includes('Asdale Dynamics, LLC'),
    `Missing Asdale Dynamics, LLC credit in ${file}`
  );
}

function assertHasNotMedicalAdvice(file) {
  const content = read(file);
  assert.ok(
    content.includes('not medical advice'),
    `Missing "not medical advice" notice in ${file}`
  );
}

function assertHasOfficialBoardLink(file) {
  const content = read(file);
  assert.ok(
    content.includes('in.gov/boards/nursing') || content.includes('ncsbn.org'),
    `Missing official board link in ${file}`
  );
}

function assertNoStubMarkers(file) {
  const content = read(file);
  const markers = ['TODO', 'FIXME', 'placeholder', 'STUB', 'lorem ipsum'];
  for (const m of markers) {
    assert.ok(
      !content.toLowerCase().includes(m.toLowerCase()),
      `Stub marker "${m}" found in ${file}`
    );
  }
}

console.log('Testing Free Nurse Paperwork Kit...');

// Required Markdown files exist
for (const f of REQUIRED_MD) assertFileExists(f);

// Required HTML files exist
for (const f of REQUIRED_HTML) assertFileExists(f);

// LICENSE exists with exact copyright line
assertFileExists('LICENSE');
assert.ok(read('LICENSE').includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
  'LICENSE missing exact copyright line');

// README exists with Usage section and copy-paste commands
assertFileExists('README.md');
const readme = read('README.md');
assert.ok(/^#+\s*Usage$/m.test(readme), 'README missing Usage section');
assert.ok(readme.includes('cat ') || readme.includes('open ') || readme.includes('node --test'),
  'README missing copy-paste commands');
assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README missing Asdale Dynamics credit');

// Each Markdown sheet has required sections and credit
for (const f of REQUIRED_MD) {
  assertHasCredit(f);
  assertHasNotMedicalAdvice(f);
  assertHasOfficialBoardLink(f);
  assertNoStubMarkers(f);
  assertHasSection(f, 'Quick reminders');
}

// Each HTML sheet has credit, not medical advice, board link, no stubs
for (const f of REQUIRED_HTML) {
  const content = read(f);
  assert.ok(content.includes('Asdale Dynamics, LLC'), `Missing credit in ${f}`);
  assert.ok(content.includes('not medical advice'), `Missing notice in ${f}`);
  assert.ok(content.includes('in.gov/boards/nursing') || content.includes('ncsbn.org'),
    `Missing board link in ${f}`);
  assertNoStubMarkers(f);
}

// Total word count across Markdown docs (excluding idea.md) >= 3000
const mdDocs = REQUIRED_MD;
let totalWords = 0;
for (const f of mdDocs) {
  totalWords += read(f).split(/\s+/).filter(Boolean).length;
}
assert.ok(totalWords >= 3000,
  `Markdown docs word count ${totalWords} is below 3000`);

console.log(`All tests passed. Markdown docs word count: ${totalWords}.`);
