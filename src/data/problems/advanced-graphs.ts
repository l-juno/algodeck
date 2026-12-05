import type { Problem } from "../types";

const category = "Advanced Graphs" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const advancedGraphs: Problem[] = [
  {
    id: "reconstruct-itinerary",
    lcNumber: 332,
    title: "Reconstruct Itinerary",
    url: lc("reconstruct-itinerary"),
    difficulty: "Hard",
    category,
    pattern: "Backtracking",
    summary:
      "Given flight tickets [from, to], build the itinerary starting at JFK that uses every ticket exactly once, choosing the lexically smallest if several work.",
    insight:
      "DFS from JFK always taking the smallest destination, using up each ticket. To avoid backtracking out of dead ends, append an airport only once it has no tickets left (Hierholzer's), then reverse the route.",
    skeleton: `graph = defaultdict(list)
for a, b in sorted(tickets, reverse=True):
    graph[a].append(b)  # pop() gives the smallest
route = []
def visit(a):
    while graph[a]:
        visit(graph[a].pop())
    route.append(a)
visit("JFK")
return route[::-1]`,
    trap: "Greedily taking the smallest destination can strand you in a dead end; post-order appending fixes that without backtracking.",
    time: "O(E log E)",
    space: "O(E)",
  },
  {
    id: "min-cost-to-connect-all-points",
    lcNumber: 1584,
    title: "Min Cost to Connect All Points",
    url: lc("min-cost-to-connect-all-points"),
    difficulty: "Medium",
    category,
    pattern: "Minimum spanning tree",
    summary: "Connect all 2D points with the least total Manhattan-distance cost (a minimum spanning tree).",
    insight:
      "The graph is complete, so use Prim's with an array: keep each point's cheapest edge into the tree, repeatedly add the cheapest outside point, and update the others.",
    skeleton: `n = len(points)
dist = [inf] * n
dist[0] = 0
in_tree = [False] * n
total = 0
for _ in range(n):
    i = min((j for j in range(n) if not in_tree[j]), key=dist.__getitem__)
    in_tree[i] = True
    total += dist[i]
    for j in range(n):
        if not in_tree[j]:
            dist[j] = min(dist[j], manhattan(points[i], points[j]))
return total`,
    trap: "Kruskal's needs all n² edges sorted (O(n² log n)); the array version of Prim's is O(n²) with no heap.",
    time: "O(n²)",
    space: "O(n)",
  },
  {
    id: "network-delay-time",
    lcNumber: 743,
    title: "Network Delay Time",
    url: lc("network-delay-time"),
    difficulty: "Medium",
    category,
    pattern: "Dijkstra",
    summary:
      "A signal starts at node k in a directed weighted graph. Return how long until every node receives it, or -1 if some never do.",
    insight: "Dijkstra from k gives the shortest arrival time at each node; the answer is the largest of those times.",
    skeleton: `adj = defaultdict(list)
for u, v, w in times:
    adj[u].append((v, w))
dist = {}
h = [(0, k)]
while h:
    d, u = heappop(h)
    if u in dist:
        continue
    dist[u] = d
    for v, w in adj[u]:
        if v not in dist:
            heappush(h, (d + w, v))
return max(dist.values()) if len(dist) == n else -1`,
    trap: "Skip stale heap entries for nodes already finalized. Unreachable nodes mean -1.",
    time: "O(E log V)",
    space: "O(V + E)",
  },
  {
    id: "swim-in-rising-water",
    lcNumber: 778,
    title: "Swim in Rising Water",
    url: lc("swim-in-rising-water"),
    difficulty: "Hard",
    category,
    pattern: "Dijkstra",
    summary:
      "At time t you can swim through cells with elevation ≤ t. Find the earliest time you can get from the top-left to the bottom-right of the grid.",
    insight:
      "Minimize the maximum elevation along the path. Dijkstra-style: always expand the reachable cell with the lowest elevation, tracking the highest seen so far.",
    skeleton: `h = [(grid[0][0], 0, 0)]
seen = {(0, 0)}
while h:
    t, r, c = heappop(h)
    if (r, c) == (n - 1, n - 1):
        return t
    for nr, nc in neighbors(r, c):
        if (nr, nc) not in seen:
            seen.add((nr, nc))
            heappush(h, (max(t, grid[nr][nc]), nr, nc))`,
    trap: "Path cost is the maximum along the path, not the sum. Binary search on t plus a flood fill also works.",
    time: "O(n² log n)",
    space: "O(n²)",
  },
  {
    id: "alien-dictionary",
    lcNumber: 269,
    title: "Alien Dictionary",
    url: lc("alien-dictionary"),
    difficulty: "Hard",
    category,
    pattern: "Topological sort",
    summary:
      "Given words sorted in an unknown alphabet, return a possible letter order, or \"\" if the ordering is invalid. (LeetCode Premium; free on NeetCode.)",
    insight:
      "Each adjacent pair of words gives one rule: their first differing letters are ordered. Topologically sort the letters; a cycle means no valid order.",
    skeleton: `adj = {c: set() for w in words for c in w}
indeg = {c: 0 for c in adj}
for a, b in zip(words, words[1:]):
    if len(a) > len(b) and a.startswith(b):
        return ""
    for x, y in zip(a, b):
        if x != y:
            if y not in adj[x]:
                adj[x].add(y)
                indeg[y] += 1
            break
# Kahn's algorithm over the letters`,
    trap: "A word before its own prefix (\"abc\" before \"ab\") is invalid. Only the first difference in each pair counts. Include letters with no rules.",
    time: "O(total chars)",
    space: "O(1)",
  },
  {
    id: "cheapest-flights-within-k-stops",
    lcNumber: 787,
    title: "Cheapest Flights Within K Stops",
    url: lc("cheapest-flights-within-k-stops"),
    difficulty: "Medium",
    category,
    pattern: "Graph BFS (shortest path)",
    summary: "Find the cheapest price from src to dst using at most k stops (k + 1 flights), or -1.",
    insight:
      "Bellman-Ford limited to k + 1 rounds: each round relaxes every flight once, using a copy of the previous round's prices so a round adds at most one flight.",
    skeleton: `price = [inf] * n
price[src] = 0
for _ in range(k + 1):
    nxt = price[:]
    for u, v, w in flights:
        if price[u] + w < nxt[v]:
            nxt[v] = price[u] + w
    price = nxt
return price[dst] if price[dst] < inf else -1`,
    trap: "Relax from the previous round's copy; updating in place lets one round chain several flights. Plain Dijkstra ignores the stop limit.",
    time: "O(k·E)",
    space: "O(n)",
  },
];
