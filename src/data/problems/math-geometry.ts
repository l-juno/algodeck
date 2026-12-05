import type { Problem } from "../types";

const category = "Math & Geometry" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const mathGeometry: Problem[] = [
  {
    id: "rotate-image",
    lcNumber: 48,
    title: "Rotate Image",
    url: lc("rotate-image"),
    difficulty: "Medium",
    category,
    pattern: "Matrix simulation",
    summary: "Rotate an n×n matrix 90° clockwise in place.",
    insight: "A clockwise rotation is a transpose (swap across the main diagonal) followed by reversing each row.",
    skeleton: `n = len(matrix)
for r in range(n):
    for c in range(r + 1, n):
        matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
for row in matrix:
    row.reverse()`,
    trap: "Transpose only above the diagonal (c > r), or every pair gets swapped twice and nothing changes.",
    time: "O(n²)",
    space: "O(1)",
  },
  {
    id: "spiral-matrix",
    lcNumber: 54,
    title: "Spiral Matrix",
    url: lc("spiral-matrix"),
    difficulty: "Medium",
    category,
    pattern: "Matrix simulation",
    summary: "Return a matrix's elements in clockwise spiral order.",
    insight: "Keep four boundaries (top, bottom, left, right). Walk one side, shrink that boundary, and repeat until they cross.",
    skeleton: `top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
out = []
while top <= bottom and left <= right:
    out += [m[top][c] for c in range(left, right + 1)]; top += 1
    out += [m[r][right] for r in range(top, bottom + 1)]; right -= 1
    if top <= bottom:
        out += [m[bottom][c] for c in range(right, left - 1, -1)]; bottom -= 1
    if left <= right:
        out += [m[r][left] for r in range(bottom, top - 1, -1)]; left += 1
return out`,
    trap: "Re-check the bounds before the bottom and left passes, or a single remaining row/column is read twice.",
    time: "O(m·n)",
    space: "O(1)",
  },
  {
    id: "set-matrix-zeroes",
    lcNumber: 73,
    title: "Set Matrix Zeroes",
    url: lc("set-matrix-zeroes"),
    difficulty: "Medium",
    category,
    pattern: "Matrix simulation",
    summary: "If a cell is 0, set its whole row and column to 0, in place.",
    insight:
      "Find all the zeros before changing anything. For O(1) space, use the first row and column as the markers, with one extra flag for the first row (or column) itself.",
    skeleton: `rows, cols = set(), set()  # O(m + n) version
for r in range(R):
    for c in range(C):
        if matrix[r][c] == 0:
            rows.add(r)
            cols.add(c)
for r in range(R):
    for c in range(C):
        if r in rows or c in cols:
            matrix[r][c] = 0`,
    trap: "Zeroing as you scan spreads zeros you created yourself. In the O(1) version, zero the first row/column last.",
    time: "O(m·n)",
    space: "O(1)",
  },
  {
    id: "happy-number",
    lcNumber: 202,
    title: "Happy Number",
    url: lc("happy-number"),
    difficulty: "Easy",
    category,
    pattern: "Fast & slow pointers",
    summary: "Repeatedly replace n with the sum of the squares of its digits. n is happy if this reaches 1. Decide whether it does.",
    insight: "The sequence either reaches 1 or falls into a cycle. Detect the cycle with a seen-set or slow/fast pointers.",
    skeleton: `def step(x):
    return sum(int(d) ** 2 for d in str(x))
slow, fast = n, step(n)
while fast != 1 and slow != fast:
    slow = step(slow)
    fast = step(step(fast))
return fast == 1`,
    trap: "Unhappy numbers loop forever rather than growing, so you need cycle detection, not an iteration cap.",
    time: "O(log n)",
    space: "O(1)",
  },
  {
    id: "plus-one",
    lcNumber: 66,
    title: "Plus One",
    url: lc("plus-one"),
    difficulty: "Easy",
    category,
    pattern: "Math",
    summary: "A number is stored as a list of digits, most significant first. Add one to it.",
    insight: "Walk from the end: 9 becomes 0 and the carry continues; any other digit is incremented and you're done.",
    skeleton: `for i in range(len(digits) - 1, -1, -1):
    if digits[i] < 9:
        digits[i] += 1
        return digits
    digits[i] = 0
return [1] + digits`,
    trap: "All nines (999) need a new leading 1.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "powx-n",
    lcNumber: 50,
    title: "Pow(x, n)",
    url: lc("powx-n"),
    difficulty: "Medium",
    category,
    pattern: "Math",
    summary: "Compute x raised to the integer power n (n may be negative) without a built-in power function.",
    insight: "Fast exponentiation: square the base and halve the exponent each step, multiplying into the result when the current bit of n is 1.",
    skeleton: `if n < 0:
    x, n = 1 / x, -n
result = 1
while n:
    if n & 1:
        result *= x
    x *= x
    n >>= 1
return result`,
    trap: "Multiplying n times is O(n) and times out for n around 2^31. Handle negative n by inverting x.",
    time: "O(log n)",
    space: "O(1)",
  },
  {
    id: "multiply-strings",
    lcNumber: 43,
    title: "Multiply Strings",
    url: lc("multiply-strings"),
    difficulty: "Medium",
    category,
    pattern: "Math",
    summary: "Multiply two non-negative integers given as strings, without converting them to integers directly.",
    insight:
      "Grade-school multiplication: digit i of a times digit j of b lands at position i + j + 1 of a result array of length m + n; then carry.",
    skeleton: `res = [0] * (len(a) + len(b))
for i in range(len(a) - 1, -1, -1):
    for j in range(len(b) - 1, -1, -1):
        p = int(a[i]) * int(b[j]) + res[i + j + 1]
        res[i + j + 1] = p % 10
        res[i + j] += p // 10
s = "".join(map(str, res)).lstrip("0")
return s or "0"`,
    trap: "Strip leading zeros, but return \"0\" if everything was zero.",
    time: "O(m·n)",
    space: "O(m + n)",
  },
  {
    id: "detect-squares",
    lcNumber: 2013,
    title: "Detect Squares",
    url: lc("detect-squares"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary:
      "Add points (duplicates allowed), and count the ways a query point forms an axis-aligned square of positive area with three stored points.",
    insight:
      "Each stored point diagonal to the query (equal, non-zero |dx| and |dy|) fixes the square; multiply the counts of the other two corners.",
    skeleton: `self.count = Counter()  # (x, y) -> times added

def count(self, point):
    qx, qy = point
    total = 0
    for (x, y), n in list(self.count.items()):
        if abs(x - qx) == abs(y - qy) and x != qx:
            total += n * self.count[(x, qy)] * self.count[(qx, y)]
    return total`,
    trap: "Duplicate points multiply the count. Exclude zero-size \"squares\" (x == qx).",
    time: "O(n)",
    space: "O(n)",
  },
];
