import { describe, expect, it } from "vitest";
import { NEAR } from "../data/patterns";
import { PATTERNS, type Problem } from "../data/types";
import { complexityChoices, complexityLabel, patternChoices } from "./choices";

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 2 ** 32;
    return seed / 2 ** 32;
  };
}

function problem(id: string, time: string, space: string, category: Problem["category"] = "Two Pointers"): Problem {
  return {
    id, lcNumber: 1, title: id, url: "", difficulty: "Easy", category, pattern: "Two pointers",
    summary: "", insight: "", skeleton: "", trap: "", time, space,
  };
}

describe("NEAR", () => {
  it("covers every pattern, without self-references or unknown patterns", () => {
    for (const p of PATTERNS) {
      expect(NEAR[p].length).toBeGreaterThanOrEqual(2);
      expect(NEAR[p]).not.toContain(p);
      for (const n of NEAR[p]) expect(PATTERNS).toContain(n);
    }
  });
});

describe("patternChoices", () => {
  it("returns 4 distinct options including the answer, 2 of them from NEAR", () => {
    for (let s = 0; s < 50; s++) {
      for (const p of PATTERNS) {
        const { options, correct } = patternChoices(p, seeded(s));
        expect(correct).toBe(p);
        expect(options).toHaveLength(4);
        expect(new Set(options).size).toBe(4);
        expect(options).toContain(p);
        const near = options.filter((o) => (NEAR[p] as string[]).includes(o));
        expect(near.length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("complexityChoices", () => {
  it("prefers same-category distractors and never repeats the answer", () => {
    const target = problem("a", "O(n)", "O(1)");
    const all = [
      target,
      problem("b", "O(n²)", "O(1)"),
      problem("c", "O(n)", "O(1)"), // same as answer — must not appear twice
      problem("d", "O(n log n)", "O(1)"),
      problem("e", "O(n)", "O(n)"),
      problem("f", "O(2ⁿ)", "O(n)", "Backtracking"),
    ];
    for (let s = 0; s < 50; s++) {
      const { options, correct } = complexityChoices(target, all, seeded(s));
      expect(correct).toBe(complexityLabel(target));
      expect(options).toHaveLength(4);
      expect(new Set(options).size).toBe(4);
      expect(options).not.toContain(complexityLabel(all[5]!)); // other category not needed
    }
  });

  it("falls back to generic complexities for a tiny deck", () => {
    const only = problem("solo", "O(n)", "O(1)");
    const { options } = complexityChoices(only, [only], seeded(1));
    expect(options).toHaveLength(4);
    expect(new Set(options).size).toBe(4);
  });
});
