import { useEffect, useMemo, useState } from "react";
import type { CardType, Problem } from "../data/types";
import { complexityChoices, patternChoices, type Choices } from "../lib/choices";
import { applyGrade, availableCards, buildSession, isDueWithinSession, type QueueItem } from "../lib/deck";
import { endOfStudyDay } from "../lib/day";
import { GRADES, newFsrsCard, previewIntervals, Rating, type Grade } from "../lib/scheduler";
import { getState, update, useProblems } from "../lib/store";
import ProblemEditor from "./ProblemEditor";

const PROMPTS: Record<CardType, string> = {
  pattern: "Which pattern solves this?",
  insight: "What's the key insight?",
  skeleton: "How do you set it up in Python?",
  trap: "What breaks a naive solution?",
  complexity: "Time and space complexity?",
};

const GRADE_LABELS: Record<Grade, string> = {
  [Rating.Again]: "Again",
  [Rating.Hard]: "Hard",
  [Rating.Good]: "Good",
  [Rating.Easy]: "Easy",
};

const isMultipleChoice = (t: CardType) => t === "pattern" || t === "complexity";

interface Props {
  initialQueue: QueueItem[];
  onExit: () => void;
}

export default function Review({ initialQueue, onExit }: Props) {
  const problems = useProblems();
  const [queue, setQueue] = useState(initialQueue);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [results, setResults] = useState<{ id: string; grade: Grade }[]>([]);
  const [editing, setEditing] = useState(false);

  const item = queue[pos];
  const problem = item && problems.find((p) => p.id === item.problemId);

  // New options each time a card is shown (pos changes even when a card repeats).
  const choices = useMemo<Choices | null>(() => {
    if (!item || !problem) return null;
    if (item.type === "pattern") return patternChoices(problem.pattern);
    if (item.type === "complexity") return complexityChoices(problem, problems);
    return null;
  }, [pos, item?.id]);

  const intervals = useMemo(() => {
    if (!item) return null;
    const now = new Date();
    return previewIntervals(getState().cards[item.id]?.fsrs ?? newFsrsCard(now), now);
  }, [pos, item?.id]);

  const answeredCorrectly = picked !== null && choices !== null && picked === choices.correct;
  const showBack = revealed || picked !== null;

  function grade(g: Grade) {
    if (!item) return;
    const now = new Date();
    const { state, card } = applyGrade(getState(), item, g, now);
    update(() => state);
    if (isDueWithinSession(card, now)) setQueue((q) => [...q, { ...item, kind: "learning" }]);
    setResults((r) => [...r, { id: item.id, grade: g }]);
    setPos((p) => p + 1);
    setRevealed(false);
    setPicked(null);
  }

  // Keyboard shortcuts (handy on a laptop): space/enter reveals, 1–4 grade.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!item || editing) return;
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select")) return;
      if (!showBack && !isMultipleChoice(item.type) && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        setRevealed(true);
        return;
      }
      if (!showBack) return;
      const n = Number(e.key) as Grade;
      if (!GRADES.includes(n)) return;
      if (picked !== null && !answeredCorrectly && n !== Rating.Again) return;
      if (picked !== null && answeredCorrectly && n === Rating.Again) return;
      grade(n);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function keepGoing() {
    setQueue(buildSession(getState(), problems, new Date()));
    setPos(0);
    setResults([]);
  }

  if (!item || !problem) {
    return <SessionSummary results={results} onExit={onExit} onMore={keepGoing} />;
  }

  if (editing) {
    // Fix a card the moment you notice it's wrong, then carry on where you were.
    return (
      <ProblemEditor
        id={problem.id}
        backLabel="Back to review"
        onCancel={() => setEditing(false)}
        onSaved={() => setEditing(false)}
      />
    );
  }

  const remaining = queue.length - pos;

  return (
    <div className="review">
      <header className="review-top">
        <button className="icon-button" onClick={onExit} aria-label="End session">
          ✕
        </button>
        <div className="progress" aria-label={`${pos} done, ${remaining} to go`}>
          <div className="progress-bar" style={{ width: `${(pos / queue.length) * 100}%` }} />
        </div>
        <span className="muted small tabular">{remaining}</span>
        {showBack && (
          <button className="link" onClick={() => setEditing(true)}>
            Edit
          </button>
        )}
      </header>

      <div className="review-body">
        <div className="card-meta">
          <span className={`badge ${item.kind}`}>{item.kind === "new" ? "New" : item.kind === "learning" ? "Learning" : "Review"}</span>
          <span className="muted small">
            {item.type === "pattern" && !showBack ? "" : `${problem.category} · `}
            <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>{problem.difficulty}</span>
          </span>
        </div>

        {item.type === "pattern" && !showBack ? (
          <h2 className="card-title muted">Problem #{problem.lcNumber}</h2>
        ) : (
          <h2 className="card-title">{problem.title}</h2>
        )}
        <p className="summary">{problem.summary}</p>
        <p className="prompt">{PROMPTS[item.type]}</p>

        {choices ? (
          <div className="choices">
            {choices.options.map((opt) => {
              let cls = "choice";
              if (picked !== null) {
                if (opt === choices.correct) cls += " correct";
                else if (opt === picked) cls += " wrong";
                else cls += " dim";
              }
              return (
                <button key={opt} className={cls} disabled={picked !== null} onClick={() => setPicked(opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
        ) : (
          showBack && <Answer type={item.type} problem={problem} />
        )}

        {showBack && choices && <Context type={item.type} problem={problem} />}
      </div>

      <footer className="review-actions">
        {!showBack && !choices && (
          <button className="primary" onClick={() => setRevealed(true)}>
            Show answer
          </button>
        )}
        {showBack && intervals && (
          <GradeButtons
            allowed={picked === null ? GRADES : answeredCorrectly ? GRADES.filter((g) => g !== Rating.Again) : [Rating.Again]}
            intervals={intervals}
            onGrade={grade}
          />
        )}
      </footer>
    </div>
  );
}

function Answer({ type, problem }: { type: CardType; problem: Problem }) {
  switch (type) {
    case "insight":
      return <div className="answer">{problem.insight}</div>;
    case "trap":
      return <div className="answer">{problem.trap}</div>;
    case "skeleton":
      return (
        <pre className="answer code">
          <code>{problem.skeleton}</code>
        </pre>
      );
    default:
      return null;
  }
}

/** After a multiple-choice answer: the answer in words plus a link. Deliberately not the insight,
 *  which would give away this problem's Insight card. */
function Context({ type, problem }: { type: CardType; problem: Problem }) {
  return (
    <div className="answer">
      {type === "pattern" ? (
        <>Category: {problem.category} · </>
      ) : (
        <>
          <strong>
            {problem.time} time, {problem.space} space
          </strong>
          {" · "}
        </>
      )}
      <a href={problem.url} target="_blank" rel="noreferrer">
        Open on LeetCode
      </a>
    </div>
  );
}

function GradeButtons({
  allowed,
  intervals,
  onGrade,
}: {
  allowed: Grade[];
  intervals: Record<Grade, string>;
  onGrade: (g: Grade) => void;
}) {
  return (
    <div className={`grades n${allowed.length}`}>
      {allowed.map((g) => (
        <button key={g} className={`grade g${g}`} onClick={() => onGrade(g)}>
          <span>{allowed.length === 1 ? "Continue" : GRADE_LABELS[g]}</span>
          <span className="grade-interval">{intervals[g]}</span>
        </button>
      ))}
    </div>
  );
}

function SessionSummary({
  results,
  onExit,
  onMore,
}: {
  results: { id: string; grade: Grade }[];
  onExit: () => void;
  onMore: () => void;
}) {
  const problems = useProblems();
  const firstTry = new Map<string, Grade>();
  for (const r of results) if (!firstTry.has(r.id)) firstTry.set(r.id, r.grade);
  const total = firstTry.size;
  const recalled = [...firstTry.values()].filter((g) => g !== Rating.Again).length;
  const now = new Date();
  const moreNow = availableCards(getState(), problems, now).length;
  const tomorrow = new Date(endOfStudyDay(now).getTime() + 8 * 3600_000); // noon-ish tomorrow
  const dueTomorrow = availableCards(getState(), problems, tomorrow).filter((i) => i.kind !== "new").length;

  return (
    <div className="review summary-screen">
      <div className="review-body center">
        <h1>{total === 0 ? "Nothing to review" : "Session done"}</h1>
        {total > 0 && (
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{total}</span>
              <span className="stat-label">Cards</span>
            </div>
            <div className="stat">
              <span className="stat-value">{Math.round((recalled / total) * 100)}%</span>
              <span className="stat-label">First try</span>
            </div>
            <div className="stat">
              <span className="stat-value">{dueTomorrow}</span>
              <span className="stat-label">Due tomorrow</span>
            </div>
          </div>
        )}
        {moreNow > 0 && <p className="muted">{moreNow} more card{moreNow === 1 ? "" : "s"} available now.</p>}
      </div>
      <footer className="review-actions stack">
        {moreNow > 0 && (
          <button className="secondary" onClick={onMore}>
            Keep going
          </button>
        )}
        <button className="primary" onClick={onExit}>
          Done
        </button>
      </footer>
    </div>
  );
}
