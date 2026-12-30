import { pickQuestions } from './pick.js';
import { seededRandom, shuffled } from './shuffle.js';

const LETTERS = 'ABCDEF';

export function buildQuiz(bank, { shuffle = 1, ...options }) {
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
