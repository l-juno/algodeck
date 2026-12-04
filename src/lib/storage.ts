import type { AppState, CardState } from "../data/types";

export const STORAGE_KEY = "algodeck:v1";
const CORRUPT_KEY = "algodeck:corrupt";

export function defaultState(): AppState {
  return {
    version: 1,
    active: [],
    cards: {},
    overrides: {},
    customProblems: [],
    log: [],
    settings: { sessionSize: 10, newPerDay: 10 },
    daily: { date: "", newIntroduced: 0 },
  };
}

export function serializeState(state: AppState): string {
  return JSON.stringify(state); // Dates become ISO strings
}

function reviveCard(card: CardState): CardState {
  const f = card.fsrs as unknown as Record<string, unknown>;
  return {
    ...card,
    fsrs: {
      ...card.fsrs,
      due: new Date(f.due as string),
      last_review: f.last_review ? new Date(f.last_review as string) : undefined,
    },
  };
}

/** Parse a stored/exported blob. Throws if it isn't an AlgoDeck state. */
export function parseState(json: string): AppState {
  const raw = JSON.parse(json) as Partial<AppState>;
  if (!raw || typeof raw !== "object" || raw.version !== 1) {
    throw new Error("Not an AlgoDeck v1 backup");
  }
  const base = defaultState();
  const cards: AppState["cards"] = {};
  for (const [id, card] of Object.entries(raw.cards ?? {})) {
    cards[id as keyof typeof cards] = reviveCard(card as CardState);
  }
  return {
    ...base,
    ...raw,
    version: 1,
    cards,
    settings: { ...base.settings, ...raw.settings },
    daily: { ...base.daily, ...raw.daily },
  };
}

export function loadState(storage: Storage = localStorage): AppState {
  const json = storage.getItem(STORAGE_KEY);
  if (!json) return defaultState();
  try {
    return parseState(json);
  } catch (err) {
    // Never silently throw away progress: keep the unreadable blob for manual recovery.
    console.error("AlgoDeck: could not read saved state", err);
    storage.setItem(CORRUPT_KEY, json);
    return defaultState();
  }
}

export function saveState(state: AppState, storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, serializeState(state));
}

/** Ask the browser not to evict our storage under pressure (best effort). */
export function requestPersistentStorage(): void {
  void navigator.storage?.persist?.().catch(() => {});
}
