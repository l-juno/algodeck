/**
 * Study days roll over at 4 AM local time (like Anki), so a late-night session
 * still counts toward the day you started it.
 */
export const DAY_ROLLOVER_HOUR = 4;

function shifted(date: Date): Date {
  return new Date(date.getTime() - DAY_ROLLOVER_HOUR * 3600_000);
}

/** Local study-day key, e.g. "2026-12-03". */
export function dayKey(date: Date): string {
  const d = shifted(date);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** The moment the current study day ends (next local 4 AM). */
export function endOfStudyDay(date: Date): Date {
  const end = new Date(date);
  end.setHours(DAY_ROLLOVER_HOUR, 0, 0, 0);
  if (end.getTime() <= date.getTime()) end.setDate(end.getDate() + 1);
  return end;
}

/** Key of the study day before `key`. */
export function previousDayKey(key: string): string {
  const [y, m, d] = key.split("-").map(Number) as [number, number, number];
  const date = new Date(y, m - 1, d - 1, 12); // noon avoids DST edge cases
  return dayKey(new Date(date.getTime() + DAY_ROLLOVER_HOUR * 3600_000));
}
