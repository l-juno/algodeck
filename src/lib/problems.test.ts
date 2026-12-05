import { describe, expect, it } from "vitest";
import { SEED_PROBLEMS } from "../data/problems";
import { applyGrade, resolveProblems, setActive } from "./deck";
import {
  addCustomProblem,
  deleteCustomProblem,
  draftFromJson,
  draftOf,
  emptyDraft,
  normalizeDraft,
  resetAllProgress,
  resetProblemProgress,
  revertProblem,
  saveProblemEdit,
  slugify,
  validateDraft,
  type ProblemDraft,
} from "./problems";
import { Rating } from "./scheduler";
import { defaultState } from "./storage";

const now = new Date(2026, 11, 3, 9, 0);
const seed = SEED_PROBLEMS;
const first = seed[0]!;

const fullDraft = (over: Partial<ProblemDraft> = {}): ProblemDraft => ({
  ...emptyDraft(),
  title: "Frog Jump",
  summary: "Can the frog cross the river?",
  insight: "Track the furthest reachable index.",
  skeleton: "reach = 0\nfor i, n in enumerate(nums):",
  trap: "Stop if i > reach.",
  time: "O(n)",
  space: "O(1)",
  ...over,
});

describe("editing seed problems", () => {
  it("stores only changed fields as an override", () => {
    const state = saveProblemEdit(defaultState(), seed, first.id, { ...draftOf(first), insight: "Mine." });
    expect(state.overrides[first.id]).toEqual({ insight: "Mine." });
    expect(resolveProblems(state, seed)[0]!.insight).toBe("Mine.");
  });

  it("drops the override when the edit matches the seed again", () => {
    let state = saveProblemEdit(defaultState(), seed, first.id, { ...draftOf(first), trap: "x" });
    state = saveProblemEdit(state, seed, first.id, draftOf(first));
    expect(state.overrides).toEqual({});
  });

  it("reverts to the seed", () => {
    const state = saveProblemEdit(defaultState(), seed, first.id, { ...draftOf(first), trap: "x" });
    expect(revertProblem(state, first.id).overrides).toEqual({});
  });
});

describe("custom problems", () => {
  it("are added with a unique slug, marked custom, and put in the deck", () => {
    let { state, id } = addCustomProblem(defaultState(), seed, fullDraft());
    expect(id).toBe("frog-jump");
    ({ state, id } = addCustomProblem(state, resolveProblems(state, seed), fullDraft()));
    expect(id).toBe("frog-jump-2");
    expect(state.customProblems.map((p) => p.custom)).toEqual([true, true]);
    expect(state.active).toEqual(["frog-jump", "frog-jump-2"]);
    expect(state.customProblems[0]!.url).toBe("https://leetcode.com/problems/frog-jump/");
  });

  it("are edited in place, keeping their id", () => {
    const added = addCustomProblem(defaultState(), seed, fullDraft());
    const state = saveProblemEdit(added.state, seed, added.id, fullDraft({ title: "Frog Jump I" }));
    expect(state.customProblems).toHaveLength(1);
    expect(state.customProblems[0]).toMatchObject({ id: "frog-jump", title: "Frog Jump I", custom: true });
    expect(state.overrides).toEqual({});
  });

  it("are deleted along with their cards", () => {
    const added = addCustomProblem(defaultState(), seed, fullDraft());
    const graded = applyGrade(added.state, { id: "frog-jump:pattern", problemId: "frog-jump", type: "pattern" }, Rating.Good, now).state;
    const state = deleteCustomProblem(graded, "frog-jump");
    expect(state.customProblems).toEqual([]);
    expect(state.active).toEqual([]);
    expect(state.cards).toEqual({});
    expect(state.log).toHaveLength(1); // history kept for the streak
  });
});

describe("progress resets", () => {
  const graded = () => {
    let state = setActive(defaultState(), [seed[0]!.id, seed[1]!.id], true);
    for (const p of [seed[0]!, seed[1]!]) {
      state = applyGrade(state, { id: `${p.id}:pattern`, problemId: p.id, type: "pattern" }, Rating.Good, now).state;
    }
    return state;
  };

  it("resets one problem's cards", () => {
    const state = resetProblemProgress(graded(), seed[0]!.id);
    expect(Object.keys(state.cards)).toEqual([`${seed[1]!.id}:pattern`]);
  });

  it("resets everything but keeps the deck and settings", () => {
    const state = resetAllProgress({ ...graded(), settings: { sessionSize: 20, newPerDay: 5 } });
    expect(state.cards).toEqual({});
    expect(state.log).toEqual([]);
    expect(state.active).toHaveLength(2);
    expect(state.settings).toEqual({ sessionSize: 20, newPerDay: 5 });
  });
});

describe("drafts", () => {
  it("normalizes whitespace and tabs", () => {
    const d = normalizeDraft(fullDraft({ title: "  Frog Jump ", skeleton: "\n\nfor x in y:\n\tpass   \n\n" }));
    expect(d.title).toBe("Frog Jump");
    expect(d.skeleton).toBe("for x in y:\n    pass");
  });

  it("flags missing required fields and bad URLs", () => {
    expect(validateDraft(fullDraft())).toEqual({});
    expect(validateDraft(emptyDraft())).toMatchObject({ title: "Required", insight: "Required" });
    expect(validateDraft(fullDraft({ url: "leetcode.com" }))).toEqual({ url: "Must start with http(s)://" });
  });

  it("slugifies titles", () => {
    expect(slugify("Two Sum II - Input Array Is Sorted")).toBe("two-sum-ii-input-array-is-sorted");
  });

  it("fills a draft from pasted JSON", () => {
    const d = draftFromJson('{"title":"Frog Jump","lcNumber":55,"category":"Greedy","pattern":"Greedy"}', emptyDraft());
    expect(d).toMatchObject({ title: "Frog Jump", lcNumber: 55, category: "Greedy", pattern: "Greedy", difficulty: "Medium" });
  });

  it("reports invalid JSON values instead of ignoring them", () => {
    expect(() => draftFromJson("not json", emptyDraft())).toThrow("valid JSON");
    expect(() => draftFromJson('{"category":"Greed","insight":3}', emptyDraft())).toThrow("insight, category");
  });
});
