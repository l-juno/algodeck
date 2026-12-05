import type { Problem } from "../types";

const category = "1-D Dynamic Programming" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const dp1d: Problem[] = [
  {
    id: "climbing-stairs",
    lcNumber: 70,
    title: "Climbing Stairs",
    url: lc("climbing-stairs"),
    difficulty: "Easy",
    category,
    pattern: "1D DP",
    summary: "Count the ways to climb n stairs taking 1 or 2 steps at a time.",
    insight: "The last move was a 1-step or a 2-step, so ways(n) = ways(n - 1) + ways(n - 2): Fibonacci.",
    skeleton: `a, b = 1, 1  # ways(0), ways(1)
for _ in range(n - 1):
    a, b = b, a + b
return b`,
    trap: "Plain recursion without memoization is exponential. Only the last two values are needed.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "min-cost-climbing-stairs",
    lcNumber: 746,
    title: "Min Cost Climbing Stairs",
    url: lc("min-cost-climbing-stairs"),
    difficulty: "Easy",
    category,
    pattern: "1D DP",
    summary:
      "Stepping on stair i costs cost[i]; you may start on stair 0 or 1 and climb 1 or 2 at a time. Find the minimum cost to get past the top.",
    insight: "best(i) = cost[i] + min(best(i - 1), best(i - 2)); the top is reached from either of the last two stairs.",
    skeleton: `a, b = cost[0], cost[1]
for c in cost[2:]:
    a, b = b, c + min(a, b)
return min(a, b)`,
    trap: "The top is one past the last stair, so the answer is min of the last two, not the last one.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "house-robber",
    lcNumber: 198,
    title: "House Robber",
    url: lc("house-robber"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Pick houses to rob for the most money without ever robbing two adjacent houses.",
    insight: "At each house: skip it (keep the best so far) or rob it (its money + best up to two houses back).",
    skeleton: `prev, cur = 0, 0  # best up to i-2, i-1
for x in nums:
    prev, cur = cur, max(cur, prev + x)
return cur`,
    trap: "Taking every other house (all evens or all odds) isn't optimal: [2, 1, 1, 2] → 4.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "house-robber-ii",
    lcNumber: 213,
    title: "House Robber II",
    url: lc("house-robber-ii"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "House Robber, but the houses form a circle, so the first and last are adjacent.",
    insight: "The first and last can't both be robbed: solve the line without the last house and without the first, take the better.",
    skeleton: `def rob_line(houses):
    prev = cur = 0
    for x in houses:
        prev, cur = cur, max(cur, prev + x)
    return cur
if len(nums) == 1:
    return nums[0]
return max(rob_line(nums[:-1]), rob_line(nums[1:]))`,
    trap: "A single house must be handled separately: both slices would be empty.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "longest-palindromic-substring",
    lcNumber: 5,
    title: "Longest Palindromic Substring",
    url: lc("longest-palindromic-substring"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary: "Return the longest substring of s that reads the same both ways.",
    insight: "Every palindrome has a center. Expand outward from each of the 2n - 1 centers (each character and each gap) while the ends match.",
    skeleton: `best = ""
for center in range(len(s)):
    for l, r in ((center, center), (center, center + 1)):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        if r - l - 1 > len(best):
            best = s[l + 1:r]
return best`,
    trap: "Even-length palindromes center between characters; forgetting them misses \"abba\". After the loop, the palindrome is s[l + 1:r].",
    time: "O(n²)",
    space: "O(1)",
  },
  {
    id: "palindromic-substrings",
    lcNumber: 647,
    title: "Palindromic Substrings",
    url: lc("palindromic-substrings"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary: "Count the substrings of s that are palindromes (different positions count separately).",
    insight: "Expand around every center (characters and gaps); each successful expansion step is one more palindrome.",
    skeleton: `count = 0
for center in range(len(s)):
    for l, r in ((center, center), (center, center + 1)):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            count += 1
            l -= 1
            r += 1
return count`,
    trap: "Single characters count. Include both odd and even centers.",
    time: "O(n²)",
    space: "O(1)",
  },
  {
    id: "decode-ways",
    lcNumber: 91,
    title: "Decode Ways",
    url: lc("decode-ways"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Digits map to letters (1 → A … 26 → Z). Count the ways to decode a digit string.",
    insight:
      "ways(i) = ways(i - 1) if digit i is 1–9, plus ways(i - 2) if the two digits ending at i form 10–26.",
    skeleton: `prev2, prev1 = 1, 1  # ways for "" and first char handled below
if s[0] == "0":
    return 0
for i in range(1, len(s)):
    cur = 0
    if s[i] != "0":
        cur += prev1
    if 10 <= int(s[i - 1:i + 1]) <= 26:
        cur += prev2
    prev2, prev1 = prev1, cur
return prev1`,
    trap: "'0' can't stand alone and \"06\" isn't valid, so check 10–26, not ≤ 26. A leading zero means 0 ways.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "coin-change",
    lcNumber: 322,
    title: "Coin Change",
    url: lc("coin-change"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Find the fewest coins (unlimited of each denomination) that make up an amount, or -1.",
    insight: "dp[a] = 1 + min over coins c of dp[a - c]. Fill amounts from 0 upward.",
    skeleton: `dp = [0] + [inf] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
return dp[amount] if dp[amount] < inf else -1`,
    trap: "Greedy (largest coin first) fails, e.g. coins [1, 3, 4] for 6. Unreachable amounts stay inf; report -1.",
    time: "O(amount·n)",
    space: "O(amount)",
  },
  {
    id: "maximum-product-subarray",
    lcNumber: 152,
    title: "Maximum Product Subarray",
    url: lc("maximum-product-subarray"),
    difficulty: "Medium",
    category,
    pattern: "Kadane",
    summary: "Find the largest product of a contiguous subarray.",
    insight:
      "Track both the max and min product ending here: a negative number turns the smallest product into the largest.",
    skeleton: `best = hi = lo = nums[0]
for x in nums[1:]:
    hi, lo = max(x, hi * x, lo * x), min(x, hi * x, lo * x)
    best = max(best, hi)
return best`,
    trap: "Update hi and lo together (from the old values). Including x alone as a candidate restarts after a zero.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "word-break",
    lcNumber: 139,
    title: "Word Break",
    url: lc("word-break"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Decide whether a string can be split into a sequence of dictionary words (words may repeat).",
    insight: "dp[i] = the prefix s[:i] can be segmented. dp[i] is true if some dictionary word ends at i and dp[i - len(word)] is true.",
    skeleton: `words = set(wordDict)
dp = [True] + [False] * len(s)
for i in range(1, len(s) + 1):
    for w in words:
        if i >= len(w) and dp[i - len(w)] and s[i - len(w):i] == w:
            dp[i] = True
            break
return dp[len(s)]`,
    trap: "Greedy longest-match fails (\"aaaab\"-style cases). dp[0] = True for the empty prefix.",
    time: "O(n·m·k)",
    space: "O(n)",
  },
  {
    id: "longest-increasing-subsequence",
    lcNumber: 300,
    title: "Longest Increasing Subsequence",
    url: lc("longest-increasing-subsequence"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Find the length of the longest strictly increasing subsequence (not necessarily contiguous).",
    insight:
      "O(n²): dp[i] = 1 + max dp[j] for j < i with nums[j] < nums[i]. O(n log n): keep tails[k] = smallest tail of an increasing run of length k + 1 and binary-search where each number goes.",
    skeleton: `tails = []
for x in nums:
    i = bisect_left(tails, x)
    if i == len(tails):
        tails.append(x)
    else:
        tails[i] = x
return len(tails)`,
    trap: "tails isn't an actual subsequence, only its length is meaningful. Use bisect_left for strictly increasing.",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "partition-equal-subset-sum",
    lcNumber: 416,
    title: "Partition Equal Subset Sum",
    url: lc("partition-equal-subset-sum"),
    difficulty: "Medium",
    category,
    pattern: "1D DP",
    summary: "Decide whether an array of positive integers can be split into two groups with equal sums.",
    insight: "Equivalent to finding a subset that sums to total / 2. Track the set of reachable sums (0/1 knapsack).",
    skeleton: `total = sum(nums)
if total % 2:
    return False
target = total // 2
reach = {0}
for x in nums:
    reach |= {s + x for s in reach if s + x <= target}
return target in reach`,
    trap: "An odd total is impossible. With a boolean array instead of a set, iterate sums downward so each number is used once.",
    time: "O(n·target)",
    space: "O(target)",
  },
];
