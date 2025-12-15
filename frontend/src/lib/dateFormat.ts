import type { DateRange } from "../types/todo";

const EN_US = "en-US";

function toShortMonthDay(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(EN_US, { month: "short", day: "numeric" }); 
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10); 
}

function isTodayISO(iso: string) {
  return iso === todayISO();
}
export function applyDateClick(prev: DateRange | null, selected: string): DateRange {
  if (!prev || (!prev.start && !prev.end)) {
    return { start: selected, end: null };
  }

  if (prev.start && !prev.end) {
    if (selected < prev.start) return { start: selected, end: prev.start };
    return { start: prev.start, end: selected };
  }

  return { start: selected, end: null };
}

export function formatDueRange(dueRange: DateRange | null) {
  if (!dueRange) return "";

  const { start, end } = dueRange;

  if (!start && !end) return "";

  if (start && !end) {
    return isTodayISO(start) ? "Today" : toShortMonthDay(start);
  }

  if (!start && end) {
    return isTodayISO(end) ? "Today" : toShortMonthDay(end);
  }

  if (start && end) {
    if (start === end && isTodayISO(start)) return "Today";

    const left = isTodayISO(start) ? "Today" : toShortMonthDay(start);
    const right = isTodayISO(end) ? "Today" : toShortMonthDay(end);
    return `${left} - ${right}`;
  }

  return "";
}
