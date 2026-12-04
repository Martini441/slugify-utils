import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, SlugifyOptions } from '../src/core.js';

test('basic slugify', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('removes punctuation and collapses separators', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
  assert.equal(slugify('foo   bar'), 'foo-bar');
  assert.equal(slugify('foo---bar'), 'foo-bar');
});

test('handles leading and trailing separators', () => {
  assert.equal(slugify('  Hello World  '), 'hello-world');
  assert.equal(slugify('--Hello--World--'), 'hello-world');
});

test('transliterates diacritics by default', () => {
  assert.equal(slugify('Café au lait'), 'cafe-au-lait');
  assert.equal(slugify('naïve'), 'naive');
  assert.equal(slugify('Über'), 'uber');
});

test('strict mode removes non-ASCII characters', () => {
  assert.equal(slugify('Café', { strict: true }), 'cafe');
  assert.equal(slugify('你好世界', { strict: true }), '');
});

test('custom separator', () => {
  assert.equal(slugify('Hello World', { separator: '_' }), 'hello_world');
  assert.equal(slugify('Hello World', { separator: '' }), 'helloworld');
});

test('lowercase false preserves case', () => {
  assert.equal(slugify('Hello World', { lowercase: false }), 'Hello-World');
});

test('empty input returns empty string', () => {
  assert.equal(slugify(''), '');
  assert.equal(slugify('   '), '');
  assert.equal(slugify('!!!'), '');
});

test('SlugifyOptions instance is accepted', () => {
  const opts = new SlugifyOptions({ separator: '.', lowercase: false });
  assert.equal(slugify('Hello World', opts), 'Hello.World');
});

test('numbers are preserved', () => {
  assert.equal(slugify('Version 2.0'), 'version-2-0');
});

test('non-Latin scripts are stripped by default', () => {
  assert.equal(slugify('你好世界'), '');
});
