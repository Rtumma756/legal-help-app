// Ontario court deadline counting — Rule 3.01, Rules of Civil Procedure.
// The period excludes the day of service (or the triggering event) and includes
// the last day; if the last day is a holiday, the period runs to the next day
// that is not a holiday. "Holiday" here means Saturday, Sunday, or a named
// Ontario court holiday. This calculator is a guide only — always confirm a
// deadline with the court or a lawyer before relying on it.

export function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseISO(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
  return d;
}

export function formatDate(iso: string): string {
  const d = parseISO(iso);
  if (!d) return iso;
  return d.toLocaleDateString("en-CA", { weekday: "short", year: "numeric", month: "long", day: "numeric" });
}

export function todayISO(): string {
  return toISO(new Date());
}

export function daysBetween(aISO: string, bISO: string): number {
  const a = parseISO(aISO);
  const b = parseISO(bISO);
  if (!a || !b) return NaN;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

/** Easter Sunday (Anonymous Gregorian / computus algorithm). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function nthWeekdayOfMonth(year: number, month: number, weekday: number, n: number): Date {
  // weekday: 0 = Sunday … 6 = Saturday; n: 1-based occurrence
  const first = new Date(year, month, 1);
  const offset = (weekday - first.getDay() + 7) % 7;
  return new Date(year, month, 1 + offset + (n - 1) * 7);
}

function mondayBefore(year: number, month: number, day: number): Date {
  const d = new Date(year, month, day);
  let back = (d.getDay() + 6) % 7; // days back to Monday
  if (back === 0) back = 7; // the day itself is a Monday: the preceding Monday is a week earlier
  d.setDate(d.getDate() - back);
  return d;
}

/** Named Ontario court holidays for a year, as ISO dates. Fixed holidays that
 * fall on a weekend are also observed on the adjacent weekday (the court office
 * is closed that day), so both the date and the observed day are included. */
export function ontarioHolidays(year: number): Set<string> {
  const out = new Set<string>();
  const add = (d: Date) => out.add(toISO(d));
  const fixed = (month: number, day: number, label: string) => {
    const d = new Date(year, month, day);
    add(d);
    if (d.getDay() === 6) {
      const obs = new Date(d);
      obs.setDate(obs.getDate() - 1);
      add(obs);
    } else if (d.getDay() === 0) {
      const obs = new Date(d);
      obs.setDate(obs.getDate() + 1);
      add(obs);
    }
    return label;
  };
  fixed(0, 1, "New Year's Day");
  add(nthWeekdayOfMonth(year, 1, 1, 3)); // Family Day — third Monday in February
  const easter = easterSunday(year);
  const goodFriday = new Date(easter);
  goodFriday.setDate(goodFriday.getDate() - 2);
  add(goodFriday);
  const easterMonday = new Date(easter);
  easterMonday.setDate(easterMonday.getDate() + 1);
  add(easterMonday); // Rule 1.03 holiday (not Sep 30, which still counts)
  add(mondayBefore(year, 4, 25)); // Victoria Day — Monday preceding May 25
  fixed(6, 1, "Canada Day");
  add(nthWeekdayOfMonth(year, 7, 1, 1)); // Civic Holiday — first Monday in August
  add(nthWeekdayOfMonth(year, 8, 1, 1)); // Labour Day — first Monday in September
  add(nthWeekdayOfMonth(year, 9, 1, 2)); // Thanksgiving — second Monday in October
  fixed(10, 11, "Remembrance Day");
  fixed(11, 25, "Christmas Day");
  fixed(11, 26, "Boxing Day");
  return out;
}

export function isHoliday(d: Date): boolean {
  const dow = d.getDay();
  if (dow === 0 || dow === 6) return true;
  // Adjacent years too: e.g. New Year's Day 2028 (Sat) is observed
  // Fri 2027-12-31, which only the 2028 holiday set contains.
  const iso = toISO(d);
  const y = d.getFullYear();
  return ontarioHolidays(y - 1).has(iso) || ontarioHolidays(y).has(iso) || ontarioHolidays(y + 1).has(iso);
}

export function holidayName(iso: string): string | null {
  const d = parseISO(iso);
  if (!d) return null;
  const names: Record<string, string> = {
    "01-01": "New Year's Day",
    "07-01": "Canada Day",
    "11-11": "Remembrance Day",
    "12-25": "Christmas Day",
    "12-26": "Boxing Day",
  };
  const key = iso.slice(5);
  if (names[key]) return names[key];
  // Observed weekday for a fixed holiday falling on a weekend.
  for (const yy of [d.getFullYear() - 1, d.getFullYear(), d.getFullYear() + 1]) {
    for (const [md, name] of Object.entries(names)) {
      const [mm, dd] = md.split("-").map(Number);
      const hd = new Date(yy, mm - 1, dd);
      const obs = new Date(hd);
      if (hd.getDay() === 6) obs.setDate(obs.getDate() - 1);
      else if (hd.getDay() === 0) obs.setDate(obs.getDate() + 1);
      else continue;
      if (toISO(obs) === iso) return `${name} (observed)`;
    }
  }
  const y = d.getFullYear();
  const checks: Array<[Date, string]> = [
    [nthWeekdayOfMonth(y, 1, 1, 3), "Family Day"],
    [(() => { const e = easterSunday(y); e.setDate(e.getDate() - 2); return e; })(), "Good Friday"],
    [(() => { const e = easterSunday(y); e.setDate(e.getDate() + 1); return e; })(), "Easter Monday"],
    [mondayBefore(y, 4, 25), "Victoria Day"],
    [nthWeekdayOfMonth(y, 7, 1, 1), "Civic Holiday"],
    [nthWeekdayOfMonth(y, 8, 1, 1), "Labour Day"],
    [nthWeekdayOfMonth(y, 9, 1, 2), "Thanksgiving Day"],
  ];
  for (const [hd, name] of checks) if (toISO(hd) === iso) return name;
  if (d.getDay() === 0) return "Sunday";
  if (d.getDay() === 6) return "Saturday";
  return null;
}

/**
 * Rule 3.01 counting: start the day after `startISO`, count `days` calendar
 * days; if the last day is a holiday, roll forward to the next non-holiday day.
 */
export function computeDeadline(startISO: string, days: number): string {
  const start = parseISO(startISO);
  if (!start || !Number.isFinite(days)) return "";
  const end = new Date(start);
  end.setDate(end.getDate() + days);
  while (isHoliday(end)) end.setDate(end.getDate() + 1);
  return toISO(end);
}

export interface DeadlineOption {
  key: string;
  label: string;
  days: number;
  detail: string;
}

export const DEFENCE_TRACKS: DeadlineOption[] = [
  {
    key: "on-20",
    label: "Served in Ontario — 20 days",
    days: 20,
    detail: "Statement of Defence (Form 18A), Rule 18.01. Superior Court.",
  },
  {
    key: "ca-us-40",
    label: "Served elsewhere in Canada or in the US — 40 days",
    days: 40,
    detail: "Statement of Defence (Form 18A), Rule 18.01.",
  },
  {
    key: "elsewhere-60",
    label: "Served anywhere else — 60 days",
    days: 60,
    detail: "Statement of Defence (Form 18A), Rule 18.01.",
  },
  {
    key: "sc-20",
    label: "Small Claims Court — 20 days",
    days: 20,
    detail: "Defence (Form 9A), filed and served on every plaintiff. Fee $77.",
  },
];
