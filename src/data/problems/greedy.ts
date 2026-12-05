import type { Problem } from "../types";

const category = "Greedy" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const greedy: Problem[] = [
  {
    id: "maximum-subarray",
    lcNumber: 53,
    title: "Maximum Subarray",
    url: lc("maximum-subarray"),
    difficulty: "Medium",
    category,
    pattern: "Kadane",
    summary: "Find the largest sum of a non-empty contiguous subarray.",
    insight: "Extend the current run while its sum helps; once the running sum is negative, start fresh at the next element.",
    skeleton: `best = cur = nums[0]
for x in nums[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)
return best`,
    trap: "Start from nums[0], not 0: if every number is negative, the answer is the largest single element.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "jump-game",
    lcNumber: 55,
    title: "Jump Game",
    url: lc("jump-game"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary: "nums[i] is the maximum jump length from index i. Decide whether you can reach the last index from the first.",
    insight: "Track the furthest index reachable so far. If you ever stand beyond it, you're stuck.",
    skeleton: `reach = 0
for i, n in enumerate(nums):
    if i > reach:
        return False
    reach = max(reach, i + n)
return True`,
    trap: "Check i > reach before extending. Trying every jump (DFS or DP) works but is O(n²).",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "jump-game-ii",
    lcNumber: 45,
    title: "Jump Game II",
    url: lc("jump-game-ii"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary: "Find the minimum number of jumps to reach the last index (it's always reachable).",
    insight:
      "BFS by ranges: the indices reachable with j jumps form a window. The next window ends at the furthest point reachable from the current one.",
    skeleton: `jumps = 0
end = far = 0
for i in range(len(nums) - 1):
    far = max(far, i + nums[i])
    if i == end:
        jumps += 1
        end = far
return jumps`,
    trap: "Loop to len - 1, not len: once you can reach the last index you don't jump from it.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "gas-station",
    lcNumber: 134,
    title: "Gas Station",
    url: lc("gas-station"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary:
      "Stations on a circle give gas[i] and the drive to the next costs cost[i]. Find the start index from which you can complete the loop, or -1.",
    insight:
      "If total gas < total cost, it's impossible. Otherwise, whenever the tank goes negative, no station from the current start up to here can work, so restart from the next station.",
    skeleton: `if sum(gas) < sum(cost):
    return -1
tank = start = 0
for i in range(len(gas)):
    tank += gas[i] - cost[i]
    if tank < 0:
        start = i + 1
        tank = 0
return start`,
    trap: "Trying every start is O(n²). The total check is what guarantees the found start completes the full loop.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "hand-of-straights",
    lcNumber: 846,
    title: "Hand of Straights",
    url: lc("hand-of-straights"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary: "Decide whether a hand of cards can be split into groups of groupSize consecutive values.",
    insight:
      "The smallest remaining card must start a group. Repeatedly take it and try to use one each of the next groupSize - 1 values.",
    skeleton: `if len(hand) % groupSize:
    return False
count = Counter(hand)
for x in sorted(count):
    n = count[x]
    if n:
        for v in range(x, x + groupSize):
            if count[v] < n:
                return False
            count[v] -= n
return True`,
    trap: "Start groups from the smallest card; starting anywhere else can strand small cards. Check divisibility first.",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "merge-triplets-to-form-target-triplet",
    lcNumber: 1899,
    title: "Merge Triplets to Form Target Triplet",
    url: lc("merge-triplets-to-form-target-triplet"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary:
      "Merging two triplets takes the element-wise max. Decide whether some merges of the given triplets can produce the target exactly.",
    insight:
      "Ignore any triplet with a value above the target (it would overshoot forever). From the rest, check that every target position is matched by at least one of them.",
    skeleton: `good = set()
for t in triplets:
    if all(t[i] <= target[i] for i in range(3)):
        for i in range(3):
            if t[i] == target[i]:
                good.add(i)
return len(good) == 3`,
    trap: "A triplet that matches one position but exceeds another can't be used at all.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "partition-labels",
    lcNumber: 763,
    title: "Partition Labels",
    url: lc("partition-labels"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary: "Cut a string into as many parts as possible so each letter appears in only one part; return the part sizes.",
    insight:
      "Record each letter's last index. Sweep, stretching the current part's end to the last index of every letter in it; when i reaches the end, cut.",
    skeleton: `last = {c: i for i, c in enumerate(s)}
out = []
start = end = 0
for i, c in enumerate(s):
    end = max(end, last[c])
    if i == end:
        out.append(end - start + 1)
        start = i + 1
return out`,
    trap: "The part's end can keep growing as new letters come in; only cut when i catches up with it.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "valid-parenthesis-string",
    lcNumber: 678,
    title: "Valid Parenthesis String",
    url: lc("valid-parenthesis-string"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary: "A string has '(', ')' and '*', where '*' can be '(', ')' or empty. Decide whether it can be balanced.",
    insight:
      "Track the range [lo, hi] of possible open counts. '(' raises both, ')' lowers both, '*' lowers lo and raises hi. Fail if hi < 0; clamp lo at 0; valid if lo == 0 at the end.",
    skeleton: `lo = hi = 0
for c in s:
    if c == "(":
        lo, hi = lo + 1, hi + 1
    elif c == ")":
        lo, hi = lo - 1, hi - 1
    else:
        lo, hi = lo - 1, hi + 1
    if hi < 0:
        return False
    lo = max(lo, 0)
return lo == 0`,
    trap: "Clamp lo at 0: open count can't go negative, but hi < 0 means too many ')' no matter what.",
    time: "O(n)",
    space: "O(1)",
  },
];
