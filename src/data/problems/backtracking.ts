import type { Problem } from "../types";

const category = "Backtracking" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const backtracking: Problem[] = [
  {
    id: "subsets",
    lcNumber: 78,
    title: "Subsets",
    url: lc("subsets"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Return every subset of an array of distinct numbers.",
    insight: "For each element, branch twice: include it or skip it. Every leaf of that decision tree is one subset.",
    skeleton: `out, cur = [], []
def go(i):
    if i == len(nums):
        out.append(cur[:])
        return
    cur.append(nums[i])
    go(i + 1)
    cur.pop()
    go(i + 1)
go(0)`,
    trap: "Append a copy (cur[:]); appending cur itself leaves you with many references to one list that ends empty.",
    time: "O(n·2^n)",
    space: "O(n)",
  },
  {
    id: "combination-sum",
    lcNumber: 39,
    title: "Combination Sum",
    url: lc("combination-sum"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "List all combinations of distinct candidates (each usable any number of times) that sum to target.",
    insight:
      "Pick candidates in non-decreasing index order: after choosing candidates[i], recurse starting from i again (reuse allowed) but never earlier, so each combination appears once.",
    skeleton: `out, cur = [], []
def go(start, remaining):
    if remaining == 0:
        out.append(cur[:])
        return
    for i in range(start, len(candidates)):
        if candidates[i] <= remaining:
            cur.append(candidates[i])
            go(i, remaining - candidates[i])
            cur.pop()
go(0, target)`,
    trap: "Recursing from 0 each time yields duplicates like [2,3] and [3,2]; recursing from i + 1 forbids reuse.",
    time: "O(n^(t/m))",
    space: "O(t/m)",
  },
  {
    id: "permutations",
    lcNumber: 46,
    title: "Permutations",
    url: lc("permutations"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Return every ordering of an array of distinct numbers.",
    insight: "Fill positions one at a time, choosing any number not used yet; undo the choice after recursing.",
    skeleton: `out, cur, used = [], [], [False] * len(nums)
def go():
    if len(cur) == len(nums):
        out.append(cur[:])
        return
    for i, x in enumerate(nums):
        if not used[i]:
            used[i] = True
            cur.append(x)
            go()
            cur.pop()
            used[i] = False
go()`,
    trap: "Undo both the append and the used flag. Copy cur when recording.",
    time: "O(n·n!)",
    space: "O(n)",
  },
  {
    id: "subsets-ii",
    lcNumber: 90,
    title: "Subsets II",
    url: lc("subsets-ii"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Return every distinct subset of an array that may contain duplicates.",
    insight:
      "Sort first. When you decide to skip a value, skip all its copies too; otherwise identical subsets get generated from different copies.",
    skeleton: `nums.sort()
out, cur = [], []
def go(i):
    if i == len(nums):
        out.append(cur[:])
        return
    cur.append(nums[i])
    go(i + 1)
    cur.pop()
    while i + 1 < len(nums) and nums[i + 1] == nums[i]:
        i += 1
    go(i + 1)
go(0)`,
    trap: "Without sorting, duplicates aren't adjacent and the skip doesn't work. Converting results to a set of tuples is a slow workaround.",
    time: "O(n·2^n)",
    space: "O(n)",
  },
  {
    id: "combination-sum-ii",
    lcNumber: 40,
    title: "Combination Sum II",
    url: lc("combination-sum-ii"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "List the distinct combinations of candidates (which may repeat; each used at most once) that sum to target.",
    insight:
      "Sort, recurse from i + 1 (each element once), and within one loop level skip a value equal to the previous one so the same combination isn't started twice.",
    skeleton: `candidates.sort()
out, cur = [], []
def go(start, remaining):
    if remaining == 0:
        out.append(cur[:])
        return
    for i in range(start, len(candidates)):
        if i > start and candidates[i] == candidates[i - 1]:
            continue
        if candidates[i] > remaining:
            break
        cur.append(candidates[i])
        go(i + 1, remaining - candidates[i])
        cur.pop()
go(0, target)`,
    trap: "Skip duplicates only when i > start (same level). Skipping at deeper levels would forbid using two equal values together, e.g. [1, 1, 6].",
    time: "O(n·2^n)",
    space: "O(n)",
  },
  {
    id: "word-search",
    lcNumber: 79,
    title: "Word Search",
    url: lc("word-search"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Decide whether a word can be traced on a letter grid through adjacent cells, using each cell at most once.",
    insight:
      "Start a DFS from each cell, matching one letter per step. Mark a cell as used while it's on the current path and unmark it when you backtrack.",
    skeleton: `def dfs(r, c, i):
    if i == len(word):
        return True
    if not (0 <= r < R and 0 <= c < C) or board[r][c] != word[i]:
        return False
    board[r][c] = "#"
    found = any(dfs(r + dr, c + dc, i + 1) for dr, dc in DIRS)
    board[r][c] = word[i]
    return found`,
    trap: "Restore the cell after exploring, or later starting points see a corrupted board.",
    time: "O(m·n·4^L)",
    space: "O(L)",
  },
  {
    id: "palindrome-partitioning",
    lcNumber: 131,
    title: "Palindrome Partitioning",
    url: lc("palindrome-partitioning"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Return every way to cut a string into pieces that are all palindromes.",
    insight: "From the current start, try every end where s[start:end] is a palindrome, take that piece, and recurse on the rest.",
    skeleton: `out, cur = [], []
def go(start):
    if start == len(s):
        out.append(cur[:])
        return
    for end in range(start + 1, len(s) + 1):
        piece = s[start:end]
        if piece == piece[::-1]:
            cur.append(piece)
            go(end)
            cur.pop()
go(0)`,
    trap: "The end index is exclusive, so loop up to len(s) inclusive to allow the last piece to reach the end.",
    time: "O(n·2^n)",
    space: "O(n)",
  },
  {
    id: "letter-combinations-of-a-phone-number",
    lcNumber: 17,
    title: "Letter Combinations of a Phone Number",
    url: lc("letter-combinations-of-a-phone-number"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "Given digits 2–9, return all letter strings they could spell on a phone keypad.",
    insight: "One recursion level per digit; at each level branch over that digit's 3–4 letters.",
    skeleton: `keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
out = []
def go(i, cur):
    if i == len(digits):
        out.append(cur)
        return
    for ch in keys[digits[i]]:
        go(i + 1, cur + ch)
if digits:
    go(0, "")`,
    trap: "Empty input should return [], not [\"\"].",
    time: "O(n·4^n)",
    space: "O(n)",
  },
  {
    id: "n-queens",
    lcNumber: 51,
    title: "N-Queens",
    url: lc("n-queens"),
    difficulty: "Hard",
    category,
    pattern: "Backtracking",
    summary: "Place n queens on an n×n board so none attack each other; return every arrangement.",
    insight:
      "Place one queen per row. Track used columns and both diagonals in sets: r - c is constant on one diagonal and r + c on the other.",
    skeleton: `out = []
cols, diag, anti = set(), set(), set()
board = [["."] * n for _ in range(n)]
def go(r):
    if r == n:
        out.append(["".join(row) for row in board])
        return
    for c in range(n):
        if c in cols or r - c in diag or r + c in anti:
            continue
        # place, recurse go(r + 1), remove`,
    trap: "Checking the whole board for attacks at each step is slow; the three sets make each check O(1). Remove from all three when backtracking.",
    time: "O(n!)",
    space: "O(n²)",
  },
];
