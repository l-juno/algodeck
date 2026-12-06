# AlgoDeck — Implementation Plan

A spaced-repetition app for the iPhone that keeps your memory of NeetCode 150 solutions fresh, so that when you sit down to code a problem you know where to start.

Status: **M3 drafted:** all 150 problems are in the app, waiting for your review (category by category). **M4 deployed** to https://l-juno.github.io/algodeck/ (auto-deploys on push to main); waiting for the iPhone install + airplane-mode check.

---

## 1. Goal and core idea

**Goal:** a few minutes of review each time the app is opened (about 10 cards, 2–4 min), on the iPhone, in Python.

**What to memorize:** not the full code, but the few decisions that unlock it. Blanking at the editor usually comes down to forgetting one of these:

1. **Pattern**: what kind of problem this is (sliding window, monotonic stack, topological sort…)
2. **Key insight**: the one sentence that makes the solution click
3. **Skeleton**: the first 3–5 lines you'd write (data structures and loop setup)
4. **Trap**: the edge case or off-by-one that breaks a naive version
5. **Complexity**: time and space

Each problem is one **note** that produces **five cards**, one for each item above. Each card is scheduled separately.

---

## 2. Card types

| # | Type | Front | Back | Answer format | Grading |
|---|------|-------|------|---------------|---------|
| 1 | **Pattern** | Problem summary, **title hidden** (the title often gives the pattern away) | Pattern + title | Multiple choice (1 correct + 3 distractors) | Wrong → Again (automatic). Right → choose Hard / Good / Easy |
| 2 | **Insight** | Title + summary + "What's the key insight?" | Insight sentence | Think, reveal, grade yourself | Again / Hard / Good / Easy |
| 3 | **Skeleton** | Title + summary + "Write the setup" | Python skeleton (code block) | Think or write on paper, reveal, grade yourself | Again / Hard / Good / Easy |
| 4 | **Trap** | Title + "What breaks a naive solution?" | Trap / edge case | Think, reveal, grade yourself | Again / Hard / Good / Easy |
| 5 | **Complexity** | Title + summary | Time · space | Multiple choice | Same as Pattern |

Design rules:
- **Multiple choice only for classification** (pattern, complexity). Insight and skeleton cards use free recall, because recognizing an answer is easier than recalling it and gives false confidence.
- **Distractors should be plausible.** Every pattern has a list of patterns it's easily confused with (e.g. Sliding window ↔ Two pointers ↔ Prefix sum). Pick 2 distractors from that list and 1 at random. Complexity distractors come from other problems in the same category.
- The **Insight card matters most.** If time is short, review those first.

---

## 3. Content

### 3.1 Data model

```ts
type Difficulty = "Easy" | "Medium" | "Hard";

interface Problem {
  id: string;            // LeetCode slug, e.g. "longest-substring-without-repeating-characters"
  lcNumber: number;      // 3
  title: string;
  url: string;           // https://leetcode.com/problems/<slug>/
  difficulty: Difficulty;
  category: Category;    // NeetCode roadmap category (Arrays & Hashing, Two Pointers, …)
  pattern: Pattern;      // finer-grained, from a fixed list (used by the Pattern card)
  summary: string;       // 1–2 sentences, own words, no copied statement
  insight: string;       // the "aha", 1–2 sentences
  skeleton: string;      // Python, ~3–8 lines, setup + loop shape, not the full solution
  trap: string;          // edge case / off-by-one / common wrong approach
  time: string;          // "O(n)"
  space: string;         // "O(min(n, k))"
  custom?: boolean;      // true if you added it (not from the seed)
}

type CardType = "pattern" | "insight" | "skeleton" | "trap" | "complexity";

interface CardState {
  id: string;            // `${problemId}:${cardType}`
  problemId: string;
  type: CardType;
  fsrs: FSRSCard;        // from ts-fsrs (due, stability, difficulty, reps, lapses, state…)
}
```

### 3.2 Pattern list (fixed, for multiple choice)

