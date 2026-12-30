import { test } from 'node:test';
import assert from 'node:assert/strict';
import { intoRounds, answerSheet } from '../src/rounds.js';
import { topicCounts } from '../src/topics.js';
import { pickQuestions } from '../src/pick.js';

const quiz = [1, 2, 3, 4, 5].map((number) => ({ number }));

test('spare questions go in the earlier rounds', () => {
  assert.deepEqual(intoRounds(quiz, 2).map((r) => r.questions.length), [3, 2]);
});

test('answer sheet has a line for every question', () => {
  assert.equal(answerSheet(intoRounds(quiz, 2)).match(/\d\. _/g).length, 5);
});

test('counts topics', () => {
  const counts = topicCounts([{ topic: 'b', difficulty: 3 }, { topic: 'a', difficulty: 1 }]);
  assert.deepEqual(counts.map((c) => [c.topic, c.hard]), [['a', 0], ['b', 1]]);
});

test('can leave the hard ones out', () => {
  const bank = [{ id: 1, topic: 'a', difficulty: 3 }, { id: 2, topic: 'a', difficulty: 1 }];
  assert.deepEqual(pickQuestions(bank, { count: 1, maxDifficulty: 2 }).map((q) => q.id), [2]);
});
