import type { Problem } from "../types";

const category = "Graphs" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const graphs: Problem[] = [
  {
    id: "number-of-islands",
    lcNumber: 200,
    title: "Number of Islands",
    url: lc("number-of-islands"),
    difficulty: "Medium",
    category,
    pattern: "Grid DFS/BFS",
    summary: "Count the islands (groups of '1' cells connected up/down/left/right) in a grid of '1's and '0's.",
    insight: "Scan the grid; each unvisited land cell starts a new island. Flood-fill from it to mark the whole island visited.",
    skeleton: `def sink(r, c):
    if not (0 <= r < R and 0 <= c < C) or grid[r][c] != "1":
        return
    grid[r][c] = "0"
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        sink(r + dr, c + dc)

count = 0
for r in range(R):
    for c in range(C):
        if grid[r][c] == "1":
            count += 1
            sink(r, c)`,
    trap: "Cells are strings '1'/'0', not ints. Mark cells when you visit them, or you'll count an island more than once. Deep recursion on huge grids may need BFS.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "clone-graph",
    lcNumber: 133,
    title: "Clone Graph",
    url: lc("clone-graph"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary: "Deep-copy a connected undirected graph given one of its nodes.",
    insight: "DFS with a map from original node to its copy. Create the copy before visiting neighbors, so cycles find it in the map.",
    skeleton: `copies = {}
def clone(node):
    if not node:
        return None
    if node in copies:
        return copies[node]
    copy = Node(node.val)
    copies[node] = copy
    copy.neighbors = [clone(n) for n in node.neighbors]
    return copy`,
    trap: "Register the copy in the map before recursing into neighbors, or a cycle recurses forever.",
    time: "O(V + E)",
    space: "O(V)",
  },
  {
    id: "max-area-of-island",
    lcNumber: 695,
    title: "Max Area of Island",
    url: lc("max-area-of-island"),
    difficulty: "Medium",
    category,
    pattern: "Grid DFS/BFS",
    summary: "In a 0/1 grid, find the largest number of cells in one 4-directionally connected island.",
    insight: "Flood-fill each unvisited island, with the DFS returning 1 + the areas of its neighbors; keep the max.",
    skeleton: `def area(r, c):
    if not (0 <= r < R and 0 <= c < C) or grid[r][c] != 1:
        return 0
    grid[r][c] = 0
    return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)

best = max((area(r, c) for r in range(R) for c in range(C)), default=0)`,
    trap: "Mark the cell before recursing, so it isn't counted twice.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "pacific-atlantic-water-flow",
    lcNumber: 417,
    title: "Pacific Atlantic Water Flow",
    url: lc("pacific-atlantic-water-flow"),
    difficulty: "Medium",
    category,
    pattern: "Grid DFS/BFS",
    summary:
      "Water flows to neighbors of equal or lower height. Pacific touches the top/left edges, Atlantic the bottom/right. List cells that can reach both oceans.",
    insight:
      "Reverse the flow: flood uphill from each ocean's border cells (to neighbors of equal or greater height). Answer = cells reached from both oceans.",
    skeleton: `def flood(starts):
    seen = set(starts)
    stack = list(starts)
    while stack:
        r, c = stack.pop()
        for nr, nc in neighbors(r, c):
            if (nr, nc) not in seen and heights[nr][nc] >= heights[r][c]:
                seen.add((nr, nc))
                stack.append((nr, nc))
    return seen

pac = flood([(0, c) for c in range(C)] + [(r, 0) for r in range(R)])
# atl likewise from the bottom row and right column; return pac & atl`,
    trap: "Searching downhill from every cell is O((m·n)²). In the reversed search, the comparison is ≥, not ≤.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "surrounded-regions",
    lcNumber: 130,
    title: "Surrounded Regions",
    url: lc("surrounded-regions"),
    difficulty: "Medium",
    category,
    pattern: "Grid DFS/BFS",
    summary: "Flip every region of 'O' cells that doesn't touch the border into 'X', in place.",
    insight:
      "Find what's safe instead: flood-fill from every border 'O' and mark it. Then flip all unmarked 'O's to 'X' and restore the marked ones.",
    skeleton: `def mark(r, c):
    if 0 <= r < R and 0 <= c < C and board[r][c] == "O":
        board[r][c] = "S"
        for dr, dc in DIRS:
            mark(r + dr, c + dc)

for r in range(R):
    for c in range(C):
        if (r in (0, R - 1) or c in (0, C - 1)):
            mark(r, c)
# then: "O" -> "X", "S" -> "O"`,
    trap: "Checking each region's surroundings directly is error-prone; starting from the border is simpler and linear.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "rotting-oranges",
    lcNumber: 994,
    title: "Rotting Oranges",
    url: lc("rotting-oranges"),
    difficulty: "Medium",
    category,
    pattern: "Graph BFS (shortest path)",
    summary:
      "Each minute, rotten oranges rot their fresh neighbors. Return the minutes until no fresh orange remains, or -1 if some never rot.",
    insight: "Multi-source BFS: start the queue with every rotten orange at once and count BFS levels as minutes.",
    skeleton: `q = deque()
fresh = 0
for r in range(R):
    for c in range(C):
        if grid[r][c] == 2:
            q.append((r, c))
        elif grid[r][c] == 1:
            fresh += 1
minutes = 0
while q and fresh:
    for _ in range(len(q)):
        r, c = q.popleft()
        # rot fresh neighbors, fresh -= 1, enqueue them
    minutes += 1
return minutes if fresh == 0 else -1`,
    trap: "Seed the queue with all rotten oranges, not one at a time. With no fresh oranges at the start, the answer is 0.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "walls-and-gates",
    lcNumber: 286,
    title: "Walls and Gates",
    url: lc("walls-and-gates"),
    difficulty: "Medium",
    category,
    pattern: "Graph BFS (shortest path)",
    summary:
      "In a grid of walls (-1), gates (0) and empty rooms (INF), fill each room with the distance to its nearest gate. (LeetCode Premium; free on NeetCode.)",
    insight: "Multi-source BFS from all gates at once; the first time BFS reaches a room is its shortest distance.",
    skeleton: `q = deque((r, c) for r in range(R) for c in range(C) if rooms[r][c] == 0)
while q:
    r, c = q.popleft()
    for nr, nc in neighbors(r, c):
        if rooms[nr][nc] == INF:
            rooms[nr][nc] = rooms[r][c] + 1
            q.append((nr, nc))`,
    trap: "A BFS per room (or per gate, keeping the min) is much slower than one BFS seeded with every gate.",
    time: "O(m·n)",
    space: "O(m·n)",
  },
  {
    id: "course-schedule",
    lcNumber: 207,
    title: "Course Schedule",
    url: lc("course-schedule"),
    difficulty: "Medium",
    category,
    pattern: "Topological sort",
    summary: "Given n courses and prerequisite pairs, decide whether all courses can be finished.",
    insight:
      "It's possible exactly when the prerequisite graph has no cycle. Kahn's algorithm: repeatedly take courses with no remaining prerequisites; if every course gets taken, there's no cycle.",
    skeleton: `adj = defaultdict(list)
indeg = [0] * n
for course, pre in prerequisites:
    adj[pre].append(course)
    indeg[course] += 1
q = deque(i for i in range(n) if indeg[i] == 0)
taken = 0
while q:
    c = q.popleft()
    taken += 1
    for nxt in adj[c]:
        indeg[nxt] -= 1
        if indeg[nxt] == 0:
            q.append(nxt)
return taken == n`,
    trap: "The pair [a, b] means b comes before a: the edge goes b → a. Courses with no prerequisites still count.",
    time: "O(V + E)",
    space: "O(V + E)",
  },
  {
    id: "course-schedule-ii",
    lcNumber: 210,
    title: "Course Schedule II",
    url: lc("course-schedule-ii"),
    difficulty: "Medium",
    category,
    pattern: "Topological sort",
    summary: "Return an order in which all n courses can be taken given prerequisites, or [] if impossible.",
    insight: "Same Kahn's algorithm as Course Schedule; the order courses leave the queue is a valid topological order.",
    skeleton: `# build adj and indeg as in Course Schedule
order = []
q = deque(i for i in range(n) if indeg[i] == 0)
while q:
    c = q.popleft()
    order.append(c)
    for nxt in adj[c]:
        indeg[nxt] -= 1
        if indeg[nxt] == 0:
            q.append(nxt)
return order if len(order) == n else []`,
    trap: "If a cycle exists the order is incomplete; return [] rather than the partial order.",
    time: "O(V + E)",
    space: "O(V + E)",
  },
  {
    id: "redundant-connection",
    lcNumber: 684,
    title: "Redundant Connection",
    url: lc("redundant-connection"),
    difficulty: "Medium",
    category,
    pattern: "Union find",
    summary:
      "A tree of n nodes had one extra edge added. Return the edge whose removal leaves a tree (the last such edge in the input).",
    insight: "Add edges one by one with union-find; the first edge whose endpoints are already connected closes the cycle.",
    skeleton: `parent = list(range(n + 1))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
for a, b in edges:
    ra, rb = find(a), find(b)
    if ra == rb:
        return [a, b]
    parent[ra] = rb`,
    trap: "Nodes are labeled 1..n, so size parent n + 1. Union the roots, not the nodes themselves.",
    time: "O(n·α(n))",
    space: "O(n)",
  },
  {
    id: "number-of-connected-components-in-an-undirected-graph",
    lcNumber: 323,
    title: "Number of Connected Components in an Undirected Graph",
    url: lc("number-of-connected-components-in-an-undirected-graph"),
    difficulty: "Medium",
    category,
    pattern: "Union find",
    summary:
      "Given n nodes and a list of undirected edges, count the connected components. (LeetCode Premium; free on NeetCode.)",
    insight: "Start with n components; every union that joins two different roots reduces the count by one.",
    skeleton: `parent = list(range(n))
components = n
for a, b in edges:
    ra, rb = find(a), find(b)
    if ra != rb:
        parent[ra] = rb
        components -= 1
return components`,
    trap: "Isolated nodes with no edges are components too, which is why the count starts at n.",
    time: "O(E·α(n))",
    space: "O(n)",
  },
  {
    id: "graph-valid-tree",
    lcNumber: 261,
    title: "Graph Valid Tree",
    url: lc("graph-valid-tree"),
    difficulty: "Medium",
    category,
    pattern: "Union find",
    summary: "Decide whether n nodes and a list of undirected edges form a tree. (LeetCode Premium; free on NeetCode.)",
    insight: "A tree has exactly n - 1 edges and no cycle. Check the count, then union edges and fail if any joins already-connected nodes.",
    skeleton: `if len(edges) != n - 1:
    return False
parent = list(range(n))
for a, b in edges:
    ra, rb = find(a), find(b)
    if ra == rb:
        return False
    parent[ra] = rb
return True`,
    trap: "No cycle alone isn't enough (it could be a forest); with exactly n - 1 edges, no cycle implies connected.",
    time: "O(n·α(n))",
    space: "O(n)",
  },
  {
    id: "word-ladder",
    lcNumber: 127,
    title: "Word Ladder",
    url: lc("word-ladder"),
    difficulty: "Hard",
    category,
    pattern: "Graph BFS (shortest path)",
    summary:
      "Change beginWord into endWord one letter at a time, every intermediate word in the list. Return the number of words in the shortest such sequence, or 0.",
    insight:
      "BFS over words. Find neighbors fast by grouping words under wildcard patterns like h*t, so you don't compare every pair.",
    skeleton: `if endWord not in wordList:
    return 0
buckets = defaultdict(list)
for w in wordList:
    for i in range(len(w)):
        buckets[w[:i] + "*" + w[i + 1:]].append(w)
q = deque([(beginWord, 1)])
seen = {beginWord}
while q:
    w, steps = q.popleft()
    # for each pattern of w, visit unseen words; return steps + 1 at endWord`,
    trap: "The count includes both endpoints. Return 0 if endWord isn't in the list. Mark words visited when enqueuing.",
    time: "O(n·L²)",
    space: "O(n·L²)",
  },
];
