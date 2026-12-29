// Deadline counting (Rule 3.01 / holiday definition Rule 1.03) — first
// unit coverage for lib/deadlines.ts (2026-12-28). Pure functions only.
// Run: npm run test:deadlines
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseISO, toISO, daysBetween, ontarioHolidays, isHoliday,
  holidayName, computeDeadline, DEFENCE_TRACKS,
} from "../lib/deadlines.ts";

test("parseISO accepts real dates, rejects overflow/garbage", () => {
  assert.equal(toISO(parseISO("2026-02-28")), "2026-02-28");
  assert.equal(parseISO("2026-02-30"), null);
  assert.equal(parseISO("2026-13-01"), null);
  assert.equal(parseISO("28-12-2026"), null);
  assert.equal(parseISO(""), null);
});

test("daysBetween counts calendar days incl. DST/leap spans", () => {
  assert.equal(daysBetween("2026-03-07", "2026-03-09"), 2); // spring-forward weekend
  assert.equal(daysBetween("2028-02-28", "2028-03-01"), 2); // leap day
  assert.equal(daysBetween("2026-12-28", "2026-12-28"), 0);
  assert.ok(Number.isNaN(daysBetween("nope", "2026-12-28")));
});

test("Easter Monday is a Rule 1.03 holiday (2026-04-06, 2027-03-29)", () => {
  assert.equal(isHoliday(parseISO("2026-04-06")), true);
  assert.equal(holidayName("2026-04-06"), "Easter Monday");
  assert.equal(isHoliday(parseISO("2027-03-29")), true);
  assert.ok(ontarioHolidays(2026).has("2026-04-06"));
  // Good Friday stays: 2026-04-03, 2027-03-26
  assert.equal(holidayName("2026-04-03"), "Good Friday");
  assert.equal(holidayName("2027-03-26"), "Good Friday");
});

test("deadline landing on Easter Monday rolls to Tuesday", () => {
  // Served Tue 2026-03-17 + 20 days = Mon 2026-04-06 (Easter Monday)
  assert.equal(computeDeadline("2026-03-17", 20), "2026-04-07");
});

test("Sep 30 is NOT a Rules holiday (counts; offices closed is separate)", () => {
  assert.equal(isHoliday(parseISO("2026-09-30")), false);
});

test("observed fixed holidays: weekend date + adjacent weekday both holidays, both named", () => {
  // Christmas 2027 falls Saturday -> observed Fri 2027-12-24
  assert.equal(isHoliday(parseISO("2027-12-24")), true);
  assert.match(holidayName("2027-12-24") ?? "", /Christmas/);
  // New Year's Day 2028 falls Saturday -> observed Fri 2027-12-31 (prior year!)
  assert.equal(isHoliday(parseISO("2027-12-31")), true);
  assert.match(holidayName("2027-12-31") ?? "", /New Year/);
  // Canada Day 2028 falls Saturday -> observed Fri 2028-06-30
  assert.equal(isHoliday(parseISO("2028-06-30")), true);
  assert.match(holidayName("2028-06-30") ?? "", /Canada Day/);
});

test("computeDeadline: excludes start day, rolls off weekends/holidays, invalid input", () => {
  assert.equal(computeDeadline("2026-12-28", 1), "2026-12-29"); // Mon -> Tue
  assert.equal(computeDeadline("2026-12-24", 1), "2026-12-28"); // Fri Xmas -> Mon (weekend skipped)
  assert.equal(computeDeadline("2026-12-28", 20), "2027-01-18"); // lands Sun 17th -> Mon 18th
  assert.equal(computeDeadline("garbage", 20), "");
  assert.equal(computeDeadline("2026-12-28", NaN), "");
});

test("named movable holidays 2026", () => {
  assert.equal(holidayName("2026-02-16"), "Family Day");
  assert.equal(holidayName("2026-05-18"), "Victoria Day");
  assert.equal(holidayName("2026-08-03"), "Civic Holiday");
  assert.equal(holidayName("2026-09-07"), "Labour Day");
  assert.equal(holidayName("2026-10-12"), "Thanksgiving Day");
  assert.equal(holidayName("2026-12-28"), null); // ordinary Monday
});

test("defence tracks stay 20/40/60 + small claims 20", () => {
  assert.deepEqual(DEFENCE_TRACKS.map((t) => t.days), [20, 40, 60, 20]);
});
