import { useRef, useState } from "react";
import type { Settings as SettingsT } from "../data/types";
import { resetAllProgress } from "../lib/problems";
import { backupFilename, parseState, serializeState } from "../lib/storage";
import { getState, update, useAppState } from "../lib/store";

const LIMITS: Record<keyof SettingsT, { min: number; max: number; step: number }> = {
  sessionSize: { min: 5, max: 50, step: 5 },
  newPerDay: { min: 0, max: 50, step: 1 },
};

type Status = { kind: "ok" | "error"; text: string } | null;

/** On a phone, open the share sheet ("Save to Files", AirDrop…); elsewhere, a normal download. */
async function exportBackup(): Promise<string> {
  const name = backupFilename(new Date());
  const file = new File([serializeState(getState())], name, { type: "application/json" });
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return `Exported ${name}.`;
    } catch (err) {
      if ((err as Error).name === "AbortError") return "";
      // Fall through to a download if sharing isn't allowed.
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return `Downloaded ${name}.`;
}

export default function Settings() {
  const state = useAppState();
  const fileInput = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>(null);

  function setSetting(key: keyof SettingsT, value: number) {
    const { min, max } = LIMITS[key];
    update((s) => ({ ...s, settings: { ...s.settings, [key]: Math.min(max, Math.max(min, value)) } }));
  }

  async function onExport() {
    try {
      const text = await exportBackup();
      setStatus(text ? { kind: "ok", text } : null);
    } catch (err) {
      setStatus({ kind: "error", text: `Export failed: ${(err as Error).message}` });
    }
  }

  async function onImportFile(file: File | undefined) {
    if (!file) return;
    try {
      const imported = parseState(await file.text());
      const summary = `${imported.active.length} problems in the deck and ${imported.log.length} reviews`;
      if (!confirm(`Replace everything on this device with “${file.name}” (${summary})? This can't be undone.`)) return;
      update(() => imported);
      setStatus({ kind: "ok", text: `Restored ${file.name}.` });
    } catch (err) {
      setStatus({ kind: "error", text: `Couldn't import ${file.name}: ${(err as Error).message}.` });
    } finally {
      if (fileInput.current) fileInput.current.value = ""; // allow picking the same file again
    }
  }

  function onReset() {
    if (confirm("Reset all review progress? Your deck, edits and own problems are kept. Consider exporting a backup first.")) {
      update(resetAllProgress);
      setStatus({ kind: "ok", text: "Progress reset." });
    }
  }

  const studied = new Set(Object.values(state.cards).map((c) => c.problemId)).size;

  return (
    <section>
      <h1>Settings</h1>

      <div className="group">
        <div className="group-header">
          <h2>Review</h2>
        </div>
        <ul className="list">
          <li className="row">
            <span className="row-main">
              Cards per session
              <span className="muted small">Up to this many each time you press Start.</span>
            </span>
            <Stepper value={state.settings.sessionSize} {...LIMITS.sessionSize} onChange={(v) => setSetting("sessionSize", v)} />
          </li>
          <li className="row">
            <span className="row-main">
              New cards per day
              <span className="muted small">Each problem adds 5 cards, one per day.</span>
            </span>
            <Stepper value={state.settings.newPerDay} {...LIMITS.newPerDay} onChange={(v) => setSetting("newPerDay", v)} />
          </li>
        </ul>
      </div>

      <div className="group">
        <div className="group-header">
          <h2>Backup</h2>
        </div>
        <ul className="list">
          <li>
            <button className="row row-action" onClick={onExport}>
              Export backup
            </button>
          </li>
          <li>
            <button className="row row-action" onClick={() => fileInput.current?.click()}>
              Import backup…
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => onImportFile(e.target.files?.[0])}
            />
          </li>
        </ul>
        <p className="muted small">
          Your progress lives only on this device. Export now and then (for example to Files or iCloud Drive) so you
          can restore it if the app's data is ever cleared.
        </p>
        {status && <p className={status.kind === "error" ? "field-error" : "status-ok small"}>{status.text}</p>}
      </div>

      <div className="group">
        <ul className="list">
          <li>
            <button className="row row-action danger" onClick={onReset}>
              Reset all progress
            </button>
          </li>
        </ul>
        <p className="muted small">
          {state.active.length} problems in your deck · {studied} started · {state.log.length} reviews so far
        </p>
      </div>
    </section>
  );
}

function Stepper({
  value,
  min,
  max,
  step,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <span className="stepper">
      <button aria-label="Decrease" disabled={value <= min} onClick={() => onChange(value - step)}>
        −
      </button>
      <span className="stepper-value tabular">{value}</span>
      <button aria-label="Increase" disabled={value >= max} onClick={() => onChange(value + step)}>
        +
      </button>
    </span>
  );
}
