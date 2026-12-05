import { useState } from "react";
import { CATEGORIES, type Category, type Difficulty, type Problem } from "../data/types";
import { setActive } from "../lib/deck";
import { update, useAppState, useProblems } from "../lib/store";

const TOTAL_NEETCODE = 150;
const FILTERS = ["All", "Easy", "Medium", "Hard", "In deck"] as const;
type Filter = (typeof FILTERS)[number];

function matches(p: Problem, query: string, filter: Filter, active: Set<string>): boolean {
  if (filter === "In deck" && !active.has(p.id)) return false;
  if (filter !== "All" && filter !== "In deck" && p.difficulty !== (filter as Difficulty)) return false;
  if (!query) return true;
  const q = query.toLowerCase();
  return p.title.toLowerCase().includes(q) || String(p.lcNumber) === q || p.pattern.toLowerCase().includes(q);
}

export default function Library({ onOpen, onAdd }: { onOpen: (id: string) => void; onAdd: () => void }) {
  const state = useAppState();
  const problems = useProblems();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const active = new Set(state.active);
  const q = query.trim();

  const groups = CATEGORIES.map((category) => ({
    category,
    items: problems.filter((p) => p.category === category && matches(p, q, filter, active)),
  })).filter((g) => g.items.length > 0);

  const seedCount = problems.filter((p) => !p.custom).length;
  const filtered = q !== "" || filter !== "All";

  return (
    <section>
      <div className="title-row">
        <h1>Library</h1>
        <button className="link" onClick={onAdd}>
          + Add problem
        </button>
      </div>
      <p className="muted small">
        Add problems you've already solved. {state.active.length} in your deck · {seedCount} of {TOTAL_NEETCODE}{" "}
        NeetCode problems available so far.
      </p>

      <input
        type="search"
        className="search"
        placeholder="Search title, number or pattern"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      <div className="segmented" role="radiogroup" aria-label="Filter">
        {FILTERS.map((f) => (
          <button key={f} role="radio" aria-checked={f === filter} className={f === filter ? "on" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {groups.length === 0 && <p className="muted center empty">No problems match.</p>}
      {groups.map((g) => (
        <CategoryGroup
          key={g.category}
          category={g.category}
          items={g.items}
          active={active}
          filtered={filtered}
          onOpen={onOpen}
        />
      ))}
    </section>
  );
}

function CategoryGroup({
  category,
  items,
  active,
  filtered,
  onOpen,
}: {
  category: Category;
  items: Problem[];
  active: Set<string>;
  filtered: boolean;
  onOpen: (id: string) => void;
}) {
  const inDeck = items.filter((p) => active.has(p.id)).length;
  const allIn = inDeck === items.length;
  const ids = items.map((p) => p.id);
  // With a filter on, "Add all" only touches what's visible (e.g. all the Easy ones).
  const scope = filtered ? " shown" : "";

  return (
    <div className="group">
      <div className="group-header">
        <h2>
          {category} <span className="muted">{inDeck}/{items.length}</span>
        </h2>
        <button className="link" onClick={() => update((s) => setActive(s, ids, !allIn))}>
          {allIn ? `Remove all${scope}` : `Add all${scope}`}
        </button>
      </div>
      <ul className="list">
        {items.map((p) => (
          <li key={p.id} className="row">
            <button className="row-main row-button" onClick={() => onOpen(p.id)}>
              <span className="row-title">{p.title}</span>
              <span className={`difficulty ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
            </button>
            <input
              type="checkbox"
              className="switch"
              aria-label={`${p.title} in deck`}
              checked={active.has(p.id)}
              onChange={(e) => update((s) => setActive(s, [p.id], e.target.checked))}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
