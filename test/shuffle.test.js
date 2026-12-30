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
  const quiz = buildQuiz(bank, { count: 12, shuffle: 1 });
  assert.notDeepEqual(new Set(quiz.map((q) => q.correct)), new Set([0]));
  for (const q of quiz) assert.equal(q.choices[q.correct], 'right');
});
