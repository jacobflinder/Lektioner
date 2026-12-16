// A one-time local decision about existing source-bound cards. Ordinary
// publication approvals remain separate, and this decision never applies to students.
const sha1 = /^[a-f0-9]{40}$/;
const sha256 = /^[a-f0-9]{64}$/;

export function baselineApprovedIds(baseline, packet) {
  if (baseline?.schema !== 1 || baseline.scope !== "private-teacher" || !sha1.test(baseline.revision) ||
      typeof baseline.teacherDecision !== "string" || baseline.teacherDecision.trim().length < 10 ||
      !Array.isArray(baseline.lessons) || packet?.kind !== "jafla-review-packet-v1" || packet.readOnly !== true ||
      packet.selection !== "all" || !Array.isArray(packet.lessons)) throw Error("Invalid private teacher decision");

  const lessons = new Map();
  const knownIds = new Set();
  for (const lesson of baseline.lessons) {
    if (typeof lesson.path !== "string" || !sha256.test(lesson.sourceDigest) || !Array.isArray(lesson.cards) || lessons.has(lesson.path)) {
      throw Error("Invalid private teacher source binding");
    }
    const cards = new Map();
    for (const card of lesson.cards) {
      if (typeof card.id !== "string" || !sha256.test(card.cardDigest) || knownIds.has(card.id)) throw Error("Invalid private teacher card binding");
      cards.set(card.id, card.cardDigest);
      knownIds.add(card.id);
    }
    lessons.set(lesson.path, {digest:lesson.sourceDigest, cards});
  }

  return packet.lessons.flatMap(lesson => {
    const previous = lessons.get(lesson.path);
    if (previous?.digest !== lesson.sourceDigest) return [];
    return lesson.cards.filter(card => previous.cards.get(card.id) === card.cardDigest).map(card => card.id);
  });
}
