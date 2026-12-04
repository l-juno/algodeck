import { CATEGORIES, type Category, type Problem } from "../data/types";
import { setActive } from "../lib/deck";
import { update, useAppState, useProblems } from "../lib/store";

const TOTAL_NEETCODE = 150;

export default function Library() {
  const state = useAppState();
  const problems = useProblems();
  const active = new Set(state.active);

  const groups = CATEGORIES.map((category) => ({
    category,
    items: problems.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);

  const seedCount = problems.filter((p) => !p.custom).length;

  return (
    <section>
      <h1>Library</h1>
      <p className="muted small">
        Add problems you've already solved. {state.active.length} in your deck · {seedCount} of {TOTAL_NEETCODE}{" "}
        NeetCode problems available so far.
      </p>
      {groups.map((g) => (
        <CategoryGroup key={g.category} category={g.category} items={g.items} active={active} />
      ))}
    </section>
  );
}

function CategoryGroup({ category, items, active }: { category: Category; items: Problem[]; active: Set<string> }) {
  const inDeck = items.filter((p) => active.has(p.id)).length;
  const allIn = inDeck === items.length;
  const ids = items.map((p) => p.id);

  return (
    <div className="group">
      <div className="group-header">
        <h2>
          {category} <span className="muted">{inDeck}/{items.length}</span>
        </h2>
        <button className="link" onClick={() => update((s) => setActive(s, ids, !allIn))}>
          {allIn ? "Remove all" : "Add all"}
        </button>
      </div>
      <ul className="list">
        {items.map((p) => (
          <li key={p.id}>
            <label className="row">
              <span className="row-main">
                <span className="row-title">{p.title}</span>
                <span className={`difficulty ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
              </span>
              <input
                type="checkbox"
                className="switch"
                checked={active.has(p.id)}
                onChange={(e) => update((s) => setActive(s, [p.id], e.target.checked))}
              />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
