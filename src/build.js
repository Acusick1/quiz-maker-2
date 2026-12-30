import { pickQuestions } from './pick.js';
import { MAX_SEED, seededRandom, shuffled } from './shuffle.js';

const LETTERS = 'ABCDEF';

export function buildQuiz(bank, { shuffleSeed = 1, ...options }) {
  if (!Number.isInteger(shuffleSeed) || shuffleSeed < 0 || shuffleSeed > MAX_SEED) {
    throw new Error(`Shuffle must be a whole number from 0 to ${MAX_SEED}`);
  }
  const random = seededRandom(shuffleSeed);
  return pickQuestions(bank, options).map((q, i) => {
    const choices = shuffled([q.answer, ...q.wrong].slice(0, LETTERS.length), random);
    return {
      number: i + 1,
      topic: q.topic,
      question: q.question,
      choices,
      correct: choices.indexOf(q.answer),
    };
  });
}

export const letter = (index) => LETTERS[index];