Hash map / set · Counting / bucket sort · Prefix / suffix · Two pointers · Sliding window · Stack · Monotonic stack / deque · Binary search · Binary search on answer · Fast & slow pointers · Linked list manipulation · Tree DFS · Tree BFS · BST property · Heap / top-k · Two heaps · Backtracking · Trie · Grid DFS/BFS · Graph BFS (shortest path) · Topological sort · Union find · Dijkstra · Minimum spanning tree · 1D DP · 2D DP · Kadane · Greedy · Intervals (sort + sweep) · Matrix simulation · Math · Bit manipulation · Design

Each pattern has a `near: Pattern[]` list for choosing distractors.

### 3.3 NeetCode 150 seed deck

All 150 problems in 18 categories, stored as TypeScript data files, one per category (`src/data/problems/arrays-hashing.ts`, …).

Writing process:
1. Claude drafts all fields for each category in batches.
2. **You review each batch** for accuracy and wording. Cards in your own words stick better, and a wrong insight is worse than none.
3. In the app, every field can be edited. Edits are stored as overrides on top of the seed, so seed updates don't wipe your edits.

Content guidelines:
- Summary: describe the problem, not the solution, and keep it short.
- Insight: one idea. If it needs two, the second probably belongs in Trap.
- Skeleton: idiomatic Python (`collections`, `heapq`, `bisect`), with only the setup and loop shape. The full solution comes up when you actually code it.
- Premium-only problems (Encode/Decode Strings, Walls and Gates, Graph Valid Tree, Connected Components, Alien Dictionary, Meeting Rooms I/II) keep the LeetCode URL plus a note that NeetCode hosts a free version.

### 3.4 Adding problems later
- MVP: an "Add problem" form that is the same editor used for edits, with a "paste JSON" option.
- Later: a laptop script that takes your accepted solution, has an LLM draft the note as JSON, and lets you paste it in after editing.

---

## 4. Review sessions and scheduling

