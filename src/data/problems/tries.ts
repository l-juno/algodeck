import type { Problem } from "../types";

const category = "Tries" as const;
const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const tries: Problem[] = [
  {
    id: "implement-trie-prefix-tree",
    lcNumber: 208,
    title: "Implement Trie (Prefix Tree)",
    url: lc("implement-trie-prefix-tree"),
    difficulty: "Medium",
    category,
    pattern: "Trie",
    summary: "Build a trie with insert(word), search(word) and startsWith(prefix).",
    insight:
      "Each node maps a character to a child node and has an end-of-word flag. search and startsWith both walk the path; only search requires the flag at the end.",
    skeleton: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

def insert(self, word):
    node = self.root
    for ch in word:
        node = node.children.setdefault(ch, TrieNode())
    node.end = True`,
    trap: "Reaching the end of the path isn't enough for search: \"app\" isn't a word just because \"apple\" is.",
    time: "O(L)",
    space: "O(total chars)",
  },
  {
    id: "design-add-and-search-words-data-structure",
    lcNumber: 211,
    title: "Design Add and Search Words Data Structure",
    url: lc("design-add-and-search-words-data-structure"),
    difficulty: "Medium",
    category,
    pattern: "Trie",
    summary: "Support addWord and search(word), where '.' in the search matches any single letter.",
    insight: "Store words in a trie. Search with DFS: a letter follows one child, a '.' tries every child.",
    skeleton: `def search(self, word):
    def dfs(node, i):
        if i == len(word):
            return node.end
        ch = word[i]
        if ch == ".":
            return any(dfs(child, i + 1) for child in node.children.values())
        return ch in node.children and dfs(node.children[ch], i + 1)
    return dfs(self.root, 0)`,
    trap: "A match must end exactly at a word end (node.end), not merely run out of pattern.",
    time: "O(26^d · L)",
    space: "O(total chars)",
  },
  {
    id: "word-search-ii",
    lcNumber: 212,
    title: "Word Search II",
    url: lc("word-search-ii"),
    difficulty: "Hard",
    category,
    pattern: "Trie",
    summary: "Find every word from a list that can be traced on a letter grid through adjacent cells without reusing a cell.",
    insight:
      "Put all words in a trie and run one DFS per cell that walks the grid and the trie together, abandoning a path as soon as no word has that prefix.",
    skeleton: `root = build_trie(words)  # node.word set at word ends
found = []
def dfs(r, c, node):
    ch = board[r][c]
    nxt = node.children.get(ch)
    if not nxt:
        return
    if nxt.word:
        found.append(nxt.word)
        nxt.word = None  # report once
    board[r][c] = "#"
    # recurse into neighbors with nxt
    board[r][c] = ch`,
    trap: "Running Word Search once per word is too slow. Clear a word once found so it isn't reported twice; pruning emptied trie branches speeds it up further.",
    time: "O(m·n·4^L)",
    space: "O(total chars)",
  },
];
