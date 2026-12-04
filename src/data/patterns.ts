import type { Pattern } from "./types";

/**
 * Patterns that are easy to confuse with each other. Pattern-card distractors are drawn
 * from here first, so the wrong options are plausible rather than obviously unrelated.
 */
export const NEAR: Record<Pattern, Pattern[]> = {
  "Hash map / set": ["Counting / bucket sort", "Two pointers", "Sliding window", "Prefix / suffix"],
  "Counting / bucket sort": ["Hash map / set", "Heap / top-k", "Greedy"],
  "Prefix / suffix": ["Sliding window", "Two pointers", "1D DP", "Kadane"],
  "Two pointers": ["Sliding window", "Binary search", "Hash map / set", "Fast & slow pointers"],
  "Sliding window": ["Two pointers", "Prefix / suffix", "Hash map / set", "Monotonic stack / deque"],
  Stack: ["Monotonic stack / deque", "Backtracking", "Two pointers"],
  "Monotonic stack / deque": ["Stack", "Sliding window", "Heap / top-k", "Two pointers"],
  "Binary search": ["Binary search on answer", "Two pointers", "BST property"],
  "Binary search on answer": ["Binary search", "Greedy", "Two pointers"],
  "Fast & slow pointers": ["Two pointers", "Linked list manipulation", "Hash map / set"],
  "Linked list manipulation": ["Fast & slow pointers", "Two pointers", "Design"],
  "Tree DFS": ["Tree BFS", "BST property", "Backtracking"],
  "Tree BFS": ["Tree DFS", "Graph BFS (shortest path)", "Grid DFS/BFS"],
  "BST property": ["Tree DFS", "Binary search", "Tree BFS"],
  "Heap / top-k": ["Two heaps", "Counting / bucket sort", "Greedy", "Monotonic stack / deque"],
  "Two heaps": ["Heap / top-k", "Binary search", "Design"],
  Backtracking: ["Tree DFS", "1D DP", "Grid DFS/BFS", "Stack"],
  Trie: ["Hash map / set", "Backtracking", "Design"],
  "Grid DFS/BFS": ["Graph BFS (shortest path)", "Union find", "Backtracking", "Tree DFS"],
  "Graph BFS (shortest path)": ["Grid DFS/BFS", "Dijkstra", "Tree BFS", "Topological sort"],
  "Topological sort": ["Grid DFS/BFS", "Union find", "Graph BFS (shortest path)"],
  "Union find": ["Grid DFS/BFS", "Topological sort", "Minimum spanning tree"],
  Dijkstra: ["Graph BFS (shortest path)", "Minimum spanning tree", "Heap / top-k"],
  "Minimum spanning tree": ["Dijkstra", "Union find", "Greedy"],
  "1D DP": ["2D DP", "Greedy", "Backtracking", "Kadane"],
  "2D DP": ["1D DP", "Backtracking", "Grid DFS/BFS"],
  Kadane: ["1D DP", "Greedy", "Prefix / suffix", "Sliding window"],
  Greedy: ["1D DP", "Intervals (sort + sweep)", "Heap / top-k", "Kadane"],
  "Intervals (sort + sweep)": ["Greedy", "Heap / top-k", "Two pointers"],
  "Matrix simulation": ["Math", "Two pointers", "Grid DFS/BFS"],
  Math: ["Bit manipulation", "Matrix simulation", "Hash map / set"],
  "Bit manipulation": ["Math", "Hash map / set", "Counting / bucket sort"],
  Design: ["Hash map / set", "Heap / top-k", "Linked list manipulation"],
};
