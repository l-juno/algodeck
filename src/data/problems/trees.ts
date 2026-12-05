import type { Problem } from "../types";

const category = "Trees" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const trees: Problem[] = [
  {
    id: "invert-binary-tree",
    lcNumber: 226,
    title: "Invert Binary Tree",
    url: lc("invert-binary-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Mirror a binary tree so every node's left and right children are swapped.",
    insight: "Swap the children at every node; recursing into both subtrees covers the whole tree.",
    skeleton: `def invert(root):
    if not root:
        return None
    root.left, root.right = invert(root.right), invert(root.left)
    return root`,
    trap: "Swapping one at a time (root.left = invert(root.right) then root.right = invert(root.left)) uses the already-overwritten left. Swap both in one statement.",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "maximum-depth-of-binary-tree",
    lcNumber: 104,
    title: "Maximum Depth of Binary Tree",
    url: lc("maximum-depth-of-binary-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Count the nodes on the longest path from the root down to a leaf.",
    insight: "A tree's depth is 1 + the deeper of its two subtrees; an empty tree has depth 0.",
    skeleton: `def depth(root):
    if not root:
        return 0
    return 1 + max(depth(root.left), depth(root.right))`,
    trap: "Depth counts nodes, not edges, here; an empty tree is 0 and a single node is 1.",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "diameter-of-binary-tree",
    lcNumber: 543,
    title: "Diameter of Binary Tree",
    url: lc("diameter-of-binary-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Find the number of edges on the longest path between any two nodes of a binary tree.",
    insight:
      "The longest path bends at some node: left height + right height. A DFS returns each subtree's height while updating a global best with that sum.",
    skeleton: `best = 0
def height(node):
    nonlocal best
    if not node:
        return 0
    l, r = height(node.left), height(node.right)
    best = max(best, l + r)
    return 1 + max(l, r)
height(root)
return best`,
    trap: "The longest path need not pass through the root. What you return (height) differs from what you record (l + r).",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "balanced-binary-tree",
    lcNumber: 110,
    title: "Balanced Binary Tree",
    url: lc("balanced-binary-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Decide whether every node's left and right subtree heights differ by at most 1.",
    insight: "Compute heights bottom-up and return -1 as soon as any subtree is unbalanced, so each node is visited once.",
    skeleton: `def height(node):
    if not node:
        return 0
    l, r = height(node.left), height(node.right)
    if l < 0 or r < 0 or abs(l - r) > 1:
        return -1
    return 1 + max(l, r)
return height(root) >= 0`,
    trap: "Calling a separate height() from every node is O(n²). Balance must hold at every node, not just the root.",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "same-tree",
    lcNumber: 100,
    title: "Same Tree",
    url: lc("same-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Decide whether two binary trees have identical shape and values.",
    insight: "Two trees match when their roots match and their left and right subtrees match recursively.",
    skeleton: `def same(p, q):
    if not p or not q:
        return p is q
    return p.val == q.val and same(p.left, q.left) and same(p.right, q.right)`,
    trap: "Handle the None cases first: both None is a match, exactly one None is not.",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "subtree-of-another-tree",
    lcNumber: 572,
    title: "Subtree of Another Tree",
    url: lc("subtree-of-another-tree"),
    difficulty: "Easy",
    category,
    pattern: "Tree DFS",
    summary: "Decide whether subRoot appears in root as a complete subtree (a node and all its descendants).",
    insight: "At each node of root, run a same-tree check against subRoot; otherwise recurse into the children.",
    skeleton: `def is_subtree(root, sub):
    if not root:
        return False
    if same(root, sub):
        return True
    return is_subtree(root.left, sub) or is_subtree(root.right, sub)`,
    trap: "A matching value isn't enough; the whole subtree below it must match, including where it ends.",
    time: "O(m·n)",
    space: "O(h)",
  },
  {
    id: "lowest-common-ancestor-of-a-binary-search-tree",
    lcNumber: 235,
    title: "Lowest Common Ancestor of a Binary Search Tree",
    url: lc("lowest-common-ancestor-of-a-binary-search-tree"),
    difficulty: "Medium",
    category,
    pattern: "BST property",
    summary: "In a BST, find the deepest node that has both p and q as descendants (a node counts as its own descendant).",
    insight: "Walk down from the root: if both values are smaller go left, if both larger go right; otherwise this node is where they split.",
    skeleton: `node = root
while node:
    if p.val < node.val and q.val < node.val:
        node = node.left
    elif p.val > node.val and q.val > node.val:
        node = node.right
    else:
        return node`,
    trap: "If p is an ancestor of q, p itself is the answer; the 'split' case covers equality.",
    time: "O(h)",
    space: "O(1)",
  },
  {
    id: "binary-tree-level-order-traversal",
    lcNumber: 102,
    title: "Binary Tree Level Order Traversal",
    url: lc("binary-tree-level-order-traversal"),
    difficulty: "Medium",
    category,
    pattern: "Tree BFS",
    summary: "Return the node values level by level, left to right.",
    insight: "BFS with a queue; process exactly len(queue) nodes per round so each round is one level.",
    skeleton: `out = []
q = deque([root] if root else [])
while q:
    level = []
    for _ in range(len(q)):
        node = q.popleft()
        level.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    out.append(level)`,
    trap: "Take len(q) before the inner loop; children added during the round belong to the next level.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "binary-tree-right-side-view",
    lcNumber: 199,
    title: "Binary Tree Right Side View",
    url: lc("binary-tree-right-side-view"),
    difficulty: "Medium",
    category,
    pattern: "Tree BFS",
    summary: "List the values you'd see looking at the tree from the right: the last node of each level.",
    insight: "Level-order traversal; record the last node of each level.",
    skeleton: `out = []
q = deque([root] if root else [])
while q:
    for _ in range(len(q)):
        node = q.popleft()
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    out.append(node.val)  # last node popped this level`,
    trap: "It isn't just the right spine: a left subtree can be visible on levels where the right side is shorter.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "count-good-nodes-in-binary-tree",
    lcNumber: 1448,
    title: "Count Good Nodes in Binary Tree",
    url: lc("count-good-nodes-in-binary-tree"),
    difficulty: "Medium",
    category,
    pattern: "Tree DFS",
    summary: "A node is good if no node on the path from the root to it has a greater value. Count the good nodes.",
    insight: "DFS passing down the maximum seen on the path so far; a node is good when its value ≥ that max.",
    skeleton: `def dfs(node, hi):
    if not node:
        return 0
    good = 1 if node.val >= hi else 0
    hi = max(hi, node.val)
    return good + dfs(node.left, hi) + dfs(node.right, hi)
return dfs(root, root.val)`,
    trap: "Use ≥, not >: a node equal to the path max is still good (the root is always good).",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "validate-binary-search-tree",
    lcNumber: 98,
    title: "Validate Binary Search Tree",
    url: lc("validate-binary-search-tree"),
    difficulty: "Medium",
    category,
    pattern: "BST property",
    summary: "Decide whether a binary tree is a valid BST (left subtree strictly smaller, right strictly larger, at every node).",
    insight: "Pass down an allowed (low, high) range. Going left tightens high to the node's value; going right tightens low.",
    skeleton: `def valid(node, lo, hi):
    if not node:
        return True
    if not (lo < node.val < hi):
        return False
    return valid(node.left, lo, node.val) and valid(node.right, node.val, hi)
return valid(root, -inf, inf)`,
    trap: "Checking only each node against its direct children misses deeper violations (a right grandchild smaller than the root).",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "kth-smallest-element-in-a-bst",
    lcNumber: 230,
    title: "Kth Smallest Element in a BST",
    url: lc("kth-smallest-element-in-a-bst"),
    difficulty: "Medium",
    category,
    pattern: "BST property",
    summary: "Return the k-th smallest value (1-indexed) in a BST.",
    insight: "An in-order traversal of a BST visits values in sorted order; stop at the k-th visit.",
    skeleton: `st, node = [], root
while st or node:
    while node:
        st.append(node)
        node = node.left
    node = st.pop()
    k -= 1
    if k == 0:
        return node.val
    node = node.right`,
    trap: "Stop as soon as you reach k; collecting the whole traversal first wastes time and space.",
    time: "O(h + k)",
    space: "O(h)",
  },
  {
    id: "construct-binary-tree-from-preorder-and-inorder-traversal",
    lcNumber: 105,
    title: "Construct Binary Tree from Preorder and Inorder Traversal",
    url: lc("construct-binary-tree-from-preorder-and-inorder-traversal"),
    difficulty: "Medium",
    category,
    pattern: "Tree DFS",
    summary: "Rebuild a binary tree (unique values) from its preorder and inorder traversals.",
    insight:
      "Preorder's next value is the current root; its position in inorder splits the remaining values into left and right subtrees. Build left before right.",
    skeleton: `pos = {v: i for i, v in enumerate(inorder)}
it = iter(preorder)
def build(lo, hi):  # inorder range [lo, hi]
    if lo > hi:
        return None
    root = TreeNode(next(it))
    m = pos[root.val]
    root.left = build(lo, m - 1)
    root.right = build(m + 1, hi)
    return root
return build(0, len(inorder) - 1)`,
    trap: "Slicing lists and calling index() at every node is O(n²); use a value → index map and index ranges.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "binary-tree-maximum-path-sum",
    lcNumber: 124,
    title: "Binary Tree Maximum Path Sum",
    url: lc("binary-tree-maximum-path-sum"),
    difficulty: "Hard",
    category,
    pattern: "Tree DFS",
    summary: "Find the largest sum of node values along any path (any start and end node, no node twice).",
    insight:
      "At each node, the best path bending there is val + max(left gain, 0) + max(right gain, 0). Return upward only one branch: val + max(left, right, 0).",
    skeleton: `best = -inf
def gain(node):
    nonlocal best
    if not node:
        return 0
    l = max(gain(node.left), 0)
    r = max(gain(node.right), 0)
    best = max(best, node.val + l + r)
    return node.val + max(l, r)
gain(root)
return best`,
    trap: "Clamp negative gains to 0 (skip that branch), but start best at -inf: an all-negative tree's answer is its largest single value.",
    time: "O(n)",
    space: "O(h)",
  },
  {
    id: "serialize-and-deserialize-binary-tree",
    lcNumber: 297,
    title: "Serialize and Deserialize Binary Tree",
    url: lc("serialize-and-deserialize-binary-tree"),
    difficulty: "Hard",
    category,
    pattern: "Tree DFS",
    summary: "Turn a binary tree into a string and back into an identical tree.",
    insight:
      "Write a preorder traversal that includes a marker for every None child. That's enough to rebuild the tree by reading values back in the same order.",
    skeleton: `def serialize(root):
    out = []
    def dfs(n):
        if not n:
            out.append("#")
            return
        out.append(str(n.val))
        dfs(n.left)
        dfs(n.right)
    dfs(root)
    return ",".join(out)`,
    trap: "Without the None markers, preorder alone can't tell the shape apart. Values can be negative or multi-digit, so use a delimiter.",
    time: "O(n)",
    space: "O(n)",
  },
];
