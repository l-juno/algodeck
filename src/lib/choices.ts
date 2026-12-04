import { NEAR } from "../data/patterns";
import { PATTERNS, type Pattern, type Problem } from "../data/types";

export type Rng = () => number;

export interface Choices {
  options: string[];
  correct: string;
}

function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Take up to `n` items from `pools` in priority order, skipping anything already taken. */
function pick(pools: readonly (readonly string[])[], taken: Set<string>, n: number, rng: Rng): string[] {
  const out: string[] = [];
  for (const pool of pools) {
    for (const item of shuffle(pool, rng)) {
      if (out.length === n) return out;
      if (taken.has(item)) continue;
      taken.add(item);
      out.push(item);
    }
  }
  return out;
}

const DISTRACTORS = 3;

/** Correct pattern + 2 easily-confused patterns + 1 random one, shuffled. */
export function patternChoices(pattern: Pattern, rng: Rng = Math.random): Choices {
  const taken = new Set<string>([pattern]);
  const near = pick([NEAR[pattern]], taken, 2, rng);
  const rest = pick([PATTERNS], taken, DISTRACTORS - near.length, rng);
  return { correct: pattern, options: shuffle([pattern, ...near, ...rest], rng) };
}

export function complexityLabel(p: Pick<Problem, "time" | "space">): string {
  return `${p.time} time · ${p.space} space`;
}

/** Common complexity pairs used when the deck itself doesn't offer enough distinct options. */
const GENERIC_COMPLEXITIES = [
  ["O(n)", "O(1)"],
  ["O(n)", "O(n)"],
  ["O(n log n)", "O(1)"],
  ["O(n log n)", "O(n)"],
  ["O(n²)", "O(1)"],
  ["O(n²)", "O(n)"],
  ["O(log n)", "O(1)"],
  ["O(n · k)", "O(n)"],
  ["O(2ⁿ)", "O(n)"],
].map(([time, space]) => complexityLabel({ time: time!, space: space! }));

/** Correct complexity + distractors from the same category, then other problems, then generic. */
export function complexityChoices(problem: Problem, all: readonly Problem[], rng: Rng = Math.random): Choices {
  const correct = complexityLabel(problem);
  const sameCategory = all.filter((p) => p.category === problem.category).map(complexityLabel);
  const others = all.map(complexityLabel);
  const taken = new Set([correct]);
  const distractors = pick([sameCategory, others, GENERIC_COMPLEXITIES], taken, DISTRACTORS, rng);
  return { correct, options: shuffle([correct, ...distractors], rng) };
}
