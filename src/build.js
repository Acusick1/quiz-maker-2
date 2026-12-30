import { pickQuestions } from './pick.js';

const LETTERS = 'ABCDEF';

export function buildQuiz(bank, options) {
  return pickQuestions(bank, options).map((q, i) => {
    const choices = [q.answer, ...q.wrong].slice(0, LETTERS.length);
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
