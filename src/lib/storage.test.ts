import { describe, expect, it } from "vitest";
import type { CardState } from "../data/types";
import { dayKey, endOfStudyDay, previousDayKey } from "./day";
import { gradeCard, formatInterval, newFsrsCard, previewIntervals, Rating } from "./scheduler";
import { backupFilename, defaultState, loadState, parseState, saveState, serializeState, STORAGE_KEY } from "./storage";

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length() { return this.data.size; }
  clear() { this.data.clear(); }
  getItem(k: string) { return this.data.get(k) ?? null; }
  key(i: number) { return [...this.data.keys()][i] ?? null; }
  removeItem(k: string) { this.data.delete(k); }
  setItem(k: string, v: string) { this.data.set(k, v); }
}

describe("storage", () => {
  it("round-trips state and revives card dates", () => {
    const now = new Date("2026-12-03T12:00:00Z");
    const fsrs = gradeCard(newFsrsCard(now), Rating.Good, now);
    const card: CardState = { id: "two-sum:insight", problemId: "two-sum", type: "insight", fsrs };
    const state = { ...defaultState(), active: ["two-sum"], cards: { [card.id]: card } };

    const back = parseState(serializeState(state));
    const revived = back.cards["two-sum:insight"]!.fsrs;
    expect(revived.due).toBeInstanceOf(Date);
    expect(revived.due.getTime()).toBe(fsrs.due.getTime());
    expect(revived.last_review).toBeInstanceOf(Date);
    expect(back.active).toEqual(["two-sum"]);
  });

  it("fills in settings added after the backup was made", () => {
    const old = JSON.stringify({ version: 1, settings: { sessionSize: 5 } });
    expect(parseState(old).settings).toEqual({ sessionSize: 5, newPerDay: 10 });
  });

  it("rejects foreign JSON", () => {
    expect(() => parseState('{"hello":1}')).toThrow();
  });

  it("rejects a backup whose fields have the wrong shape", () => {
    expect(() => parseState('{"version":1,"active":"two-sum"}')).toThrow("damaged");
    expect(() => parseState('{"version":1,"cards":[]}')).toThrow("damaged");
  });

  it("names backups by local date", () => {
    expect(backupFilename(new Date(2026, 0, 5, 23, 0))).toBe("algodeck-backup-2026-01-05.json");
  });

  it("keeps a corrupt blob aside instead of discarding it", () => {
    const s = new MemoryStorage();
    s.setItem(STORAGE_KEY, "{not json");
    const original = console.error;
    console.error = () => {};
    expect(loadState(s)).toEqual(defaultState());
    console.error = original;
    expect(s.getItem("algodeck:corrupt")).toBe("{not json");
  });

  it("save then load gives the same state", () => {
    const s = new MemoryStorage();
    const state = { ...defaultState(), active: ["3sum"] };
    saveState(state, s);
    expect(loadState(s)).toEqual(state);
  });
});

describe("day", () => {
  it("rolls over at 4 AM local time", () => {
    expect(dayKey(new Date(2026, 11, 3, 3, 59))).toBe("2026-12-02");
    expect(dayKey(new Date(2026, 11, 3, 4, 0))).toBe("2026-12-03");
    expect(endOfStudyDay(new Date(2026, 11, 3, 23, 0))).toEqual(new Date(2026, 11, 4, 4, 0));
    expect(endOfStudyDay(new Date(2026, 11, 3, 2, 0))).toEqual(new Date(2026, 11, 3, 4, 0));
  });

  it("finds the previous day across month and year boundaries", () => {
    expect(previousDayKey("2026-12-03")).toBe("2026-12-02");
    expect(previousDayKey("2026-03-01")).toBe("2026-02-28");
    expect(previousDayKey("2027-01-01")).toBe("2026-12-31");
  });
});

describe("scheduler", () => {
  it("formats intervals", () => {
    expect(formatInterval(30_000)).toBe("1m");
    expect(formatInterval(10 * 60_000)).toBe("10m");
    expect(formatInterval(5 * 3600_000)).toBe("5h");
    expect(formatInterval(3 * 86400_000)).toBe("3d");
    expect(formatInterval(90 * 86400_000)).toBe("3mo");
    expect(formatInterval(400 * 86400_000)).toBe("1.1y");
  });

  it("previews an interval for every grade, increasing with the grade", () => {
    const now = new Date("2026-12-03T12:00:00Z");
    const p = previewIntervals(newFsrsCard(now), now);
    expect(Object.keys(p)).toEqual(["1", "2", "3", "4"]);
    expect(p[Rating.Again]).toBe("1m");
  });
});
