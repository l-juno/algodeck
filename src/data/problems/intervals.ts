import type { Problem } from "../types";

const category = "Intervals" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const intervals: Problem[] = [
  {
    id: "insert-interval",
    lcNumber: 57,
    title: "Insert Interval",
    url: lc("insert-interval"),
    difficulty: "Medium",
    category,
    pattern: "Intervals (sort + sweep)",
    summary: "Insert a new interval into a sorted list of non-overlapping intervals, merging where needed.",
    insight:
      "Three phases: copy intervals ending before the new one starts, merge every interval that overlaps it, then copy the rest.",
    skeleton: `out = []
i = 0
while i < len(intervals) and intervals[i][1] < new[0]:
    out.append(intervals[i]); i += 1
while i < len(intervals) and intervals[i][0] <= new[1]:
    new = [min(new[0], intervals[i][0]), max(new[1], intervals[i][1])]
    i += 1
out.append(new)
out.extend(intervals[i:])
return out`,
    trap: "Touching intervals ([1,2] and [2,3]) overlap here, so use <= in the merge test. The input is already sorted; no need to re-sort.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "merge-intervals",
    lcNumber: 56,
    title: "Merge Intervals",
    url: lc("merge-intervals"),
    difficulty: "Medium",
    category,
    pattern: "Intervals (sort + sweep)",
    summary: "Merge all overlapping intervals in a list.",
    insight: "Sort by start. Each interval either overlaps the last merged one (extend its end) or starts a new one.",
    skeleton: `intervals.sort()
out = [intervals[0]]
for s, e in intervals[1:]:
    if s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])
return out`,
    trap: "Take the max of the ends: an interval can be entirely inside the previous one ([1,10] then [2,3]).",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "non-overlapping-intervals",
    lcNumber: 435,
    title: "Non-overlapping Intervals",
    url: lc("non-overlapping-intervals"),
    difficulty: "Medium",
    category,
    pattern: "Intervals (sort + sweep)",
    summary: "Find the fewest intervals to remove so the rest don't overlap.",
    insight:
      "Sort by end and keep every interval that starts at or after the last kept end (earliest end leaves the most room). Removals = total − kept.",
    skeleton: `intervals.sort(key=lambda x: x[1])
kept = 0
end = -inf
for s, e in intervals:
    if s >= end:
        kept += 1
        end = e
return len(intervals) - kept`,
    trap: "Intervals that only touch ([1,2], [2,3]) don't overlap here, so use >=. Sorting by start needs extra care: on overlap keep the smaller end.",
    time: "O(n log n)",
    space: "O(1)",
  },
  {
    id: "meeting-rooms",
    lcNumber: 252,
    title: "Meeting Rooms",
    url: lc("meeting-rooms"),
    difficulty: "Easy",
    category,
    pattern: "Intervals (sort + sweep)",
    summary: "Decide whether one person can attend all meetings (no two overlap). (LeetCode Premium; free on NeetCode.)",
    insight: "Sort by start time; it's possible only if every meeting starts at or after the previous one ends.",
    skeleton: `intervals.sort()
for (s1, e1), (s2, e2) in zip(intervals, intervals[1:]):
    if s2 < e1:
        return False
return True`,
    trap: "A meeting starting exactly when the previous ends is fine (strict <).",
    time: "O(n log n)",
    space: "O(1)",
  },
  {
    id: "meeting-rooms-ii",
    lcNumber: 253,
    title: "Meeting Rooms II",
    url: lc("meeting-rooms-ii"),
    difficulty: "Medium",
    category,
    pattern: "Heap / top-k",
    summary: "Find the minimum number of rooms needed to hold all meetings. (LeetCode Premium; free on NeetCode.)",
    insight:
      "Sort by start and keep a min-heap of end times of meetings in progress. If the earliest end is ≤ the new start, reuse that room; the heap's peak size is the answer.",
    skeleton: `intervals.sort()
ends = []
for s, e in intervals:
    if ends and ends[0] <= s:
        heappop(ends)
    heappush(ends, e)
return len(ends)`,
    trap: "A room freed exactly at the start time can be reused (<=). Alternative: sort starts and ends separately and sweep.",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "minimum-interval-to-include-each-query",
    lcNumber: 1851,
    title: "Minimum Interval to Include Each Query",
    url: lc("minimum-interval-to-include-each-query"),
    difficulty: "Hard",
    category,
    pattern: "Heap / top-k",
    summary: "For each query point, return the size of the smallest interval containing it, or -1.",
    insight:
      "Answer queries in sorted order. Push intervals whose start ≤ q into a min-heap by size; pop those whose end < q. The heap top is the answer.",
    skeleton: `intervals.sort()
h = []
ans = {}
i = 0
for q in sorted(set(queries)):
    while i < len(intervals) and intervals[i][0] <= q:
        l, r = intervals[i]
        heappush(h, (r - l + 1, r))
        i += 1
    while h and h[0][1] < q:
        heappop(h)
    ans[q] = h[0][0] if h else -1
return [ans[q] for q in queries]`,
    trap: "Answers must come back in the original query order. Interval size is r - l + 1 (inclusive).",
    time: "O(n log n + q log q)",
    space: "O(n + q)",
  },
];
