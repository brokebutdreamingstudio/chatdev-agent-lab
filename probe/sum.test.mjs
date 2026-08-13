import test from 'node:test';
import assert from 'node:assert/strict';
import { sumRange, average } from './sum.js';

test('sumRange includes both ends of the range', () => {
  assert.equal(sumRange(1, 5), 15);
  assert.equal(sumRange(3, 3), 3);
});

test('average handles an empty list', () => {
  assert.equal(average([]), 0);
  assert.equal(average([2, 4, 6]), 4);
});
