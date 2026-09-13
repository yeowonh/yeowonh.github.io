import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { matchesProject, normalizeSearch, searchTerms } from '../src/lib/projectSearch.ts';

const pages = ['projects', 'ko/projects'].map(route => {
  const html = readFileSync(new URL(`../dist/client/${route}/index.html`, import.meta.url), 'utf8');
  const items = [...html.matchAll(/<li\b[^>]*data-category="([^"]*)"[^>]*data-search="([^"]*)"/g)]
    .map(([, category, index]) => ({ category, index }));
  return { route, html, items };
});
const find = (items, query, category = '') => items.filter(item => matchesProject(item.index, query, item.category, category));

test('normalizes case, punctuation, full-width Latin and decomposed Korean', () => {
  assert.equal(normalizeSearch('Ｔｅｘｔ-to-SQL'), normalizeSearch('text to sql'));
  assert.equal(normalizeSearch('암묵지'.normalize('NFD')), normalizeSearch('암묵지'));
  assert.deepEqual(searchTerms('  Python,  RAG '), ['python', 'rag']);
  assert.deepEqual(searchTerms(' , !!! '), []);
});
for (const { route, html, items } of pages) {
  test(`${route}: the built page indexes projects in both languages`, () => {
    assert.ok(items.length > 0);
    assert.equal(items.length, (html.match(/class="proj-card"/g) ?? []).length);
    assert.equal(find(items, '').length, items.length);
    assert.ok(find(items, 'RAG').length > 0);
    assert.ok(find(items, '암묵지').length > 0);
    assert.ok(find(items, 'tacit knowledge').length > 0);
    assert.ok(find(items, '리니지').length > 0);
    assert.equal(find(items, 'unmatchedzzzz').length, 0);
  });
  test(`${route}: keywords combine with each other and the category filter`, () => {
    const matches = find(items, 'Python RAG', 'Enterprise AI');
    assert.ok(matches.length > 0);
    assert.ok(matches.every(item => item.index.includes('python') && item.index.includes('rag')));
    assert.deepEqual(find(items, 'python, rag', 'Enterprise AI'), matches);
    assert.equal(find(items, '암묵지', 'NLP Research').length, 0);
    assert.equal(find(items, '', 'Enterprise AI').length, items.filter(item => item.category === 'Enterprise AI').length);
  });
}
