/** How many questions the bank holds for each topic, so we know what to write. */
export function topicCounts(bank) {
  const counts = new Map();
  for (const { topic, difficulty } of bank) {
    const entry = counts.get(topic) ?? { topic, total: 0, hard: 0 };
    entry.total += 1;
    if (difficulty === 3) entry.hard += 1;
    counts.set(topic, entry);
  }
  return [...counts.values()].sort((a, b) => a.topic.localeCompare(b.topic));
}
