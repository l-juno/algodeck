import type { Problem } from "../types";

const category = "2-D Dynamic Programming" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const dp2d: Problem[] = [
  {
    id: "unique-paths",
    lcNumber: 62,
    title: "Unique Paths",
    url: lc("unique-paths"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Count the paths from the top-left to the bottom-right of an m×n grid moving only right or down.",
    insight: "Paths into a cell = paths into the cell above + paths into the cell to the left. One row of the table is enough.",
    skeleton: `row = [1] * n
for _ in range(m - 1):
    for c in range(1, n):
        row[c] += row[c - 1]
return row[-1]`,
    trap: "The first row and column have exactly one path each. (Closed form: C(m + n - 2, m - 1).)",
    time: "O(m·n)",
    space: "O(n)",
  },
  {
    id: "longest-common-subsequence",
    lcNumber: 1143,
    title: "Longest Common Subsequence",
    url: lc("longest-common-subsequence"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Find the length of the longest subsequence common to two strings.",
    insight:
      "dp[i][j] = LCS of a[:i] and b[:j]. If a[i-1] == b[j-1], it's 1 + dp[i-1][j-1]; otherwise max(dp[i-1][j], dp[i][j-1]).",
    skeleton: `dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
for i in range(1, len(a) + 1):
    for j in range(1, len(b) + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
return dp[-1][-1]`,
    trap: "Pad the table with an extra row and column of zeros to avoid index checks; mind the off-by-one between dp and string indices.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "best-time-to-buy-and-sell-stock-with-cooldown",
    lcNumber: 309,
    title: "Best Time to Buy and Sell Stock with Cooldown",
    url: lc("best-time-to-buy-and-sell-stock-with-cooldown"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary:
      "Trade a stock as often as you like (one share at a time), but after selling you must wait one day before buying again. Maximize profit.",
    insight:
      "Track three states per day: holding a share, just sold (cooldown), and resting without a share. Each day's states come from the previous day's.",
    skeleton: `hold, sold, rest = -inf, 0, 0
for p in prices:
    hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
return max(sold, rest)`,
    trap: "Buying must come from rest, not from sold; that's the cooldown. Update all three from the previous day's values.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "coin-change-ii",
    lcNumber: 518,
    title: "Coin Change II",
    url: lc("coin-change-ii"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Count the combinations of coins (unlimited of each) that make up an amount; order doesn't matter.",
    insight:
      "Loop over coins in the outer loop and amounts in the inner loop: each combination is then built in one coin order, so it's counted once.",
    skeleton: `dp = [1] + [0] * amount
for c in coins:
    for a in range(c, amount + 1):
        dp[a] += dp[a - c]
return dp[amount]`,
    trap: "Swapping the loops (amounts outer) counts permutations: 1+2 and 2+1 separately.",
    time: "O(n·amount)",
    space: "O(amount)",
  },
  {
    id: "target-sum",
    lcNumber: 494,
    title: "Target Sum",
    url: lc("target-sum"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Put + or − in front of every number; count the assignments whose total equals target.",
    insight: "Process numbers one at a time, keeping a map of reachable sum → number of ways to reach it.",
    skeleton: `ways = {0: 1}
for x in nums:
    nxt = defaultdict(int)
    for s, cnt in ways.items():
        nxt[s + x] += cnt
        nxt[s - x] += cnt
    ways = nxt
return ways.get(target, 0)`,
    trap: "Zeros double the count (+0 and -0 are different assignments). Memoized recursion on (i, sum) is equivalent.",
    time: "O(n·S)",
    space: "O(S)",
  },
  {
    id: "interleaving-string",
    lcNumber: 97,
    title: "Interleaving String",
    url: lc("interleaving-string"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Decide whether s3 can be formed by interleaving s1 and s2 while keeping each one's order.",
    insight:
      "dp[i][j] = the first i chars of s1 and j chars of s2 can form s3[:i + j]. The next char of s3 must come from s1 or s2.",
    skeleton: `if len(s1) + len(s2) != len(s3):
    return False
dp = [[False] * (len(s2) + 1) for _ in range(len(s1) + 1)]
dp[0][0] = True
for i in range(len(s1) + 1):
    for j in range(len(s2) + 1):
        if i and s1[i - 1] == s3[i + j - 1] and dp[i - 1][j]:
            dp[i][j] = True
        if j and s2[j - 1] == s3[i + j - 1] and dp[i][j - 1]:
            dp[i][j] = True
return dp[-1][-1]`,
    trap: "Check the lengths first. Greedily taking from s1 whenever it matches fails when both strings could supply the next char.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "longest-increasing-path-in-a-matrix",
    lcNumber: 329,
    title: "Longest Increasing Path in a Matrix",
    url: lc("longest-increasing-path-in-a-matrix"),
    difficulty: "Hard",
    category,
    pattern: "2D DP",
    summary: "Find the length of the longest strictly increasing path in a grid, moving up, down, left or right.",
    insight:
      "Strictly increasing paths can't loop, so the longest path from a cell is 1 + the best from any larger neighbor. Memoize DFS per cell.",
    skeleton: `@cache
def longest(r, c):
    best = 1
    for nr, nc in neighbors(r, c):
        if matrix[nr][nc] > matrix[r][c]:
            best = max(best, 1 + longest(nr, nc))
    return best
return max(longest(r, c) for r in range(R) for c in range(C))`,
    trap: "No visited set is needed: the strict increase already prevents cycles. Without memoization it's exponential.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "distinct-subsequences",
    lcNumber: 115,
    title: "Distinct Subsequences",
    url: lc("distinct-subsequences"),
    difficulty: "Hard",
    category,
    pattern: "2D DP",
    summary: "Count the distinct ways to delete characters from s so that it becomes t.",
    insight:
      "dp[i][j] = ways for s[i:] to form t[j:]. Always skip s[i]: dp[i+1][j]. If s[i] == t[j], also use it: + dp[i+1][j+1].",
    skeleton: `dp = [[0] * (len(t) + 1) for _ in range(len(s) + 1)]
for i in range(len(s) + 1):
    dp[i][len(t)] = 1  # empty t: one way
for i in range(len(s) - 1, -1, -1):
    for j in range(len(t) - 1, -1, -1):
        dp[i][j] = dp[i + 1][j]
        if s[i] == t[j]:
            dp[i][j] += dp[i + 1][j + 1]
return dp[0][0]`,
    trap: "Forming an empty t always has exactly 1 way, which is the base case that makes the counts work.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "edit-distance",
    lcNumber: 72,
    title: "Edit Distance",
    url: lc("edit-distance"),
    difficulty: "Medium",
    category,
    pattern: "2D DP",
    summary: "Find the fewest single-character inserts, deletes or replacements that turn word1 into word2.",
    insight:
      "dp[i][j] = cost for word1[:i] → word2[:j]. Matching last chars cost nothing extra; otherwise 1 + min(insert, delete, replace).",
    skeleton: `m, n = len(a), len(b)
dp = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(m + 1): dp[i][0] = i
for j in range(n + 1): dp[0][j] = j
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1]
        else:
            dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
return dp[m][n]`,
    trap: "Initialize the first row and column (turning a prefix into an empty string takes i deletions).",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "burst-balloons",
    lcNumber: 312,
    title: "Burst Balloons",
    url: lc("burst-balloons"),
    difficulty: "Hard",
    category,
    pattern: "2D DP",
    summary:
      "Bursting balloon i earns left × i × right using its current neighbors. Find the most coins from bursting them all.",
    insight:
      "Choose the balloon burst last in a range, not first: its neighbors are then the fixed range boundaries, which splits the problem into two independent halves.",
    skeleton: `vals = [1] + nums + [1]
n = len(vals)
dp = [[0] * n for _ in range(n)]  # dp[l][r]: best strictly between l and r
for length in range(2, n):
    for l in range(n - length):
        r = l + length
        for k in range(l + 1, r):
            dp[l][r] = max(dp[l][r], dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r])
return dp[0][n - 1]`,
    trap: "Thinking about which balloon to burst first leaves neighbors that keep changing; that's the dead end.",
    time: "O(n³)",
    space: "O(n²)",
  },
  {
    id: "regular-expression-matching",
    lcNumber: 10,
    title: "Regular Expression Matching",
    url: lc("regular-expression-matching"),
    difficulty: "Hard",
    category,
    pattern: "2D DP",
    summary: "Implement full-string matching for patterns with '.' (any char) and '*' (zero or more of the previous element).",
    insight:
      "Match from (i, j). If p[j + 1] is '*': either skip \"x*\" entirely, or, if the current char matches, consume one char of s and stay on j. Otherwise match one char and move both.",
    skeleton: `@cache
def match(i, j):
    if j == len(p):
        return i == len(s)
    first = i < len(s) and p[j] in (s[i], ".")
    if j + 1 < len(p) and p[j + 1] == "*":
        return match(i, j + 2) or (first and match(i + 1, j))
    return first and match(i + 1, j + 1)
return match(0, 0)`,
    trap: "'*' applies to the element before it and may match zero times (\"a*\" matches \"\"). The whole string must match, not a prefix.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
];
