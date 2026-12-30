export function loadBank(questions) {
  const ids = new Set();
  return questions.map((q) => {
    if (ids.has(q.id)) throw new Error(`Duplicate question id ${q.id}`);
    ids.add(q.id);
    if (!q.question || !q.answer) throw new Error(`Question ${q.id} is incomplete`);
    if (!q.wrong?.length) throw new Error(`Question ${q.id} has no wrong answers`);
    if (q.wrong.includes(q.answer)) throw new Error(`Question ${q.id} lists the answer as wrong`);
    return { difficulty: 1, topic: 'general', ...q };
  });
}
