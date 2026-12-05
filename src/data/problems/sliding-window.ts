import type { Problem } from "../types";

const category = "Sliding Window" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const slidingWindow: Problem[] = [
  {
    id: "best-time-to-buy-and-sell-stock",
    lcNumber: 121,
    title: "Best Time to Buy and Sell Stock",
    url: lc("best-time-to-buy-and-sell-stock"),
    difficulty: "Easy",
    category,
    pattern: "Sliding window",
    summary: "Given daily prices, find the best profit from one buy followed by one later sell (0 if no profit is possible).",
    insight:
      "The best sale on day i always buys at the lowest price before i. Sweep once, tracking the minimum so far and the best price - min.",
    skeleton: `lo = prices[0]
best = 0
for p in prices:
    lo = min(lo, p)
    best = max(best, p - lo)
return best`,
    trap: "You can't sell before you buy, so the global min and global max don't work if the max comes first.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "longest-substring-without-repeating-characters",
    lcNumber: 3,
    title: "Longest Substring Without Repeating Characters",
    url: lc("longest-substring-without-repeating-characters"),
    difficulty: "Medium",
    category,
    pattern: "Sliding window",
    summary: "Find the length of the longest substring of s in which no character appears twice.",
    insight:
      "Grow the window to the right; when the new character is already inside it, jump the left edge just past that character's last position.",
    skeleton: `last = {}  # char -> last index
l = best = 0
for r, c in enumerate(s):
    if c in last and last[c] >= l:
        l = last[c] + 1
    last[c] = r
    best = max(best, r - l + 1)`,
    trap: "Only jump left if the repeat is inside the window (last[c] >= l). Otherwise l can move backwards.",
    time: "O(n)",
    space: "O(min(n, k))",
  },
  {
    id: "longest-repeating-character-replacement",
    lcNumber: 424,
    title: "Longest Repeating Character Replacement",
    url: lc("longest-repeating-character-replacement"),
    difficulty: "Medium",
    category,
    pattern: "Sliding window",
    summary:
      "You may change up to k characters of an uppercase string. Find the longest substring you can turn into a single repeated letter.",
    insight:
      "A window is fixable when its length minus the count of its most frequent letter is ≤ k. Grow right; shrink left by one while it isn't fixable.",
    skeleton: `count = defaultdict(int)
l = top = best = 0
for r, c in enumerate(s):
    count[c] += 1
    top = max(top, count[c])
    while (r - l + 1) - top > k:
        count[s[l]] -= 1
        l += 1
    best = max(best, r - l + 1)`,
    trap: "`top` doesn't need to decrease when shrinking: the answer only improves when a higher top is found, so a stale top is harmless.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "permutation-in-string",
    lcNumber: 567,
    title: "Permutation in String",
    url: lc("permutation-in-string"),
    difficulty: "Medium",
    category,
    pattern: "Sliding window",
    summary: "Decide whether some rearrangement of s1 appears as a contiguous substring of s2.",
    insight:
      "Slide a window of exactly len(s1) over s2 and compare letter counts. Update counts by adding the entering letter and removing the leaving one.",
    skeleton: `if len(s1) > len(s2):
    return False
need = Counter(s1)
window = Counter(s2[:len(s1)])
for r in range(len(s1), len(s2)):
    if window == need:
        return True
    window[s2[r]] += 1
    window[s2[r - len(s1)]] -= 1
return window == need`,
    trap: "Check the last window after the loop, and handle s1 longer than s2.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "minimum-window-substring",
    lcNumber: 76,
    title: "Minimum Window Substring",
    url: lc("minimum-window-substring"),
    difficulty: "Hard",
    category,
    pattern: "Sliding window",
    summary: "Find the shortest substring of s that contains every character of t, counting duplicates.",
    insight:
      "Expand right until the window covers t, then shrink from the left while it still covers t, recording the smallest. Track how many required characters are fully satisfied instead of re-comparing counts.",
    skeleton: `need = Counter(t)
missing = len(t)
l = 0
best = (0, inf)
for r, c in enumerate(s):
    if need[c] > 0:
        missing -= 1
    need[c] -= 1
    while missing == 0:
        # record s[l:r+1], then give back s[l] and move l`,
    trap: "Duplicates in t count: \"aa\" needs two a's. Return \"\" when no window exists.",
    time: "O(m + n)",
    space: "O(k)",
  },
  {
    id: "sliding-window-maximum",
    lcNumber: 239,
    title: "Sliding Window Maximum",
    url: lc("sliding-window-maximum"),
    difficulty: "Hard",
    category,
    pattern: "Monotonic stack / deque",
    summary: "For every window of size k sliding across an array, report the maximum.",
    insight:
      "Keep a deque of indices whose values are decreasing. Pop smaller values from the back before pushing; the front is the window's max. Drop the front once it leaves the window.",
    skeleton: `q = deque()  # indices, values decreasing
out = []
for i, x in enumerate(nums):
    while q and nums[q[-1]] <= x:
        q.pop()
    q.append(i)
    if q[0] <= i - k:
        q.popleft()
    if i >= k - 1:
        out.append(nums[q[0]])`,
    trap: "Store indices, not values, so you can tell when the front has slid out of the window.",
    time: "O(n)",
    space: "O(k)",
  },
];
