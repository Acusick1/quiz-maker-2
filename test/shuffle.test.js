import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBank } from '../src/bank.js';
import { buildQuiz } from '../src/build.js';

const bank = loadBank(
  Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    topic: 'a',
    question: `q${i + 1}`,
    answer: 'right',
    wrong: ['w1', 'w2', 'w3'],
  })),
);

test('the right answer is not always first', () => {
  const quiz = buildQuiz(bank, { count: 12, shuffleSeed: 1 });
  assert.notDeepEqual(new Set(quiz.map((q) => q.correct)), new Set([0]));
  for (const q of quiz) assert.equal(q.choices[q.correct], 'right');
});

test('the same number always gives the same order', () => {
  const orders = (shuffleSeed) => buildQuiz(bank, { count: 12, shuffleSeed }).map((q) => q.choices);
  assert.deepEqual(orders(7), orders(7));
  assert.notDeepEqual(orders(7), orders(8));
});

test('the shuffle number must be a whole number the generator can use', () => {
  for (const shuffleSeed of [1.5, -1, 2 ** 32, NaN]) {
    assert.throws(() => buildQuiz(bank, { count: 1, shuffleSeed }), /Shuffle must be a whole number from 0 to 4294967295/);
  }
});
