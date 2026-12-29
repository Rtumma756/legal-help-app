// Speakable ranges / dates (2026-12-29): port of the InvestEasy
// 8805d6d fix. Genie voice read an ASCII-hyphen range as subtraction
// ("$75-100" -> "...dollars minus one hundred", "20-30 days" ->
// "twenty minus thirty") and an ISO deadline date as minus signs.
// Pure functions; written bubble unchanged, direction-only copy
// untouched. Examples are synthetic spoken-text cases, not fee or
// deadline advice.
// Run: npm run test:speakable
import { test } from "node:test";
import assert from "node:assert/strict";
import { toSpeakableChunks, numberToWords } from "../lib/speakable.ts";

const spoken = (s) => toSpeakableChunks(s).join(" ");

test("hyphen range is spoken as a range, not minus", () => {
  const out = spoken("Budget $75-100 for copies.");
  assert.match(out, /seventy five to one hundred dollars/);
  assert.doesNotMatch(out, /minus/);
  assert.match(spoken("Allow 20-30 days."), /twenty to thirty days/);
  assert.match(spoken("Interest 2-3% a year."), /two to three percent/);
});

test("negative currency keeps its sign, no stray hyphen", () => {
  const out = spoken("Balance was -$242.88.");
  assert.match(out, /minus two hundred and forty two point eight eight dollars/);
  assert.doesNotMatch(out, /-/);
  assert.match(spoken("Down $-5 today."), /minus five dollars/);
});

test("exceptions and form numbers still read correctly", () => {
  assert.match(spoken("ONTARIO SMALL CLAIMS COURT."), /ONTARIO SMALL CLAIMS COURT/);
  assert.match(spoken("Use Form 18A."), /Form eighteen A/);
  assert.match(spoken("Rate fell -3%."), /minus three percent/);
});

test("ISO dates and clock times are not ranges/ratios", () => {
  const out = spoken("Deadline 2026-12-24.");
  assert.doesNotMatch(out, / to |minus/);
  assert.doesNotMatch(spoken("Hearing at 9:15."), / to /);
});

test("tiny decimals in exponential form still speak their digits", () => {
  assert.equal(numberToWords(0.0000001), "zero point zero zero zero zero zero zero one");
});

test("spaced hyphen ranges are spoken as ranges, not minus/stray hyphen", () => {
  assert.match(spoken("Allow 10 - 12 days."), /ten to twelve days/);
  const cur = spoken("Budget $1,153 - $1,228 for copies.");
  assert.match(cur, /one thousand one hundred and fifty three to one thousand two hundred and twenty eight dollars/);
  assert.doesNotMatch(cur, /minus|-/);
  assert.match(spoken("Budget $75 - 100 for copies."), /seventy five to one hundred dollars/);
  assert.match(spoken("Interest 2 - 3% a year."), /two to three percent/);
  assert.match(spoken("Allow 20 -30 days."), /twenty to thirty days/);
  assert.match(spoken("Allow 20- 30 days."), /twenty to thirty days/);
  assert.match(spoken("Window 1 - 2 - 3 days."), /one to two to three days/);
  assert.match(spoken("Range -5 - -1 today."), /minus five to minus one/);
});

test("spaced ranges preserve negatives, exceptions, Form 18A, deadlines", () => {
  assert.match(spoken("Balance was -$242.88."), /minus two hundred and forty two/);
  assert.match(spoken("Rate fell -3%."), /minus three percent/);
  assert.match(spoken("ONTARIO SMALL CLAIMS COURT, Form 18A, deadline 2026-12-24."), /ONTARIO SMALL CLAIMS COURT, Form eighteen A, deadline/);
  assert.doesNotMatch(spoken("Deadline 2026-12-24."), / to |minus/);
});
