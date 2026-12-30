/** Split a quiz into rounds of near equal size, earlier rounds taking any spare. */
export function intoRounds(quiz, rounds) {
  if (!Number.isInteger(rounds) || rounds < 1 || rounds > quiz.length) {
    throw new Error(`Rounds must be between 1 and ${quiz.length}`);
  }
  const size = Math.floor(quiz.length / rounds);
  const spare = quiz.length % rounds;
  let start = 0;
  return Array.from({ length: rounds }, (_, i) => {
    const length = size + (i < spare ? 1 : 0);
    const questions = quiz.slice(start, start + length);
    start += length;
    return { title: `Round ${i + 1}`, questions };
  });
}

/** Blank sheet for teams to write on. */
export function answerSheet(rounds) {
  const blocks = rounds.map(({ title, questions }) =>
    [title, ...questions.map((q) => `${String(q.number).padStart(2)}. ______________________`)].join('\n'),
  );
  return ['Team name: ______________________', ...blocks].join('\n\n');
}
