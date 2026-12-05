import type { ReactNode } from "react";
import { State } from "ts-fsrs";
import Overlay from "../components/Overlay";
import { CARD_TYPES, type CardState, type CardType } from "../data/types";
import { cardId, setActive } from "../lib/deck";
import { resetProblemProgress } from "../lib/problems";
import { formatInterval } from "../lib/scheduler";
import { update, useAppState, useProblems } from "../lib/store";

const CARD_LABELS: Record<CardType, string> = {
  pattern: "Pattern",
  insight: "Insight",
  skeleton: "Skeleton",
  trap: "Trap",
  complexity: "Complexity",
};

function cardStatus(card: CardState | undefined, now: Date): string {
  if (!card) return "Not started";
  const { fsrs } = card;
  const wait = fsrs.due.getTime() - now.getTime();
  const due = wait <= 0 ? "due now" : `due in ${formatInterval(wait)}`;
  const learning = fsrs.state === State.Learning || fsrs.state === State.Relearning;
  const lapses = fsrs.lapses ? ` · ${fsrs.lapses} lapse${fsrs.lapses === 1 ? "" : "s"}` : "";
  return `${learning ? "Learning, " : ""}${due} · ${fsrs.reps} review${fsrs.reps === 1 ? "" : "s"}${lapses}`;
}

/** A problem's full note on one page: a cheat sheet to read before coding it. */
export default function ProblemDetail({ id, onBack, onEdit }: { id: string; onBack: () => void; onEdit: () => void }) {
  const state = useAppState();
  const problem = useProblems().find((p) => p.id === id);
  if (!problem) {
    return (
      <Overlay backLabel="Library" onBack={onBack}>
        <p className="muted">This problem no longer exists.</p>
      </Overlay>
    );
  }

  const now = new Date();
  const inDeck = state.active.includes(id);
  const cards = CARD_TYPES.map((t) => [t, state.cards[cardId(id, t)]] as const);
  const started = cards.some(([, c]) => c);

  function resetProgress() {
    if (confirm(`Reset progress for “${problem!.title}”? Its cards will start again as new.`)) {
      update((s) => resetProblemProgress(s, id));
    }
  }

  return (
    <Overlay
      backLabel="Library"
      onBack={onBack}
      action={
        <button className="link" onClick={onEdit}>
          Edit
        </button>
      }
    >
      <h1 className="detail-title">{problem.title}</h1>
      <p className="detail-meta">
        {problem.lcNumber > 0 && <span className="muted">#{problem.lcNumber} · </span>}
        <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
        <span className="muted"> · {problem.category}</span>
        {problem.custom && <span className="tag">Yours</span>}
        {state.overrides[id] && <span className="tag">Edited</span>}
      </p>

      <ul className="list">
        <li>
          <label className="row">
            <span className="row-main">In your deck</span>
            <input
              type="checkbox"
              className="switch"
              checked={inDeck}
              onChange={(e) => update((s) => setActive(s, [id], e.target.checked))}
            />
          </label>
        </li>
        <li>
          <a className="row" href={problem.url} target="_blank" rel="noreferrer">
            <span className="row-main accent">Open on LeetCode</span>
            <span className="muted">↗</span>
          </a>
        </li>
      </ul>

      <div className="note">
        <NoteField label="Problem">{problem.summary}</NoteField>
        <NoteField label="Pattern">{problem.pattern}</NoteField>
        <NoteField label="Key insight">{problem.insight}</NoteField>
        <NoteField label="Skeleton">
          <pre className="code">
            <code>{problem.skeleton}</code>
          </pre>
        </NoteField>
        <NoteField label="Trap">{problem.trap}</NoteField>
        <NoteField label="Complexity">
          {problem.time} time · {problem.space} space
        </NoteField>
      </div>

      <div className="group">
        <div className="group-header">
          <h2>Cards</h2>
          {started && (
            <button className="link danger" onClick={resetProgress}>
              Reset progress
            </button>
          )}
        </div>
        <ul className="list">
          {cards.map(([type, card]) => (
            <li key={type} className="row">
              <span className="row-main">{CARD_LABELS[type]}</span>
              <span className="muted small right">{cardStatus(card, now)}</span>
            </li>
          ))}
        </ul>
        {!inDeck && <p className="muted small">Cards are only scheduled while the problem is in your deck.</p>}
      </div>
    </Overlay>
  );
}

function NoteField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="note-field">
      <h3>{label}</h3>
      <div>{children}</div>
    </div>
  );
}
