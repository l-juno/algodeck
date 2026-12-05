import type { Problem } from "../types";

const category = "Binary Search" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const binarySearch: Problem[] = [
  {
    id: "binary-search",
    lcNumber: 704,
    title: "Binary Search",
    url: lc("binary-search"),
    difficulty: "Easy",
    category,
    pattern: "Binary search",
    summary: "Return the index of target in a sorted array of distinct numbers, or -1.",
    insight: "Compare with the middle element and throw away the half that can't contain the target.",
    skeleton: `l, r = 0, len(nums) - 1
while l <= r:
    m = (l + r) // 2
    if nums[m] == target:
        return m
    if nums[m] < target:
        l = m + 1
    else:
        r = m - 1
return -1`,
    trap: "With r = len - 1 the loop is l <= r, and both moves must skip m (m + 1 / m - 1), or it loops forever.",
    time: "O(log n)",
    space: "O(1)",
  },
  {
    id: "search-a-2d-matrix",
    lcNumber: 74,
    title: "Search a 2D Matrix",
    url: lc("search-a-2d-matrix"),
    difficulty: "Medium",
    category,
    pattern: "Binary search",
    summary:
      "Each row of a matrix is sorted and starts after the previous row ends. Decide whether a target value is in the matrix.",
    insight: "The rows laid end to end form one sorted list. Binary search indices 0..m·n-1 and map i to (i // n, i % n).",
    skeleton: `m, n = len(matrix), len(matrix[0])
l, r = 0, m * n - 1
while l <= r:
    mid = (l + r) // 2
    v = matrix[mid // n][mid % n]
    # compare v with target`,
    trap: "Divide and mod by the number of columns (n), not rows.",
    time: "O(log(m·n))",
    space: "O(1)",
  },
  {
    id: "koko-eating-bananas",
    lcNumber: 875,
    title: "Koko Eating Bananas",
    url: lc("koko-eating-bananas"),
    difficulty: "Medium",
    category,
    pattern: "Binary search on answer",
    summary:
      "Koko eats at most k bananas per hour from one pile at a time. Find the smallest k that finishes all piles within h hours.",
    insight:
      "Hours needed only goes down as k goes up, so binary search k in [1, max(piles)] for the smallest speed that fits within h.",
    skeleton: `l, r = 1, max(piles)
while l < r:
    k = (l + r) // 2
    hours = sum((p + k - 1) // k for p in piles)
    if hours <= h:
        r = k
    else:
        l = k + 1
return l`,
    trap: "Each pile takes ceil(p / k) hours, not p / k. When k works keep it (r = k) rather than discarding it.",
    time: "O(n log m)",
    space: "O(1)",
  },
  {
    id: "find-minimum-in-rotated-sorted-array",
    lcNumber: 153,
    title: "Find Minimum in Rotated Sorted Array",
    url: lc("find-minimum-in-rotated-sorted-array"),
    difficulty: "Medium",
    category,
    pattern: "Binary search",
    summary: "A sorted array of distinct numbers was rotated some number of times. Find its minimum in O(log n).",
    insight: "Compare the middle with the right end: if nums[m] > nums[r], the drop (and the min) is to the right of m; otherwise it's at m or to its left.",
    skeleton: `l, r = 0, len(nums) - 1
while l < r:
    m = (l + r) // 2
    if nums[m] > nums[r]:
        l = m + 1
    else:
        r = m
return nums[l]`,
    trap: "Compare with nums[r], not nums[l]; with nums[l] an unrotated array sends you the wrong way. Use r = m, not m - 1, since m may be the min.",
    time: "O(log n)",
    space: "O(1)",
  },
  {
    id: "search-in-rotated-sorted-array",
    lcNumber: 33,
    title: "Search in Rotated Sorted Array",
    url: lc("search-in-rotated-sorted-array"),
    difficulty: "Medium",
    category,
    pattern: "Binary search",
    summary: "Find the index of target in a rotated sorted array of distinct numbers, or -1, in O(log n).",
    insight:
      "At any midpoint one half is properly sorted. Check whether the target lies within that sorted half's range; search there if so, otherwise search the other half.",
    skeleton: `l, r = 0, len(nums) - 1
while l <= r:
    m = (l + r) // 2
    if nums[m] == target:
        return m
    if nums[l] <= nums[m]:  # left half sorted
        if nums[l] <= target < nums[m]:
            r = m - 1
        else:
            l = m + 1
    else:  # right half sorted
        ...`,
    trap: "Use nums[l] <= nums[m] (with =): when l == m the one-element left half counts as sorted.",
    time: "O(log n)",
    space: "O(1)",
  },
  {
    id: "time-based-key-value-store",
    lcNumber: 981,
    title: "Time Based Key-Value Store",
    url: lc("time-based-key-value-store"),
    difficulty: "Medium",
    category,
    pattern: "Binary search",
    summary:
      "Store values per key with timestamps, and get(key, t) returns the value with the largest timestamp ≤ t (or \"\").",
    insight:
      "Timestamps for a key arrive in increasing order, so each key's list is already sorted. Binary search for the last timestamp ≤ t.",
    skeleton: `self.store = defaultdict(list)  # key -> [(ts, value)]

def get(self, key, t):
    items = self.store[key]
    i = bisect_right(items, t, key=lambda x: x[0])
    return items[i - 1][1] if i else ""`,
    trap: "You want the last entry ≤ t (bisect_right, then step back one), not an exact match.",
    time: "O(log n)",
    space: "O(n)",
  },
  {
    id: "median-of-two-sorted-arrays",
    lcNumber: 4,
    title: "Median of Two Sorted Arrays",
    url: lc("median-of-two-sorted-arrays"),
    difficulty: "Hard",
    category,
    pattern: "Binary search",
    summary: "Find the median of the combination of two sorted arrays in O(log(m + n)).",
    insight:
      "Binary search how many elements the shorter array puts in the combined left half; the other array supplies the rest. The cut is right when both left maxes ≤ both right mins.",
    skeleton: `A, B = sorted((nums1, nums2), key=len)
half = (len(A) + len(B) + 1) // 2
l, r = 0, len(A)
while l <= r:
    i = (l + r) // 2  # taken from A
    j = half - i      # taken from B
    Aleft = A[i - 1] if i > 0 else -inf
    Aright = A[i] if i < len(A) else inf
    # same for B, then compare and move l / r`,
    trap: "Search the shorter array so j never goes negative. Use ±inf at the edges, and handle odd vs even total length.",
    time: "O(log(min(m, n)))",
    space: "O(1)",
  },
];
