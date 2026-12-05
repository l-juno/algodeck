import type { Problem } from "../types";

const category = "Linked List" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const linkedList: Problem[] = [
  {
    id: "reverse-linked-list",
    lcNumber: 206,
    title: "Reverse Linked List",
    url: lc("reverse-linked-list"),
    difficulty: "Easy",
    category,
    pattern: "Linked list manipulation",
    summary: "Reverse a singly linked list and return the new head.",
    insight: "Walk the list flipping each next pointer to point backwards, keeping prev and saving next before you overwrite it.",
    skeleton: `prev, cur = None, head
while cur:
    nxt = cur.next
    cur.next = prev
    prev, cur = cur, nxt
return prev`,
    trap: "Save cur.next before rewiring, or you lose the rest of the list. Return prev, not cur (which ends as None).",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "merge-two-sorted-lists",
    lcNumber: 21,
    title: "Merge Two Sorted Lists",
    url: lc("merge-two-sorted-lists"),
    difficulty: "Easy",
    category,
    pattern: "Linked list manipulation",
    summary: "Splice two sorted linked lists into one sorted list.",
    insight: "Use a dummy head and a tail pointer; repeatedly attach the smaller front node, then attach whatever remains.",
    skeleton: `dummy = tail = ListNode()
while l1 and l2:
    if l1.val <= l2.val:
        tail.next, l1 = l1, l1.next
    else:
        tail.next, l2 = l2, l2.next
    tail = tail.next
tail.next = l1 or l2
return dummy.next`,
    trap: "Don't forget the leftover tail of whichever list isn't empty. The dummy node avoids special-casing the head.",
    time: "O(m + n)",
    space: "O(1)",
  },
  {
    id: "reorder-list",
    lcNumber: 143,
    title: "Reorder List",
    url: lc("reorder-list"),
    difficulty: "Medium",
    category,
    pattern: "Fast & slow pointers",
    summary: "Reorder a list L0, L1, …, Ln in place into L0, Ln, L1, Ln-1, L2, …",
    insight: "Three steps: find the middle with slow/fast pointers, reverse the second half, then interleave the two halves.",
    skeleton: `slow, fast = head, head.next
while fast and fast.next:
    slow, fast = slow.next, fast.next.next
second = slow.next
slow.next = None  # cut
# reverse second, then weave head and second`,
    trap: "Cut the first half off (slow.next = None) before reversing, or you create a cycle.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "remove-nth-node-from-end-of-list",
    lcNumber: 19,
    title: "Remove Nth Node From End of List",
    url: lc("remove-nth-node-from-end-of-list"),
    difficulty: "Medium",
    category,
    pattern: "Two pointers",
    summary: "Delete the n-th node from the end of a linked list in one pass.",
    insight:
      "Move a lead pointer n steps ahead, then move both together; when the lead hits the end, the trailing pointer sits just before the node to delete.",
    skeleton: `dummy = ListNode(0, head)
slow = fast = dummy
for _ in range(n + 1):
    fast = fast.next
while fast:
    slow, fast = slow.next, fast.next
slow.next = slow.next.next
return dummy.next`,
    trap: "Removing the head breaks without a dummy node. Advance the lead n + 1 steps so the trailer stops before the target.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "copy-list-with-random-pointer",
    lcNumber: 138,
    title: "Copy List with Random Pointer",
    url: lc("copy-list-with-random-pointer"),
    difficulty: "Medium",
    category,
    pattern: "Hash map / set",
    summary: "Deep-copy a linked list whose nodes also have a random pointer to any node (or None).",
    insight:
      "First pass: create a copy of every node in a map old → new. Second pass: wire each copy's next and random through the map.",
    skeleton: `copy = {None: None}
cur = head
while cur:
    copy[cur] = Node(cur.val)
    cur = cur.next
cur = head
while cur:
    copy[cur].next = copy[cur.next]
    copy[cur].random = copy[cur.random]
    cur = cur.next
return copy[head]`,
    trap: "Map None → None so null next/random pointers need no special case.",
    time: "O(n)",
    space: "O(n)",
  },
  {
    id: "add-two-numbers",
    lcNumber: 2,
    title: "Add Two Numbers",
    url: lc("add-two-numbers"),
    difficulty: "Medium",
    category,
    pattern: "Linked list manipulation",
    summary: "Two numbers are stored as linked lists of digits, least significant first. Return their sum in the same form.",
    insight: "Add digit by digit like on paper, carrying into the next node, and keep going while either list or the carry remains.",
    skeleton: `dummy = tail = ListNode()
carry = 0
while l1 or l2 or carry:
    v = carry + (l1.val if l1 else 0) + (l2.val if l2 else 0)
    carry, d = divmod(v, 10)
    tail.next = tail = ListNode(d)
    l1 = l1.next if l1 else None
    l2 = l2.next if l2 else None
return dummy.next`,
    trap: "A final carry needs its own node (5 + 5 = 10 → 0 → 1). Lists can have different lengths.",
    time: "O(max(m, n))",
    space: "O(max(m, n))",
  },
  {
    id: "linked-list-cycle",
    lcNumber: 141,
    title: "Linked List Cycle",
    url: lc("linked-list-cycle"),
    difficulty: "Easy",
    category,
    pattern: "Fast & slow pointers",
    summary: "Decide whether a linked list loops back on itself.",
    insight: "Move one pointer one step and another two steps at a time. If there's a cycle the fast one laps the slow one; otherwise it hits the end.",
    skeleton: `slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow is fast:
        return True
return False`,
    trap: "Check both fast and fast.next before jumping two steps. A visited set works but uses O(n) space.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "find-the-duplicate-number",
    lcNumber: 287,
    title: "Find the Duplicate Number",
    url: lc("find-the-duplicate-number"),
    difficulty: "Medium",
    category,
    pattern: "Fast & slow pointers",
    summary:
      "An array of n + 1 numbers holds values 1..n with exactly one value repeated. Find it without modifying the array and in O(1) extra space.",
    insight:
      "Treat i → nums[i] as a linked list; the duplicate value is where a cycle begins. Use Floyd's algorithm: meet inside the cycle, then restart one pointer from 0 and step both by one until they meet.",
    skeleton: `slow = fast = 0
while True:
    slow = nums[slow]
    fast = nums[nums[fast]]
    if slow == fast:
        break
slow = 0
while slow != fast:
    slow, fast = nums[slow], nums[fast]
return slow`,
    trap: "The meeting point isn't the answer; you need the second phase to find the cycle's entrance. Sorting or a set breaks the constraints.",
    time: "O(n)",
    space: "O(1)",
  },
  {
    id: "lru-cache",
    lcNumber: 146,
    title: "LRU Cache",
    url: lc("lru-cache"),
    difficulty: "Medium",
    category,
    pattern: "Design",
    summary:
      "Design a fixed-capacity cache with O(1) get and put that evicts the least recently used key when full.",
    insight:
      "Combine a hash map (key → node) with a doubly linked list ordered by recency. Every get or put moves the node to the front; evict from the back.",
    skeleton: `class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.map = {}  # key -> node
        self.head, self.tail = Node(), Node()  # sentinels
        self.head.next, self.tail.prev = self.tail, self.head

    # helpers: remove(node), add_front(node)`,
    trap: "A get counts as a use too, so it must move the node. When put updates an existing key, refresh its position instead of inserting a duplicate. (OrderedDict with move_to_end works in Python.)",
    time: "O(1)",
    space: "O(capacity)",
  },
  {
    id: "merge-k-sorted-lists",
    lcNumber: 23,
    title: "Merge k Sorted Lists",
    url: lc("merge-k-sorted-lists"),
    difficulty: "Hard",
    category,
    pattern: "Heap / top-k",
    summary: "Merge k sorted linked lists into one sorted list.",
    insight: "Keep a min-heap holding the current front node of each list. Pop the smallest, append it, and push its successor.",
    skeleton: `heap = [(l.val, i, l) for i, l in enumerate(lists) if l]
heapify(heap)
dummy = tail = ListNode()
while heap:
    _, i, node = heappop(heap)
    tail.next = tail = node
    if node.next:
        heappush(heap, (node.next.val, i, node.next))
return dummy.next`,
    trap: "Include a tie-breaker (the list index) in heap entries: ListNodes can't be compared, so equal values would crash.",
    time: "O(N log k)",
    space: "O(k)",
  },
  {
    id: "reverse-nodes-in-k-group",
    lcNumber: 25,
    title: "Reverse Nodes in k-Group",
    url: lc("reverse-nodes-in-k-group"),
    difficulty: "Hard",
    category,
    pattern: "Linked list manipulation",
    summary: "Reverse the nodes of a list k at a time; a final group shorter than k stays as it is.",
    insight:
      "Before each group, walk k nodes ahead to check a full group exists. Reverse those k nodes, then reconnect the previous group's tail to the new group head.",
    skeleton: `dummy = ListNode(0, head)
group_prev = dummy
while True:
    kth = group_prev
    for _ in range(k):
        kth = kth.next
        if not kth:
            return dummy.next
    group_next = kth.next
    # reverse group_prev.next .. kth, then reconnect`,
    trap: "Don't reverse the last partial group. Keep group_prev and group_next so both ends get reattached.",
    time: "O(n)",
    space: "O(1)",
  },
];
