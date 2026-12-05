import {
  CATEGORIES,
  PATTERNS,
  type AppState,
  type Category,
  type Difficulty,
  type Pattern,
  type Problem,
} from "../data/types";

/** The fields a user can edit. `id` is fixed (cards are keyed by it) and `custom` is bookkeeping. */
export type ProblemDraft = Omit<Problem, "id" | "custom">;

export const DRAFT_FIELDS = [
  "title",
  "lcNumber",
  "url",
  "difficulty",
  "category",
  "pattern",
  "summary",
  "insight",
  "skeleton",
  "trap",
  "time",
  "space",
] as const satisfies readonly (keyof ProblemDraft)[];

const TEXT_FIELDS = ["title", "url", "summary", "insight", "skeleton", "trap", "time", "space"] as const;
const REQUIRED = ["title", "summary", "insight", "skeleton", "trap", "time", "space"] as const;
const DIFFICULTIES: readonly Difficulty[] = ["Easy", "Medium", "Hard"];

export function emptyDraft(): ProblemDraft {
  return {
    title: "",
    lcNumber: 0,
    url: "",
    difficulty: "Medium",
    category: "Arrays & Hashing",
    pattern: "Hash map / set",
    summary: "",
    insight: "",
    skeleton: "",
    trap: "",
    time: "",
    space: "",
  };
}

export function draftOf(p: Problem): ProblemDraft {
  const { id: _id, custom: _custom, ...draft } = p;
  return draft;
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const leetcodeUrl = (slug: string) => `https://leetcode.com/problems/${slug}/`;

/** Trim fields, turn tabs into 4 spaces in the skeleton, and fill in a LeetCode URL if blank. */
export function normalizeDraft(d: ProblemDraft): ProblemDraft {
  const out = { ...d };
  for (const f of TEXT_FIELDS) out[f] = out[f].trim();
  out.skeleton = d.skeleton
    .replace(/\t/g, "    ")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/^\n+|\n+$/g, "");
  if (!out.url && out.title) out.url = leetcodeUrl(slugify(out.title));
  out.lcNumber = Number.isFinite(out.lcNumber) && out.lcNumber > 0 ? Math.floor(out.lcNumber) : 0;
  return out;
}

/** Field → error message. Empty object means the draft can be saved. */
export function validateDraft(d: ProblemDraft): Partial<Record<keyof ProblemDraft, string>> {
  const errors: Partial<Record<keyof ProblemDraft, string>> = {};
  for (const f of REQUIRED) if (!d[f].trim()) errors[f] = "Required";
  if (d.url.trim() && !/^https?:\/\//.test(d.url.trim())) errors.url = "Must start with http(s)://";
  return errors;
}

/** Only the fields that differ from the seed, so later seed fixes still come through for the rest. */
export function diffFromSeed(seed: Problem, draft: ProblemDraft): Partial<Problem> {
  const diff: Partial<Problem> = {};
  for (const f of DRAFT_FIELDS) {
    if (draft[f] !== seed[f]) (diff as Record<string, unknown>)[f] = draft[f];
  }
  return diff;
}

/** Save an edit: an override for seed problems, an in-place replacement for custom ones. */
export function saveProblemEdit(state: AppState, seed: readonly Problem[], id: string, draft: ProblemDraft): AppState {
  const d = normalizeDraft(draft);
  const original = seed.find((p) => p.id === id);
  if (original) {
    const overrides = { ...state.overrides };
    const diff = diffFromSeed(original, d);
    if (Object.keys(diff).length === 0) delete overrides[id];
    else overrides[id] = diff;
    return { ...state, overrides };
  }
  return {
    ...state,
    customProblems: state.customProblems.map((p) => (p.id === id ? { ...d, id, custom: true } : p)),
  };
}

export function revertProblem(state: AppState, id: string): AppState {
  const overrides = { ...state.overrides };
  delete overrides[id];
  return { ...state, overrides };
}

/** Add a problem of your own. It goes straight into the deck, since you've presumably solved it. */
export function addCustomProblem(state: AppState, existing: readonly Problem[], draft: ProblemDraft) {
  const d = normalizeDraft(draft);
  const taken = new Set(existing.map((p) => p.id));
  const base = slugify(d.title) || "problem";
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  const problem: Problem = { ...d, id, custom: true };
  return {
    id,
    state: { ...state, customProblems: [...state.customProblems, problem], active: [...state.active, id] },
  };
}

/** Remove a custom problem along with its cards. Review history stays so the streak is unaffected. */
export function deleteCustomProblem(state: AppState, id: string): AppState {
  return {
    ...resetProblemProgress(state, id),
    customProblems: state.customProblems.filter((p) => p.id !== id),
    active: state.active.filter((a) => a !== id),
  };
}

/** Forget scheduling for one problem's cards; they come back as new. */
export function resetProblemProgress(state: AppState, id: string): AppState {
  const cards = Object.fromEntries(Object.entries(state.cards).filter(([, c]) => c.problemId !== id));
  return { ...state, cards: cards as AppState["cards"] };
}

/** Forget all scheduling and history, keeping the deck, edits, custom problems and settings. */
export function resetAllProgress(state: AppState): AppState {
  return { ...state, cards: {}, log: [], daily: { date: "", newIntroduced: 0 } };
}

/**
 * Read a pasted JSON note into a draft. Missing fields keep their current value; fields that
 * are present but invalid are reported, so a typo in the category isn't silently ignored.
 */
export function draftFromJson(json: string, base: ProblemDraft): ProblemDraft {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    throw new Error("That isn't valid JSON.");
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Expected a JSON object.");
  const obj = raw as Record<string, unknown>;
  const out = { ...base };
  const bad: string[] = [];

  for (const f of TEXT_FIELDS) {
    if (obj[f] === undefined) continue;
    if (typeof obj[f] === "string") out[f] = obj[f];
    else bad.push(f);
  }
  if (obj.lcNumber !== undefined) {
    const n = Number(obj.lcNumber);
    if (Number.isFinite(n)) out.lcNumber = n;
    else bad.push("lcNumber");
  }
  const pick = <T extends string>(field: string, allowed: readonly T[], set: (v: T) => void) => {
    if (obj[field] === undefined) return;
    if (allowed.includes(obj[field] as T)) set(obj[field] as T);
    else bad.push(field);
  };
  pick<Difficulty>("difficulty", DIFFICULTIES, (v) => (out.difficulty = v));
  pick<Category>("category", CATEGORIES, (v) => (out.category = v));
  pick<Pattern>("pattern", PATTERNS, (v) => (out.pattern = v));

  if (bad.length) throw new Error(`Invalid value for: ${bad.join(", ")}`);
  return out;
}
