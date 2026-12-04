import { describe, expect, it } from "vitest";
import { CATEGORIES, PATTERNS } from "../types";
import { SEED_PROBLEMS } from "./index";

describe("seed problems", () => {
  it("have unique ids and LeetCode numbers", () => {
    expect(new Set(SEED_PROBLEMS.map((p) => p.id)).size).toBe(SEED_PROBLEMS.length);
    expect(new Set(SEED_PROBLEMS.map((p) => p.lcNumber)).size).toBe(SEED_PROBLEMS.length);
  });

  it.each(SEED_PROBLEMS.map((p) => [p.title, p] as const))("%s is complete and well-formed", (_, p) => {
    expect(p.url).toBe(`https://leetcode.com/problems/${p.id}/`);
    expect(CATEGORIES).toContain(p.category);
    expect(PATTERNS).toContain(p.pattern);
    for (const field of ["summary", "insight", "skeleton", "trap", "time", "space"] as const) {
      expect(p[field].trim(), field).not.toBe("");
    }
    expect(p.time).toMatch(/^O\(/);
    expect(p.space).toMatch(/^O\(/);
    expect(p.skeleton).not.toMatch(/\t/); // Python indentation must be spaces
  });
});
