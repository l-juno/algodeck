import type { Problem } from "../types";

const category = "Heap / Priority Queue" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const heap: Problem[] = [
  {
    id: "kth-largest-element-in-a-stream",
    lcNumber: 703,
    title: "Kth Largest Element in a Stream",
    url: lc("kth-largest-element-in-a-stream"),
    difficulty: "Easy",
    category,
    pattern: "Heap / top-k",
    summary: "Design a class that accepts numbers one at a time and reports the k-th largest seen so far after each add.",
    insight: "Keep a min-heap of the k largest values. Its top is the k-th largest; anything smaller than the top is irrelevant.",
    skeleton: `def __init__(self, k, nums):
    self.k, self.h = k, nums
    heapify(self.h)
    while len(self.h) > k:
        heappop(self.h)

def add(self, val):
    heappush(self.h, val)
    if len(self.h) > self.k:
        heappop(self.h)
    return self.h[0]`,
    trap: "Use a min-heap of size k, not a max-heap of everything. The initial list can be shorter than k.",
    time: "O(log k)",
    space: "O(k)",
  },
  {
    id: "last-stone-weight",
    lcNumber: 1046,
    title: "Last Stone Weight",
    url: lc("last-stone-weight"),
    difficulty: "Easy",
    category,
    pattern: "Heap / top-k",
    summary:
      "Repeatedly smash the two heaviest stones: equal ones both vanish, otherwise the difference remains. Return the last stone's weight, or 0.",
    insight: "A max-heap gives the two heaviest each round. In Python, push negated weights into heapq.",
    skeleton: `h = [-s for s in stones]
heapify(h)
while len(h) > 1:
    a, b = -heappop(h), -heappop(h)
    if a != b:
        heappush(h, -(a - b))
return -h[0] if h else 0`,
    trap: "heapq is a min-heap: negate on the way in and on the way out. Return 0 if nothing is left.",
    time: "O(n log n)",
    space: "O(n)",
  },
  {
    id: "k-closest-points-to-origin",
    lcNumber: 973,
    title: "K Closest Points to Origin",
    url: lc("k-closest-points-to-origin"),
    difficulty: "Medium",
    category,
    pattern: "Heap / top-k",
    summary: "Return the k points closest to (0, 0).",
    insight:
      "Keep a max-heap of size k keyed on squared distance; when it grows past k, drop the farthest. What remains are the k closest.",
    skeleton: `h = []
for x, y in points:
    heappush(h, (-(x * x + y * y), x, y))
    if len(h) > k:
        heappop(h)
return [[x, y] for _, x, y in h]`,
    trap: "Compare squared distances; no square root needed. A size-k heap is O(n log k) versus O(n log n) for sorting.",
    time: "O(n log k)",
    space: "O(k)",
  },
  {
    id: "kth-largest-element-in-an-array",
    lcNumber: 215,
    title: "Kth Largest Element in an Array",
    url: lc("kth-largest-element-in-an-array"),
    difficulty: "Medium",
    category,
    pattern: "Heap / top-k",
    summary: "Find the k-th largest value in an unsorted array (by sorted position, so duplicates count).",
    insight:
      "Keep a min-heap of the k largest values seen; its top is the answer. Quickselect averages O(n) if you want faster.",
    skeleton: `h = []
for x in nums:
    heappush(h, x)
    if len(h) > k:
        heappop(h)
return h[0]`,
    trap: "Duplicates count separately ([3, 3, 2], k = 2 → 3). Plain quickselect degrades to O(n²) on adversarial input without a random pivot.",
    time: "O(n log k)",
    space: "O(k)",
  },
  {
    id: "task-scheduler",
    lcNumber: 621,
    title: "Task Scheduler",
    url: lc("task-scheduler"),
    difficulty: "Medium",
    category,
    pattern: "Greedy",
    summary:
      "Tasks are letters; identical tasks need at least n idle-or-other slots between them. Find the minimum number of time slots to finish all tasks.",
    insight:
      "The most frequent task sets the frame: (maxCount - 1) gaps of size n + 1, plus one slot for each task tied for the max. If there are more tasks than that, no idling is needed.",
    skeleton: `counts = Counter(tasks).values()
top = max(counts)
ties = sum(1 for c in counts if c == top)
return max(len(tasks), (top - 1) * (n + 1) + ties)`,
    trap: "Take the max with len(tasks): when there are many distinct tasks the gaps fill up and no idle time is needed. (Simulating with a heap and cooldown queue also works.)",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "design-twitter",
    lcNumber: 355,
    title: "Design Twitter",
    url: lc("design-twitter"),
    difficulty: "Medium",
    category,
    pattern: "Heap / top-k",
    summary:
      "Design post, follow, unfollow and getNewsFeed, where the feed is the 10 most recent tweets by the user and the people they follow.",
    insight:
      "Store each user's tweets with an increasing timestamp. For the feed, merge followees' tweet lists with a heap, starting from each list's newest, and stop after 10.",
    skeleton: `self.time = 0
self.tweets = defaultdict(list)    # user -> [(time, id)]
self.following = defaultdict(set)

def getNewsFeed(self, user):
    users = self.following[user] | {user}
    h = []
    for u in users:
        if self.tweets[u]:
            i = len(self.tweets[u]) - 1
            t, tid = self.tweets[u][i]
            heappush(h, (-t, tid, u, i))
    # pop up to 10, pushing each user's previous tweet`,
    trap: "Users see their own tweets. Unfollowing yourself (or someone you don't follow) must not crash; use discard.",
    time: "O(f log f)",
    space: "O(n)",
  },
  {
    id: "find-median-from-data-stream",
    lcNumber: 295,
    title: "Find Median from Data Stream",
    url: lc("find-median-from-data-stream"),
    difficulty: "Hard",
    category,
    pattern: "Two heaps",
    summary: "Design addNum and findMedian for a growing stream of numbers.",
    insight:
      "Keep the smaller half in a max-heap and the larger half in a min-heap, with sizes differing by at most one. The median is at the tops.",
    skeleton: `self.lo = []  # max-heap (negated), smaller half
self.hi = []  # min-heap, larger half

def addNum(self, x):
    heappush(self.lo, -x)
    heappush(self.hi, -heappop(self.lo))
    if len(self.hi) > len(self.lo):
        heappush(self.lo, -heappop(self.hi))`,
    trap: "Every new number must pass through both heaps (or be compared) to keep lo ≤ hi; just balancing sizes isn't enough.",
    time: "O(log n)",
    space: "O(n)",
  },
];
