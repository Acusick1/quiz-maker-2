/**
 * Take `count` questions, spread across topics so one topic doesn't dominate,
 * then order them easiest first.
 */
export function pickQuestions(bank, { count, topic, maxDifficulty = 3 }) {
  if (![1, 2, 3].includes(maxDifficulty)) {
    throw new Error('Difficulty must be 1, 2 or 3');
  }
  // maxDifficulty is for the family night, when we leave the stinkers out
  const pool = bank.filter(
    (q) => (!topic || q.topic === topic) && q.difficulty <= maxDifficulty,
  );
  if (count > pool.length) {
    throw new Error(`Only ${pool.length} questions available`);
  }

  const queues = new Map();
  for (const q of pool) {
    if (!queues.has(q.topic)) queues.set(q.topic, []);
    queues.get(q.topic).push(q);
  }

  const chosen = [];
  while (chosen.length < count) {
    for (const queue of queues.values()) {
      if (chosen.length < count && queue.length) chosen.push(queue.shift());
    }
  }

  return chosen.sort((a, b) => a.difficulty - b.difficulty);
}
