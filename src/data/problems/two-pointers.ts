import type { Problem } from "../types";

const category = "Two Pointers" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const twoPointers: Problem[] = [
  {
    id: "valid-palindrome",
    lcNumber: 125,
    title: "Valid Palindrome",
    url: lc("valid-palindrome"),
    difficulty: "Easy",
    category,
    pattern: "Two pointers",
    summary:
      "Decide whether a string reads the same forwards and backwards after lowercasing it and ignoring non-alphanumeric characters.",
    insight:
      "Move pointers in from both ends, skipping non-alphanumeric characters, and compare lowercase characters. Fail on the first mismatch.",
    skeleton: `l, r = 0, len(s) - 1
while l < r:
    while l < r and not s[l].isalnum():
        l += 1
    while l < r and not s[r].isalnum():
        r -= 1
    if s[l].lower() != s[r].lower():
        return False
    l += 1
    r -= 1
return True`,
    trap: "The inner skip loops need their own l < r check, or a string of only punctuation walks off the end.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "two-sum-ii-input-array-is-sorted",
    lcNumber: 167,
    title: "Two Sum II - Input Array Is Sorted",
    url: lc("two-sum-ii-input-array-is-sorted"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary:
      "In a sorted array, return the 1-indexed positions of the two numbers that sum to a target, using O(1) extra space.",
    insight:
      "Start at both ends. Sum too small → move left up; too big → move right down. Because the array is sorted, each move safely rules out one number.",
    skeleton: `l, r = 0, len(numbers) - 1
while l < r:
    s = numbers[l] + numbers[r]
    if s == target:
        return [l + 1, r + 1]
    if s < target:
        l += 1
    else:
        r -= 1`,
    trap: "The answer is 1-indexed. A hash map works but uses O(n) space, which this version forbids.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "3sum",
    lcNumber: 15,
    title: "3Sum",
    url: lc("3sum"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary: "Find all unique triplets in an array whose values sum to zero.",
    insight:
      "Sort, then fix each value a and run Two Sum II (two pointers) on the rest looking for -a. Skip equal neighbors to avoid duplicate triplets.",
    skeleton: `nums.sort()
res = []
for i, a in enumerate(nums):
    if i > 0 and a == nums[i - 1]:
        continue
    l, r = i + 1, len(nums) - 1
    while l < r:
        s = a + nums[l] + nums[r]
        # s < 0: l += 1 | s > 0: r -= 1
        # s == 0: record, then move l past duplicates`,
    trap: "Duplicates in two places: skip a repeated anchor a, and after recording a triplet advance l while nums[l] == nums[l - 1].",
    time: "O(n²)",
    space: "O(1)",
  },
  {
    id: "container-with-most-water",
    lcNumber: 11,
    title: "Container With Most Water",
    url: lc("container-with-most-water"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary:
      "Given heights of vertical lines, choose two lines that, together with the x-axis, hold the most water.",
    insight:
      "Start with the widest container. Its height is limited by the shorter line, so move the shorter side inward; moving the taller one can never give more water.",
    skeleton: `l, r = 0, len(height) - 1
best = 0
while l < r:
    best = max(best, (r - l) * min(height[l], height[r]))
    if height[l] < height[r]:
        l += 1
    else:
        r -= 1
return best`,
    trap: "Width is r - l, not r - l + 1. Trying every pair is O(n²) and times out.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "trapping-rain-water",
    lcNumber: 42,
    title: "Trapping Rain Water",
    url: lc("trapping-rain-water"),
    difficulty: "Hard",
    category,
    pattern: "Two pointers",
    summary: "Given an elevation map of bar heights, compute how much rain water collects between the bars.",
    insight:
      "Water above bar i = min(tallest to its left, tallest to its right) - height[i]. The side with the smaller running max is the bottleneck, so settle that side's water and move it inward.",
    skeleton: `l, r = 0, len(height) - 1
left_max, right_max = height[l], height[r]
water = 0
while l < r:
    if left_max < right_max:
        l += 1
        left_max = max(left_max, height[l])
        water += left_max - height[l]
    else:
        r -= 1
        right_max = max(right_max, height[r])
        water += right_max - height[r]
return water`,
    trap: "Update the running max before adding water so the amount is never negative. Prefix/suffix max arrays also work but use O(n) space.",
    time: "O(n)",
    space: "O(1)",
  },
];
