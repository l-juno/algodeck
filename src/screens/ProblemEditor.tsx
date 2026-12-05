import { useState, type ReactNode } from "react";
import Overlay from "../components/Overlay";
import { SEED_PROBLEMS } from "../data/problems";
import { CATEGORIES, PATTERNS, type Difficulty } from "../data/types";
import {
  addCustomProblem,
  deleteCustomProblem,
  draftFromJson,
  draftOf,
  emptyDraft,
  revertProblem,
  saveProblemEdit,
  validateDraft,
  type ProblemDraft,
} from "../lib/problems";
import { getState, update, useAppState, useProblems } from "../lib/store";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

interface Props {
  /** Problem to edit; omit to add a new one. */
  id?: string;
  backLabel: string;
  onCancel: () => void;
  /** Called with the problem's id after a successful save. */
  onSaved: (id: string) => void;
  /** Offer "Delete" for custom problems only when the caller can cope with the problem disappearing. */
  onDeleted?: () => void;
}

export default function ProblemEditor({ id, backLabel, onCancel, onSaved, onDeleted }: Props) {
  const state = useAppState();
  const problems = useProblems();
  const existing = id ? problems.find((p) => p.id === id) : undefined;
  const [initial] = useState<ProblemDraft>(() => (existing ? draftOf(existing) : emptyDraft()));
  const [draft, setDraft] = useState(initial);
  const [showErrors, setShowErrors] = useState(false);
  const [json, setJson] = useState("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  const errors = validateDraft(draft);
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  const isSeed = id !== undefined && SEED_PROBLEMS.some((p) => p.id === id);
  const edited = id !== undefined && state.overrides[id] !== undefined;

  const set = <K extends keyof ProblemDraft>(field: K, value: ProblemDraft[K]) => setDraft((d) => ({ ...d, [field]: value }));

  function save() {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      return;
    }
    if (id) {
      update((s) => saveProblemEdit(s, SEED_PROBLEMS, id, draft));
      onSaved(id);
    } else {
      const added = addCustomProblem(getState(), problems, draft);
      update(() => added.state);
      onSaved(added.id);
    }
  }

  function cancel() {
    if (!dirty || confirm("Discard your changes?")) onCancel();
  }

  function applyJson() {
    try {
      setDraft(draftFromJson(json, draft));
      setJson("");
      setJsonError(null);
    } catch (err) {
      setJsonError((err as Error).message);
    }
  }

  function revert() {
    if (id && confirm("Undo all your edits and go back to the original note?")) {
      update((s) => revertProblem(s, id));
      onSaved(id);
    }
  }

  function remove() {
    if (id && onDeleted && confirm(`Delete “${existing?.title}” and its review progress?`)) {
      update((s) => deleteCustomProblem(s, id));
      onDeleted();
    }
  }

  const err = (f: keyof ProblemDraft) => (showErrors ? errors[f] : undefined);

  return (
    <Overlay
      backLabel={backLabel}
      onBack={cancel}
      action={
        <button className="link strong" onClick={save}>
          {id ? "Save" : "Add"}
        </button>
      }
    >
      <h1 className="detail-title">{id ? "Edit problem" : "Add problem"}</h1>
      {id === undefined && (
        <p className="muted small">New problems go straight into your deck. Write the note in your own words.</p>
      )}

      <details className="paste">
        <summary>Paste JSON</summary>
        <p className="muted small">
          Fields you include replace the ones below; anything missing is left as is. Check the result before saving.
        </p>
        <textarea
          className="input code"
          rows={5}
          value={json}
          onChange={(e) => setJson(e.target.value)}
          placeholder='{ "title": "Jump Game", "lcNumber": 55, "category": "Greedy", … }'
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
        />
        {jsonError && <p className="field-error">{jsonError}</p>}
        <button className="secondary compact" disabled={!json.trim()} onClick={applyJson}>
          Fill in the form
        </button>
      </details>

      <div className="form">
        <Field label="Title" error={err("title")}>
          <input className="input" value={draft.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <div className="field-pair">
          <Field label="LeetCode #">
            <input
              className="input"
              inputMode="numeric"
              value={draft.lcNumber || ""}
              onChange={(e) => set("lcNumber", Number(e.target.value.replace(/\D/g, "")) || 0)}
            />
          </Field>
          <Field label="Difficulty">
            <select className="input" value={draft.difficulty} onChange={(e) => set("difficulty", e.target.value as Difficulty)}>
              {DIFFICULTIES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="URL" hint={id ? undefined : "Leave blank to use the LeetCode link for the title."} error={err("url")}>
          <input
            className="input"
            type="url"
            value={draft.url}
            onChange={(e) => set("url", e.target.value)}
            autoCapitalize="off"
            autoCorrect="off"
          />
        </Field>
        <Field label="Category">
          <select className="input" value={draft.category} onChange={(e) => set("category", e.target.value as ProblemDraft["category"])}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Pattern" hint="The answer on the Pattern card.">
          <select className="input" value={draft.pattern} onChange={(e) => set("pattern", e.target.value as ProblemDraft["pattern"])}>
            {PATTERNS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>
        <Field label="Problem" hint="Describe the problem, not the solution." error={err("summary")}>
          <textarea className="input" rows={3} value={draft.summary} onChange={(e) => set("summary", e.target.value)} />
        </Field>
        <Field label="Key insight" hint="One idea that makes it click." error={err("insight")}>
          <textarea className="input" rows={3} value={draft.insight} onChange={(e) => set("insight", e.target.value)} />
        </Field>
        <Field label="Skeleton" hint="Python setup and loop shape, not the full solution." error={err("skeleton")}>
          <textarea
            className="input code"
            rows={6}
            value={draft.skeleton}
            onChange={(e) => set("skeleton", e.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
          />
        </Field>
        <Field label="Trap" hint="The edge case or off-by-one that breaks a naive version." error={err("trap")}>
          <textarea className="input" rows={2} value={draft.trap} onChange={(e) => set("trap", e.target.value)} />
        </Field>
        <div className="field-pair">
          <Field label="Time" error={err("time")}>
            <input className="input code" value={draft.time} placeholder="O(n)" onChange={(e) => set("time", e.target.value)} autoCapitalize="off" autoCorrect="off" />
          </Field>
          <Field label="Space" error={err("space")}>
            <input className="input code" value={draft.space} placeholder="O(1)" onChange={(e) => set("space", e.target.value)} autoCapitalize="off" autoCorrect="off" />
          </Field>
        </div>
      </div>

      {showErrors && Object.keys(errors).length > 0 && <p className="field-error center">Fill in the highlighted fields.</p>}
      <button className="primary" onClick={save}>
        {id ? "Save changes" : "Add to deck"}
      </button>

      {isSeed && edited && (
        <button className="link danger block" onClick={revert}>
          Revert to original note
        </button>
      )}
      {!isSeed && id && onDeleted && (
        <button className="link danger block" onClick={remove}>
          Delete problem
        </button>
      )}
    </Overlay>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className={error ? "field invalid" : "field"}>
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}