- **Algorithm:** FSRS via [`ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs), the same family as modern Anki, with fuzz turned on so cards don't cluster.
- **Deck membership:** problems start **inactive**. You add them from the Library, one at a time or a whole category at once (e.g. the ones you've already solved). Only active problems produce cards.
- **Session:**
  - Queue = due review cards (most overdue first), then new cards, up to **session size** (default 10).
  - **New cards/day** limit (default 10).
  - **Siblings are held back:** at most one card per problem per day, as in Anki, so the Pattern card doesn't give away the Insight card.
  - New cards from one problem are introduced in the order Pattern → Insight → Skeleton → Trap → Complexity, so a new problem is fully introduced over several days.
  - **Learning steps:** if a grade (e.g. Again) makes a card due within ~10 minutes, it goes back to the end of the current session.
  - Grade buttons show the next interval (e.g. "Good · 3d").
- **End screen:** cards reviewed, accuracy, number due tomorrow, and a "Do 10 more" button.

---

## 5. Screens

1. **Home**: due count, new available, streak, **Start review** button.
2. **Review**: the card, reveal / multiple choice, grade buttons. Works with one thumb, with large tap targets at the bottom.
3. **Library**: problems grouped by category, with search and difficulty filter. Each row has an "in deck" toggle; each category has "Add all". Tapping a problem opens its full note.
4. **Problem detail**: all fields on one page, as a **pre-coding cheat sheet**, plus a link to LeetCode, an **Edit** button, and per-card stats.
5. **Settings**: session size, new cards/day, **Export / Import backup (JSON)**, reset progress.

---

## 6. Tech stack and architecture

| Concern | Choice | Why |
|---|---|---|
| App type | **PWA** (installable web app) | Fastest way onto the iPhone. No App Store, no Mac signing, works offline |
| Framework | React 19 + TypeScript + Vite | Familiar, fast dev server, good PWA plugin |
| PWA | `vite-plugin-pwa` | Manifest and service worker for offline use |
| Scheduling | `ts-fsrs` | Proven algorithm; we don't write our own |
| Storage | `localStorage` (one JSON blob, versioned) | Small data: 750 cards plus a review log fits easily. Can move to IndexedDB if it grows |
| Styling | Plain CSS, mobile-first, dark mode, iOS safe-area insets | No UI framework needed |
| Code display | `<pre>` monospace at first; maybe light syntax highlighting later | Keeps the bundle small |
| Tests | Vitest for queue building, distractors, and storage migrations | These parts are easy to get subtly wrong |

### File layout (planned)

```
leetcode-anki/
├─ PLAN.md
├─ index.html
├─ vite.config.ts            # react + PWA plugin
├─ public/                   # icons, apple-touch-icon
└─ src/
   ├─ main.tsx
   ├─ App.tsx                # tab navigation: Home / Library / Settings
   ├─ styles.css
   ├─ data/
   │  ├─ types.ts
   │  ├─ patterns.ts         # pattern list + "near" lists
   │  └─ problems/           # one file per NeetCode category + index.ts
   ├─ lib/
   │  ├─ storage.ts          # load/save/migrate the state blob, export/import
   │  ├─ scheduler.ts        # ts-fsrs wrapper (grade, preview intervals)
   │  ├─ queue.ts            # build session queue, hold back siblings, new limits
   │  └─ choices.ts          # multiple-choice distractor generation
   └─ screens/
      ├─ Home.tsx
      ├─ Review.tsx
      ├─ Library.tsx
      ├─ ProblemDetail.tsx
      ├─ ProblemEditor.tsx
      └─ Settings.tsx
```

### Stored state (`localStorage["algodeck:v1"]`)

```ts
{
  version: 1,
  active: string[],                       // problem ids in the deck
  cards: Record<cardId, FSRSCard>,        // dates stored as ISO strings
  overrides: Record<problemId, Partial<Problem>>,
  customProblems: Problem[],
  log: { cardId, rating, reviewedAt }[],  // for stats/streak
  settings: { sessionSize, newPerDay },
  daily: { date, newIntroduced }          // resets every day
}
```

---

## 7. Getting it onto the iPhone

1. Host the built static site somewhere with HTTPS. **GitHub Pages** (free, deployed with `gh`) or **Vercel / Netlify**.
2. On the iPhone, open the URL in Safari → Share → **Add to Home Screen**. It then opens full-screen like a native app and works offline.
3. **Data safety:** data lives on the phone. Home-screen web apps aren't subject to Safari's 7-day storage cleanup, and we'll also call `navigator.storage.persist()`. Still, use **Export backup** now and then. Sync can come later.
4. During development: run `vite --host` and open it on the phone over Wi-Fi. Offline mode needs HTTPS, so test that after deploying.

---

## 8. Milestones

| Phase | Deliverable | Done when |
|---|---|---|
| **M0: Scaffold** ✅ | Vite + React + TS + PWA plugin, app shell with tabs | `npm run dev` shows the shell on the iPhone over Wi-Fi |
| **M1: Review loop** ✅ | Data model, 14 seed problems (Arrays & Hashing + Two Pointers), basic Library toggles, FSRS, queue, Review screen with all 5 card types | You can do a real 10-card session; progress survives reload |
| **M2: Library and editing** ✅ | Library, problem detail, editor (overrides), add custom problem, Settings + export/import | You can choose your deck and fix any card |
| **M3: Full NeetCode 150** (drafted, review pending) | Remaining 140 problems, written in category batches **that you review** | All 18 categories present and reviewed |
| **M4: Ship to phone** | Icons, manifest, offline service worker, deployed to GitHub Pages | Installed on the home screen, works in airplane mode |
| **M5: Later / optional** | Stats (retention, heatmap), LLM card-draft script, cloud sync (e.g. Supabase), reminders | Pick based on actual use |

---

## 9. Decisions

Decided:
- iPhone, Python, NeetCode 150 seed, PWA, 5 card types, FSRS.

Open (defaults in **bold**, can change anytime):
- Hosting: **GitHub Pages** vs Vercel.
- Problems start: **inactive (you add what you've solved)** vs all active.
- Default session size **10**, new cards/day **10**.
- Daily reminder: iOS web push needs a push server, so it's left out of the MVP. For now, an iOS Shortcuts automation can open the app at a set time.

## 10. Out of scope for the MVP
- Accounts, cloud sync, multi-device
- Running or grading code inside the app
- Problems beyond NeetCode 150 (except ones you add yourself)
- Native app (Expo / Swift). We'll revisit only if the PWA falls short
