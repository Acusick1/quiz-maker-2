import { pickQuestions } from './pick.js';
import { seededRandom, shuffled } from './shuffle.js';

const LETTERS = 'ABCDEF';

export function buildQuiz(bank, { shuffle = 1, ...options }) {
  if (!Number.isInteger(shuffle) || shuffle < 0 || shuffle > 0xffffffff) {
    throw new Error('Shuffle must be a whole number');
  }
  const random = seededRandom(shuffle);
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
