import { useEffect, useState } from "react";
import { buildSession, deckCounts, streak, type QueueItem } from "../lib/deck";
import { formatInterval } from "../lib/scheduler";
import { useAppState, useProblems } from "../lib/store";

/** Current time, refreshed every minute and whenever the app comes back to the foreground. */
function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 60_000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  return now;
}

export default function Home({ onStart }: { onStart: (queue: QueueItem[]) => void }) {
  const state = useAppState();
  const problems = useProblems();
  const now = useNow();

  const counts = deckCounts(state, problems, now);
  const available = counts.due + counts.new;
  const sessionLength = Math.min(available, state.settings.sessionSize);

  const activeIds = new Set(state.active);
  const nextDue = Object.values(state.cards)
    .filter((c) => activeIds.has(c.problemId) && c.fsrs.due > now)
    .reduce<Date | null>((min, c) => (min === null || c.fsrs.due < min ? c.fsrs.due : min), null);

  let hint: string;
  if (state.active.length === 0) hint = "Add problems you've solved from the Library to start building your deck.";
  else if (available > 0) hint = `${sessionLength} card${sessionLength === 1 ? "" : "s"} · about ${Math.max(1, Math.round(sessionLength * 0.3))} min`;
  else if (nextDue) hint = `All caught up. Next card in ${formatInterval(nextDue.getTime() - now.getTime())}.`;
  else hint = "All caught up for today.";

  return (
    <section>
      <h1>AlgoDeck</h1>
      <div className="stats">
        <div className="stat">
          <span className="stat-value">{counts.due}</span>
          <span className="stat-label">Due</span>
        </div>
        <div className="stat">
          <span className="stat-value">{counts.new}</span>
          <span className="stat-label">New</span>
        </div>
        <div className="stat">
          <span className="stat-value">{streak(state, now)}</span>
          <span className="stat-label">Day streak</span>
        </div>
      </div>
      <button className="primary" disabled={available === 0} onClick={() => onStart(buildSession(state, problems, new Date()))}>
        Start review
      </button>
      <p className="muted small center">{hint}</p>
    </section>
  );
}
