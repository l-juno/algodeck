import type { Card as FSRSCard } from "ts-fsrs";

export type Difficulty = "Easy" | "Medium" | "Hard";

/** NeetCode roadmap categories, in roadmap order. */
export const CATEGORIES = [
  "Arrays & Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Binary Search",
  "Linked List",
  "Trees",
  "Heap / Priority Queue",
  "Backtracking",
  "Tries",
  "Graphs",
  "Advanced Graphs",
  "1-D Dynamic Programming",
  "2-D Dynamic Programming",
  "Greedy",
  "Intervals",
  "Math & Geometry",
  "Bit Manipulation",
] as const;
export type Category = (typeof CATEGORIES)[number];

/** Finer-grained solution patterns, used as answers on Pattern cards. */
export const PATTERNS = [
  "Hash map / set",
  "Counting / bucket sort",
  "Prefix / suffix",
  "Two pointers",
  "Sliding window",
  "Stack",
  "Monotonic stack / deque",
  "Binary search",
  "Binary search on answer",
  "Fast & slow pointers",
  "Linked list manipulation",
  "Tree DFS",
  "Tree BFS",
  "BST property",
  "Heap / top-k",
  "Two heaps",
  "Backtracking",
  "Trie",
  "Grid DFS/BFS",
  "Graph BFS (shortest path)",
  "Topological sort",
  "Union find",
  "Dijkstra",
  "Minimum spanning tree",
  "1D DP",
  "2D DP",
  "Kadane",
  "Greedy",
  "Intervals (sort + sweep)",
  "Matrix simulation",
  "Math",
  "Bit manipulation",
  "Design",
] as const;
export type Pattern = (typeof PATTERNS)[number];

/** One problem = one note. Each note produces one card per CardType. */
export interface Problem {
  /** LeetCode slug, e.g. "longest-substring-without-repeating-characters". */
  id: string;
  lcNumber: number;
  title: string;
  url: string;
  difficulty: Difficulty;
  category: Category;
  pattern: Pattern;
  /** 1–2 sentences in our own words describing the problem (not the solution). */
  summary: string;
  /** The "aha" — one idea that makes the solution click. */
  insight: string;
  /** Python setup + loop shape, ~3–8 lines. Not the full solution. */
  skeleton: string;
  /** Edge case, off-by-one, or tempting wrong approach. */
  trap: string;
  time: string;
  space: string;
  /** True for problems the user added (not from the NeetCode seed). */
  custom?: boolean;
}

/** Card types in the order new cards are introduced for a problem. */
export const CARD_TYPES = ["pattern", "insight", "skeleton", "trap", "complexity"] as const;
export type CardType = (typeof CARD_TYPES)[number];

export type CardId = `${string}:${CardType}`;

export interface CardState {
  id: CardId;
  problemId: string;
  type: CardType;
  fsrs: FSRSCard;
}

export interface Settings {
  sessionSize: number;
  newPerDay: number;
}

export interface ReviewLogEntry {
  cardId: CardId;
  /** ts-fsrs Rating: 1 Again, 2 Hard, 3 Good, 4 Easy. */
  rating: 1 | 2 | 3 | 4;
  reviewedAt: string; // ISO timestamp
}

/** Everything persisted on-device (localStorage["algodeck:v1"]). */
export interface AppState {
  version: 1;
  active: string[];
  cards: Record<CardId, CardState>;
  overrides: Record<string, Partial<Problem>>;
  customProblems: Problem[];
  log: ReviewLogEntry[];
  settings: Settings;
  daily: { date: string; newIntroduced: number };
}
