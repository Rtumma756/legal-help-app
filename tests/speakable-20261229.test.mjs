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
