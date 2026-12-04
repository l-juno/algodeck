import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from "ts-fsrs";

export { Rating };
export type { Grade };

export const GRADES: Grade[] = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy];

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }));

export function newFsrsCard(now: Date): Card {
  return createEmptyCard(now);
}

export function gradeCard(card: Card, grade: Grade, now: Date): Card {
  return scheduler.next(card, now, grade).card;
}

/** Interval label for each grade, e.g. { 1: "1m", 2: "6m", 3: "10m", 4: "8d" }. */
export function previewIntervals(card: Card, now: Date): Record<Grade, string> {
  const preview = scheduler.repeat(card, now);
  const out = {} as Record<Grade, string>;
  for (const g of GRADES) out[g] = formatInterval(preview[g].card.due.getTime() - now.getTime());
  return out;
}

export function formatInterval(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60_000));
  if (min < 60) return `${min}m`;
  const hours = min / 60;
  if (hours < 24) return `${Math.round(hours)}h`;
  const days = hours / 24;
  if (days < 30) return `${Math.round(days)}d`;
  if (days < 365) return `${(days / 30).toFixed(1).replace(/\.0$/, "")}mo`;
  return `${(days / 365).toFixed(1).replace(/\.0$/, "")}y`;
}
