import { describe, expect, it } from "vitest";
import { SEED_PROBLEMS } from "../data/problems";
import type { AppState, CardId } from "../data/types";
import {
  applyGrade,
  availableCards,
  buildSession,
  cardId,
  deckCounts,
  isDueWithinSession,
  problemIdOf,
  resolveProblems,
  setActive,
  streak,
} from "./deck";
import { Rating } from "./scheduler";
import { defaultState } from "./storage";

const T0 = new Date(2026, 11, 3, 9, 0); // 9 AM local
const at = (minutes: number) => new Date(T0.getTime() + minutes * 60_000);
const days = (n: number) => at(n * 24 * 60);
const problems = SEED_PROBLEMS;
const ids = problems.map((p) => p.id);

function withActive(n: number, overrides: Partial<AppState> = {}): AppState {
  return { ...setActive(defaultState(), ids.slice(0, n), true), ...overrides };
}

describe("ids", () => {
  it("round-trips problem ids, including ones with digits and dashes", () => {
    expect(problemIdOf(cardId("3sum", "trap"))).toBe("3sum");
  });
});

describe("availableCards", () => {
  it("ignores inactive problems", () => {
    expect(availableCards(defaultState(), problems, T0)).toEqual([]);
  });

  it("introduces the first card type of each active problem, in roadmap order", () => {
    const items = availableCards(withActive(3), problems, T0);
    expect(items.map((i) => i.id)).toEqual(ids.slice(0, 3).map((id) => cardId(id, "pattern")));
    expect(items.every((i) => i.kind === "new")).toBe(true);
  });

  it("caps new cards by newPerDay, counting ones already introduced today", () => {
    let s = withActive(14, { settings: { sessionSize: 50, newPerDay: 4 } });
    expect(availableCards(s, problems, T0)).toHaveLength(4);
    s = applyGrade(s, { id: cardId(ids[0]!, "pattern"), problemId: ids[0]!, type: "pattern" }, Rating.Easy, T0).state;
    expect(availableCards(s, problems, at(1)).filter((i) => i.kind === "new")).toHaveLength(3);
  });

  it("shows at most one card per problem per day", () => {
    let s = withActive(1);
    const first = availableCards(s, problems, T0)[0]!;
    s = applyGrade(s, first, Rating.Easy, T0).state; // Easy graduates straight to review
    expect(availableCards(s, problems, at(1))).toEqual([]); // sibling held back
    const tomorrow = availableCards(s, problems, days(1));
    expect(tomorrow.map((i) => i.type)).toEqual(["insight"]);
  });

  it("brings learning cards back within the session, ahead of everything else", () => {
    let s = withActive(3);
    const first = availableCards(s, problems, T0)[0]!;
    const { state, card } = applyGrade(s, first, Rating.Again, T0);
    s = state;
    expect(isDueWithinSession(card, T0)).toBe(true);
    const items = availableCards(s, problems, at(1));
    expect(items[0]).toMatchObject({ id: first.id, kind: "learning" });
    expect(items.slice(1).every((i) => i.problemId !== first.problemId)).toBe(true);
  });

  it("orders due reviews most-overdue first", () => {
    let s = withActive(3);
    const [a, b, c] = availableCards(s, problems, T0);
    for (const item of [a!, b!, c!]) s = applyGrade(s, item, Rating.Easy, T0).state;
    // Pin due dates (fuzz makes real intervals slightly random): b most overdue, then c; a not due yet.
    const due = { [a!.id]: days(90), [b!.id]: days(10), [c!.id]: days(20) };
    for (const [id, d] of Object.entries(due)) {
      const card = s.cards[id as CardId]!;
      s = { ...s, cards: { ...s.cards, [id]: { ...card, fsrs: { ...card.fsrs, due: d } } } };
    }
    const reviews = availableCards(s, problems, days(30)).filter((i) => i.kind === "review");
    expect(reviews.map((i) => i.problemId)).toEqual([b!.problemId, c!.problemId]);
  });
});

describe("buildSession / deckCounts", () => {
  it("limits the session to sessionSize and counts due vs new", () => {
    const s = withActive(14, { settings: { sessionSize: 5, newPerDay: 10 } });
    expect(buildSession(s, problems, T0)).toHaveLength(5);
    expect(deckCounts(s, problems, T0)).toEqual({ due: 0, new: 10 });
  });
});

describe("applyGrade", () => {
  it("logs the review and resets the daily counter on a new day", () => {
    let s = withActive(2);
    const [a, b] = availableCards(s, problems, T0);
    s = applyGrade(s, a!, Rating.Good, T0).state;
    expect(s.log).toHaveLength(1);
    expect(s.daily.newIntroduced).toBe(1);
    s = applyGrade(s, b!, Rating.Good, days(1)).state;
    expect(s.daily.newIntroduced).toBe(1);
  });

  it("does not count re-grading an existing card as a new introduction", () => {
    let s = withActive(1);
    const a = availableCards(s, problems, T0)[0]!;
    s = applyGrade(s, a, Rating.Again, T0).state;
    s = applyGrade(s, a, Rating.Good, at(2)).state;
    expect(s.daily.newIntroduced).toBe(1);
  });
});

describe("streak", () => {
  it("counts consecutive study days, allowing today to be pending", () => {
    let s = withActive(5);
    expect(streak(s, T0)).toBe(0);
    for (let d = 0; d < 3; d++) {
      const item = availableCards(s, problems, days(d))[0]!;
      s = applyGrade(s, item, Rating.Good, days(d)).state;
    }
    expect(streak(s, days(2))).toBe(3);
    expect(streak(s, days(3))).toBe(3); // haven't studied yet today
    expect(streak(s, days(4))).toBe(0); // missed a day
  });
});

describe("resolveProblems", () => {
  it("applies overrides without letting them change the id, then appends custom problems", () => {
    const custom = { ...problems[0]!, id: "my-problem", custom: true };
    const s: AppState = {
      ...defaultState(),
      overrides: { "two-sum": { insight: "my words", id: "hacked" } },
      customProblems: [custom],
    };
    const out = resolveProblems(s, problems);
    expect(out.find((p) => p.id === "two-sum")!.insight).toBe("my words");
    expect(out.find((p) => p.id === "hacked")).toBeUndefined();
    expect(out.at(-1)!.id).toBe("my-problem");
  });
});
