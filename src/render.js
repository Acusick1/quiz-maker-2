import { letter } from './build.js';

export function renderQuiz(quiz, { answers = false } = {}) {
  const blocks = quiz.map((item) => {
    const choices = item.choices.map((choice, i) => {
      const mark = answers && i === item.correct ? ' *' : '';
      return `   ${letter(i)}) ${choice}${mark}`;
    });
    return [`${item.number}. ${item.question}`, ...choices].join('\n');
  });
  return blocks.join('\n\n');
}
