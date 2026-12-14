// date helpers in local time, using yyyy-mm-dd strings

// format a Date as yyyy-mm-dd
export const toISO = (d: Date) => {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};
// today as yyyy-mm-dd
export const todayISO = () => toISO(new Date());
// yyyy-mm-dd string to a local Date
export const parseISO = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};
// shift a date string by n days
export const addDays = (s: string, n: number) => {
  const d = parseISO(s);
  d.setDate(d.getDate() + n);
  return toISO(d);
};
// whole days from a to b
export const daysBetween = (a: string, b: string) =>
  Math.round((parseISO(b).getTime() - parseISO(a).getTime()) / 86400000);
export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// display order, Monday first
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
// e.g. 5 Mar 2026
export const fmtDate = (s: string) =>
  s
    ? parseISO(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";
// e.g. 5 Mar
export const fmtShort = (s: string) =>
  s ? parseISO(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "";
// format a number as rupees
export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);
// yyyy-mm part of a date string
export const monthKey = (s: string) => s.slice(0, 7);
