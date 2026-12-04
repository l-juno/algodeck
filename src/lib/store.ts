import { useMemo, useSyncExternalStore } from "react";
import { SEED_PROBLEMS } from "../data/problems";
import type { AppState, Problem } from "../data/types";
import { resolveProblems } from "./deck";
import { loadState, saveState } from "./storage";

let state: AppState = loadState();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState(): AppState {
  return state;
}

/** Apply a change, persist it immediately, and re-render subscribers. */
export function update(change: (s: AppState) => AppState): void {
  state = change(state);
  saveState(state);
  for (const l of listeners) l();
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState);
}

export function useProblems(): Problem[] {
  const s = useAppState();
  return useMemo(() => resolveProblems(s, SEED_PROBLEMS), [s.overrides, s.customProblems]);
}
