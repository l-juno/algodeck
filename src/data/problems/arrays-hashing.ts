import type { Problem } from "../types";

const category = "Arrays & Hashing" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const arraysHashing: Problem[] = [
  {
    id: "contains-duplicate",
    lcNumber: 217,
    title: "Contains Duplicate",
    url: lc("contains-duplicate"),
    difficulty: "Easy",
    category,
    pattern: "Hash map / set",
    summary: "Given an integer array, return true if any value appears at least twice.",
    insight:
      "Walk the array keeping a set of values seen so far; the first number that's already in the set is a duplicate.",
    skeleton: `seen = set()
for x in nums:
    if x in seen:
        return True
    seen.add(x)
return False`,
    trap: "Sorting also works but costs O(n log n). `len(set(nums)) != len(nums)` is correct but can't stop early.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "valid-anagram",
    lcNumber: 242,
    title: "Valid Anagram",
    url: lc("valid-anagram"),
    difficulty: "Easy",
    category,
    pattern: "Counting / bucket sort",
    summary: "Given two strings s and t, decide whether t is a rearrangement of the letters of s.",
    insight:
      "Two strings are anagrams exactly when their character counts match. Count up for s and down for t; every count must end at zero.",
    skeleton: `if len(s) != len(t):
    return False
count = defaultdict(int)
for a, b in zip(s, t):
    count[a] += 1
    count[b] -= 1
return all(v == 0 for v in count.values())`,
    trap: "Check the lengths first: zip() stops at the shorter string, so extra letters would be silently ignored.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "two-sum",
    lcNumber: 1,
    title: "Two Sum",
    url: lc("two-sum"),
    difficulty: "Easy",
    category,
    pattern: "Hash map / set",
    summary:
      "Given an array and a target, return the indices of the two numbers that add up to the target (exactly one answer exists).",
    insight:
      "For each x, the partner you need is target - x. Keep a map of value → index for numbers already seen and look the complement up in O(1).",
    skeleton: `index = {}  # value -> index
for i, x in enumerate(nums):
    need = target - x
    if need in index:
        return [index[need], i]
    index[x] = i`,
    trap: "Look up the complement before inserting x, or x can pair with itself (e.g. target 6, x = 3 used twice).",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "group-anagrams",
    lcNumber: 49,
    title: "Group Anagrams",
    url: lc("group-anagrams"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary: "Group a list of words so that words which are anagrams of each other land in the same group.",
    insight:
      "Give every word a key that's identical for all of its anagrams (a tuple of 26 letter counts, or the sorted word) and bucket words by that key.",
    skeleton: `groups = defaultdict(list)
for w in strs:
    key = [0] * 26
    for c in w:
        key[ord(c) - ord("a")] += 1
    groups[tuple(key)].append(w)
return list(groups.values())`,
    trap: "Lists aren't hashable: convert the count list to a tuple. Sorted-string keys work too but cost O(k log k) per word.",
    time: "O(n · k)",
    space: "O(n · k)",
  },
  {
    id: "top-k-frequent-elements",
    lcNumber: 347,
    title: "Top K Frequent Elements",
    url: lc("top-k-frequent-elements"),
    difficulty: "Medium",
    category,
    pattern: "Counting / bucket sort",
    summary: "Return the k most frequent values in an integer array.",
    insight:
      "Count frequencies, then bucket values by frequency (bucket[f] = values seen f times). Walk the buckets from high to low until you have k values.",
    skeleton: `count = Counter(nums)
buckets = [[] for _ in range(len(nums) + 1)]
for x, f in count.items():
    buckets[f].append(x)
res = []
for f in range(len(buckets) - 1, 0, -1):
    for x in buckets[f]:
        res.append(x)
        if len(res) == k:
            return res`,
    trap: "Make n + 1 buckets: a frequency can equal n. A size-k heap (O(n log k)) is fine; fully sorting by count is O(n log n).",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "encode-and-decode-strings",
    lcNumber: 271,
    title: "Encode and Decode Strings",
    url: lc("encode-and-decode-strings"),
    difficulty: "Medium",
    category,
    pattern: "Design",
    summary:
      "Design encode(list of strings) → one string and decode(that string) → the original list. Strings may contain any character. (LeetCode Premium; free on NeetCode.)",
    insight:
      "Length-prefix each string: write len(s), then '#', then s. To decode, read digits up to '#', then slice exactly that many characters without ever parsing the content.",
    skeleton: `def encode(strs):
    return "".join(f"{len(s)}#{s}" for s in strs)

def decode(s):
    res, i = [], 0
    while i < len(s):
        j = s.index("#", i)
        n = int(s[i:j])
        res.append(s[j + 1 : j + 1 + n])
        i = j + 1 + n
    return res`,
    trap: "A plain separator like ',' breaks when a string contains it. Lengths can have several digits, so read up to '#' instead of a single character.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "product-of-array-except-self",
    lcNumber: 238,
    title: "Product of Array Except Self",
    url: lc("product-of-array-except-self"),
    difficulty: "Medium",
    category,
    pattern: "Prefix / suffix",
    summary:
      "Return an array where each position holds the product of all other elements, in O(n) and without using division.",
    insight:
      "answer[i] = (product of everything left of i) × (product of everything right of i). Fill prefix products left to right, then multiply in a running suffix from the right.",
    skeleton: `n = len(nums)
res = [1] * n
prefix = 1
for i in range(n):
    res[i] = prefix
    prefix *= nums[i]
suffix = 1
for i in range(n - 1, -1, -1):
    res[i] *= suffix
    suffix *= nums[i]
return res`,
    trap: "Write the running product into res[i] before multiplying in nums[i], or you include the element itself. Division breaks on zeros.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "valid-sudoku",
    lcNumber: 36,
    title: "Valid Sudoku",
    url: lc("valid-sudoku"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary:
      "Check whether a partially filled 9×9 Sudoku board breaks a rule: no repeated digit in any row, column, or 3×3 box.",
    insight:
      "One pass over the board with a set per row, per column, and per box. A cell's box is identified by (r // 3, c // 3).",
    skeleton: `rows = defaultdict(set)
cols = defaultdict(set)
boxes = defaultdict(set)
for r in range(9):
    for c in range(9):
        v = board[r][c]
        if v == ".":
            continue
        b = (r // 3, c // 3)
        if v in rows[r] or v in cols[c] or v in boxes[b]:
            return False
        rows[r].add(v); cols[c].add(v); boxes[b].add(v)
return True`,
    trap: "Only the filled cells are checked; the board doesn't have to be solvable. Skip '.' cells.",
    time: "O(1)",
    space: "O(1)",
  },
  {
    id: "longest-consecutive-sequence",
    lcNumber: 128,
    title: "Longest Consecutive Sequence",
    url: lc("longest-consecutive-sequence"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary:
      "Find the length of the longest run of consecutive integers (like 4, 5, 6, 7) in an unsorted array, in O(n).",
    insight:
      "Put everything in a set. Only start counting at x when x - 1 is missing (x begins a run), then extend x + 1, x + 2, … Each number is visited a constant number of times.",
    skeleton: `num_set = set(nums)
best = 0
for x in num_set:
    if x - 1 not in num_set:
        length = 1
        while x + length in num_set:
            length += 1
        best = max(best, length)
return best`,
    trap: "Without the 'x - 1 not in set' check you recount from the middle of every run, which is O(n²). Loop over the set, not nums, so duplicates are skipped.",
    time: "O(n)",
    space: "O(n)",
  },
];
