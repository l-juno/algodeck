import { State } from "ts-fsrs";
import {
  CARD_TYPES,
  type AppState,
  type CardId,
  type CardState,
  type CardType,
  type Problem,
} from "../data/types";
import { dayKey, endOfStudyDay, previousDayKey } from "./day";
import { gradeCard, newFsrsCard, type Grade } from "./scheduler";

/** Learning cards due within this window are shown now rather than making you wait. */
export const LEARN_AHEAD_MS = 20 * 60_000;

export function cardId(problemId: string, type: CardType): CardId {
  return `${problemId}:${type}`;
}

export function problemIdOf(id: CardId): string {
  return id.slice(0, id.lastIndexOf(":"));
}

/** Seed problems with the user's edits applied, followed by their own problems. */
export function resolveProblems(state: AppState, seed: readonly Problem[]): Problem[] {
  const merged = seed.map((p) => {
    const o = state.overrides[p.id];
    return o ? { ...p, ...o, id: p.id } : p;
  });
  return [...merged, ...state.customProblems];
}

export type QueueKind = "learning" | "review" | "new";

export interface QueueItem {
  id: CardId;
  problemId: string;
  type: CardType;
  kind: QueueKind;
}

export function newCardsRemaining(state: AppState, now: Date): number {
  const used = state.daily.date === dayKey(now) ? state.daily.newIntroduced : 0;
  return Math.max(0, state.settings.newPerDay - used);
}

function problemsStudiedToday(state: AppState, now: Date): Set<string> {
  const today = dayKey(now);
  const out = new Set<string>();
  for (let i = state.log.length - 1; i >= 0; i--) {
    const entry = state.log[i]!;
    if (dayKey(new Date(entry.reviewedAt)) !== today) break; // log is chronological
    out.add(problemIdOf(entry.cardId));
  }
  return out;
}

/**
 * Everything that could be studied right now, at most one card per problem:
 *  1. learning/relearning cards due within LEARN_AHEAD_MS (most urgent first)
 *  2. review cards due by the end of the study day (most overdue first)
 *  3. the next not-yet-introduced card of each problem, in roadmap order, capped by newPerDay
 * Problems already studied today only contribute learning cards ("siblings are held back").
 */
export function availableCards(state: AppState, problems: readonly Problem[], now: Date): QueueItem[] {
  const active = new Set(state.active);
  const studied = problemsStudiedToday(state, now);
  const learnCutoff = now.getTime() + LEARN_AHEAD_MS;
  const reviewCutoff = endOfStudyDay(now).getTime();

  const learning: [number, QueueItem][] = [];
  const review: [number, QueueItem][] = [];
  const fresh: QueueItem[] = [];

  for (const p of problems) {
    if (!active.has(p.id)) continue;
    const existing = CARD_TYPES.map((t) => state.cards[cardId(p.id, t)]).filter(
      (c): c is CardState => c !== undefined,
    );
    const item = (c: CardState, kind: QueueKind): QueueItem => ({ id: c.id, problemId: p.id, type: c.type, kind });
    const byDue = (a: CardState, b: CardState) => a.fsrs.due.getTime() - b.fsrs.due.getTime();

    const learn = existing
      .filter((c) => (c.fsrs.state === State.Learning || c.fsrs.state === State.Relearning) && c.fsrs.due.getTime() <= learnCutoff)
      .sort(byDue)[0];
    if (learn) {
      learning.push([learn.fsrs.due.getTime(), item(learn, "learning")]);
      continue;
    }
    if (studied.has(p.id)) continue;

    const due = existing.filter((c) => c.fsrs.state === State.Review && c.fsrs.due.getTime() <= reviewCutoff).sort(byDue)[0];
    if (due) {
      review.push([due.fsrs.due.getTime(), item(due, "review")]);
      continue;
    }

    const nextType = CARD_TYPES.find((t) => !state.cards[cardId(p.id, t)]);
    if (nextType) fresh.push({ id: cardId(p.id, nextType), problemId: p.id, type: nextType, kind: "new" });
  }

  const sorted = (xs: [number, QueueItem][]) => xs.sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  return [...sorted(learning), ...sorted(review), ...fresh.slice(0, newCardsRemaining(state, now))];
}

export function buildSession(state: AppState, problems: readonly Problem[], now: Date): QueueItem[] {
  return availableCards(state, problems, now).slice(0, state.settings.sessionSize);
}

export function deckCounts(state: AppState, problems: readonly Problem[], now: Date) {
  const items = availableCards(state, problems, now);
  return {
    due: items.filter((i) => i.kind !== "new").length,
    new: items.filter((i) => i.kind === "new").length,
  };
}

/** Record a grade: update (or create) the card, append to the log, and count new cards introduced today. */
export function applyGrade(state: AppState, item: Pick<QueueItem, "id" | "problemId" | "type">, grade: Grade, now: Date) {
  const prev = state.cards[item.id];
  const fsrs = gradeCard(prev?.fsrs ?? newFsrsCard(now), grade, now);
  const card: CardState = { id: item.id, problemId: item.problemId, type: item.type, fsrs };

  const today = dayKey(now);
  const introducedToday = state.daily.date === today ? state.daily.newIntroduced : 0;

  const next: AppState = {
    ...state,
    cards: { ...state.cards, [item.id]: card },
    log: [...state.log, { cardId: item.id, rating: grade, reviewedAt: now.toISOString() }],
    daily: { date: today, newIntroduced: introducedToday + (prev ? 0 : 1) },
  };
  return { state: next, card };
}

/** Should this card come back later in the same session? */
export function isDueWithinSession(card: CardState, now: Date): boolean {
  return card.fsrs.due.getTime() <= now.getTime() + LEARN_AHEAD_MS;
}

/** Consecutive study days ending today (or yesterday, if you haven't studied yet today). */
export function streak(state: AppState, now: Date): number {
  const days = new Set(state.log.map((e) => dayKey(new Date(e.reviewedAt))));
  let day = dayKey(now);
  if (!days.has(day)) day = previousDayKey(day);
  let n = 0;
  while (days.has(day)) {
    n++;
    day = previousDayKey(day);
  }
  return n;
}

export function setActive(state: AppState, ids: readonly string[], on: boolean): AppState {
  const active = new Set(state.active);
  for (const id of ids) {
    if (on) active.add(id);
    else active.delete(id);
  }
  return { ...state, active: [...active] };
}
