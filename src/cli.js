import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { loadBank } from './bank.js';
import { buildQuiz } from './build.js';
import { renderQuiz } from './render.js';
import { intoRounds, answerSheet } from './rounds.js';
import { topicCounts } from './topics.js';

const { values } = parseArgs({
  options: {
    count: { type: 'string', default: '10' },
    topic: { type: 'string' },
    rounds: { type: 'string', default: '1' },
    'max-difficulty': { type: 'string', default: '3' },
    shuffle: { type: 'string', default: '1' },
    title: { type: 'string' },
    answers: { type: 'boolean', default: false },
    sheet: { type: 'boolean', default: false },
    topics: { type: 'boolean', default: false },
  },
});

function run() {
  const file = new URL('../bank/questions.json', import.meta.url);
  const bank = loadBank(JSON.parse(readFileSync(file, 'utf8')));

  if (values.topics) {
    return topicCounts(bank)
      .map((t) => `${t.topic}: ${t.total} (${t.hard} hard)`)
      .join('\n');
  }

  const quiz = buildQuiz(bank, {
    count: Number(values.count),
    topic: values.topic,
    maxDifficulty: Number(values['max-difficulty']),
    shuffle: /^\d+$/.test(values.shuffle) ? Number(values.shuffle) : NaN,
  });
  const rounds = intoRounds(quiz, Number(values.rounds));
  return withHeading(values.title, renderOutput(quiz, rounds, values));
}

/** The answer sheet, or the quiz itself (split into rounds when there are several). */
function renderOutput(quiz, rounds, options) {
  if (options.sheet) return answerSheet(rounds);
  if (rounds.length === 1) return renderQuiz(quiz, options);
  return rounds.map((r) => `${r.title}\n\n${renderQuiz(r.questions, options)}`).join('\n\n');
}

/** Puts the quiz's heading, when it has one, above the output. */
function withHeading(heading, output) {
  return heading ? `${heading}\n\n${output}` : output;
}

try {
  console.log(run());
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
