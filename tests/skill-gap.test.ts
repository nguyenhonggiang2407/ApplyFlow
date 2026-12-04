import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareSkills } from '../shared/skill-gap.js';

test('skill gap reports unique required skills and common aliases', () => {
  assert.deepEqual(compareSkills('JS, SQL; JavaScript\nNode.js', 'javascript, NODEJS'), {
    matched: ['JS', 'Node.js'],
    missing: ['SQL'],
    total: 3,
    percent: 67,
  });
});
test('skill gap does not confuse Java with JavaScript or C with C++', () => {
  assert.deepEqual(compareSkills('Java, C, C#', 'JavaScript, C++').missing, ['Java', 'C', 'C#']);
});
test('skill gap handles empty inputs without an invented score', () => {
  assert.equal(compareSkills(' ;\n ', 'React').percent, null);
  assert.equal(compareSkills('React', '').percent, 0);
});
test('skill gap normalizes width, whitespace and case', () => {
  assert.equal(compareSkills('ＳＱＬ, Spring  Boot', 'sql; springboot').percent, 100);
});
test('skill gap treats prototype-like values and CI/CD as ordinary exact keys', () => {
  assert.equal(compareSkills('constructor, __proto__, CI/CD', 'constructor, CI/CD').percent, 67);
});
