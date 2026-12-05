import type { Problem } from "../types";

const category = "Bit Manipulation" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const bitManipulation: Problem[] = [
  {
    id: "single-number",
    lcNumber: 136,
    title: "Single Number",
    url: lc("single-number"),
    difficulty: "Easy",
    category,
    pattern: "Bit manipulation",
    summary: "Every number appears twice except one. Find it in O(n) time and O(1) space.",
    insight: "XOR everything: x ^ x = 0 and x ^ 0 = x, so the pairs cancel and the single number remains.",
    skeleton: `res = 0
for x in nums:
    res ^= x
return res`,
    trap: "A hash set works but uses O(n) space, which breaks the constraint.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "number-of-1-bits",
    lcNumber: 191,
    title: "Number of 1 Bits",
    url: lc("number-of-1-bits"),
    difficulty: "Easy",
    category,
    pattern: "Bit manipulation",
    summary: "Count the 1 bits in the binary form of a positive integer.",
    insight: "n & (n - 1) clears the lowest set bit; count how many times you can do that before n is 0.",
    skeleton: `count = 0
while n:
    n &= n - 1
    count += 1
return count`,
    trap: "Shifting and checking every bit also works but always loops 32 times; this loops once per set bit.",
    time: "O(1)",
    space: "O(1)",
  },
  {
    id: "counting-bits",
    lcNumber: 338,
    title: "Counting Bits",
    url: lc("counting-bits"),
    difficulty: "Easy",
    category,
    pattern: "Bit manipulation",
    summary: "For every i from 0 to n, return the number of 1 bits in i.",
    insight: "i has the same bits as i >> 1 plus its own lowest bit: bits[i] = bits[i >> 1] + (i & 1).",
    skeleton: `bits = [0] * (n + 1)
for i in range(1, n + 1):
    bits[i] = bits[i >> 1] + (i & 1)
return bits`,
    trap: "Counting each number separately is O(n log n); the recurrence reuses earlier answers for O(n).",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "reverse-bits",
    lcNumber: 190,
    title: "Reverse Bits",
    url: lc("reverse-bits"),
    difficulty: "Easy",
    category,
    pattern: "Bit manipulation",
    summary: "Reverse the bit order of a 32-bit unsigned integer.",
    insight: "32 times: shift the result left, append n's lowest bit, and shift n right.",
    skeleton: `res = 0
for _ in range(32):
    res = (res << 1) | (n & 1)
    n >>= 1
return res`,
    trap: "Always do exactly 32 steps; stopping when n hits 0 drops the leading zeros that become trailing zeros.",
    time: "O(1)",
    space: "O(1)",
  },
  {
    id: "missing-number",
    lcNumber: 268,
    title: "Missing Number",
    url: lc("missing-number"),
    difficulty: "Easy",
    category,
    pattern: "Bit manipulation",
    summary: "An array holds n distinct numbers from 0..n with exactly one missing. Find it.",
    insight: "XOR all indices 0..n with all values; every present number cancels, leaving the missing one. (Or: n(n+1)/2 − sum.)",
    skeleton: `res = len(nums)
for i, x in enumerate(nums):
    res ^= i ^ x
return res`,
    trap: "The range is 0..n inclusive, so start with res = n to include the last index.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "sum-of-two-integers",
    lcNumber: 371,
    title: "Sum of Two Integers",
    url: lc("sum-of-two-integers"),
    difficulty: "Medium",
    category,
    pattern: "Bit manipulation",
    summary: "Add two integers without using + or -.",
    insight:
      "a ^ b adds without carrying; (a & b) << 1 is the carry. Repeat until there's no carry. In Python, mask to 32 bits to emulate overflow.",
    skeleton: `MASK = 0xFFFFFFFF
while b & MASK:
    a, b = (a ^ b), (a & b) << 1
    a &= MASK  # keep values 32-bit
return a if a <= 0x7FFFFFFF else ~(a ^ MASK)`,
    trap: "Python ints are unbounded, so negative numbers loop forever without the mask; convert back to a signed value at the end.",
    time: "O(1)",
    space: "O(1)",
  },
  {
    id: "reverse-integer",
    lcNumber: 7,
    title: "Reverse Integer",
    url: lc("reverse-integer"),
    difficulty: "Medium",
    category,
    pattern: "Math",
    summary: "Reverse the digits of a signed 32-bit integer; return 0 if the result overflows 32 bits.",
    insight: "Pop digits off the end and push them onto the result, checking against the 32-bit range.",
    skeleton: `sign = -1 if x < 0 else 1
x = abs(x)
res = 0
while x:
    res = res * 10 + x % 10
    x //= 10
res *= sign
return res if -2**31 <= res <= 2**31 - 1 else 0`,
    trap: "Python's % and // round toward -inf on negatives; work with abs(x). Check the overflow range.",
    time: "O(log x)",
    space: "O(1)",
  },
];
