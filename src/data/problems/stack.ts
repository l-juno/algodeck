import type { Problem } from "../types";

const category = "Stack" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const stack: Problem[] = [
  {
    id: "valid-parentheses",
    lcNumber: 20,
    title: "Valid Parentheses",
    url: lc("valid-parentheses"),
    difficulty: "Easy",
    category,
    pattern: "Stack",
    summary: "Decide whether a string of ()[]{} brackets is properly opened, closed and nested.",
    insight: "Push openers; each closer must match the most recent unmatched opener, which is the top of the stack.",
    skeleton: `pairs = {")": "(", "]": "[", "}": "{"}
st = []
for c in s:
    if c in pairs:
        if not st or st.pop() != pairs[c]:
            return False
    else:
        st.append(c)
return not st`,
    trap: "A closer with an empty stack is invalid, and leftover openers at the end are too.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "min-stack",
    lcNumber: 155,
    title: "Min Stack",
    url: lc("min-stack"),
    difficulty: "Medium",
    category,
    pattern: "Design",
    summary: "Design a stack supporting push, pop, top and getMin, all in O(1).",
    insight: "Store alongside each element the minimum of the stack at the moment it was pushed. Popping restores the old min for free.",
    skeleton: `class MinStack:
    def __init__(self):
        self.st = []  # (value, min so far)

    def push(self, val):
        m = min(val, self.st[-1][1]) if self.st else val
        self.st.append((val, m))`,
    trap: "A single min variable breaks on pop: you can't recover the previous minimum.",
    time: "O(1)",
    space: "O(n)",
  },
  {
    id: "evaluate-reverse-polish-notation",
    lcNumber: 150,
    title: "Evaluate Reverse Polish Notation",
    url: lc("evaluate-reverse-polish-notation"),
    difficulty: "Medium",
    category,
    pattern: "Stack",
    summary: "Evaluate an arithmetic expression given in postfix order (operands before their operator) with + - * /.",
    insight: "Push numbers; on an operator, pop the top two, apply it, and push the result. The last value left is the answer.",
    skeleton: `st = []
for tok in tokens:
    if tok in "+-*/":
        b, a = st.pop(), st.pop()
        st.append(apply(a, b, tok))
    else:
        st.append(int(tok))
return st[0]`,
    trap: "Pop order matters (b first, then a: a - b). Division truncates toward zero, so use int(a / b), not a // b.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "generate-parentheses",
    lcNumber: 22,
    title: "Generate Parentheses",
    url: lc("generate-parentheses"),
    difficulty: "Medium",
    category,
    pattern: "Backtracking",
    summary: "List every well-formed string made of n pairs of parentheses.",
    insight: "Build left to right: you may add '(' while fewer than n are open, and ')' only while closes < opens.",
    skeleton: `out = []
def go(cur, opened, closed):
    if len(cur) == 2 * n:
        out.append(cur)
        return
    if opened < n:
        go(cur + "(", opened + 1, closed)
    if closed < opened:
        go(cur + ")", opened, closed + 1)
go("", 0, 0)`,
    trap: "Generating all 2^(2n) strings and filtering is far too slow; prune with the two counters as you go.",
    time: "O(4^n / √n)",
    space: "O(n)",
  },
  {
    id: "daily-temperatures",
    lcNumber: 739,
    title: "Daily Temperatures",
    url: lc("daily-temperatures"),
    difficulty: "Medium",
    category,
    pattern: "Monotonic stack / deque",
    summary: "For each day, find how many days you wait for a warmer temperature (0 if never).",
    insight:
      "Keep a stack of days still waiting, with temperatures decreasing. A warmer day pops every cooler day on top and answers them.",
    skeleton: `ans = [0] * len(temps)
st = []  # indices waiting for a warmer day
for i, t in enumerate(temps):
    while st and temps[st[-1]] < t:
        j = st.pop()
        ans[j] = i - j
    st.append(i)`,
    trap: "Use strict <: an equal temperature is not warmer.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "car-fleet",
    lcNumber: 853,
    title: "Car Fleet",
    url: lc("car-fleet"),
    difficulty: "Medium",
    category,
    pattern: "Stack",
    summary:
      "Cars drive toward a target on one lane and can't pass; a car catching up joins the slower car as a fleet. Count the fleets that arrive.",
    insight:
      "Sort by position, closest to the target first, and compute each car's arrival time. A car that would arrive no later than the fleet ahead of it joins that fleet; otherwise it starts a new one.",
    skeleton: `cars = sorted(zip(position, speed), reverse=True)
fleets = 0
lead = 0  # arrival time of the fleet ahead
for p, s in cars:
    t = (target - p) / s
    if t > lead:
        fleets += 1
        lead = t
return fleets`,
    trap: "Process from the front car backwards. A car arriving at exactly the same time as the one ahead joins it.",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "largest-rectangle-in-histogram",
    lcNumber: 84,
    title: "Largest Rectangle in Histogram",
    url: lc("largest-rectangle-in-histogram"),
    difficulty: "Hard",
    category,
    pattern: "Monotonic stack / deque",
    summary: "Given bar heights of width 1, find the area of the largest rectangle inside the histogram.",
    insight:
      "Keep a stack of bars with increasing heights. When a shorter bar arrives, each taller bar popped can't extend further right; its width runs from the new stack top to the current index.",
    skeleton: `st = []  # (start index, height), heights increasing
best = 0
for i, h in enumerate(heights + [0]):
    start = i
    while st and st[-1][1] >= h:
        j, hj = st.pop()
        best = max(best, hj * (i - j))
        start = j
    st.append((start, h))`,
    trap: "A popped bar's left edge carries over to the shorter bar that replaces it. The 0 sentinel at the end flushes the stack.",
    time: "O(n)",
    space: "O(n)",
  },
];
