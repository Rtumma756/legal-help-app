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

test("parenthetical negatives are not swallowed as range legs", () => {
  const loss = spoken("Loss -$242.88 (-0.24%).");
  assert.match(loss, /minus two hundred and forty two point eight eight dollars, minus zero point two four percent/);
  assert.doesNotMatch(loss, / to |-/);
  const fee = spoken("Fee $5 (-2%).");
  assert.match(fee, /five dollars, minus two percent/);
  assert.doesNotMatch(fee, / to |-/);
  assert.match(spoken("Rate 10% (-2%) today."), /ten percent, minus two percent/);
  assert.match(spoken("Fee $5 ( -2% ) today."), /five dollars, minus two percent, today/);
  assert.match(spoken("Fee $5 (-$2) today."), /five dollars, minus two dollars, today/);
  // A parenthetical negative that IS a range leg keeps the range.
  assert.match(spoken("Range 10 - (-2) today."), /ten to minus two/);
  assert.match(spoken("Range 10% - (-2%) today."), /ten percent to minus two percent/);
  // Non-negative parentheticals and ranges inside them are unchanged.
  assert.match(spoken("Allow (10 - 12) days."), /ten to twelve days/);
});

test("percent-to-percent ranges are spoken as ranges", () => {
  assert.match(spoken("Rate 10% - 12% a year."), /ten percent to twelve percent/);
  assert.match(spoken("Rate 10% -12% a year."), /ten percent to twelve percent/);
  assert.match(spoken("Rate 10%-12% a year."), /ten percent to twelve percent/);
  assert.match(spoken("Rate 10.5% - 12.5% a year."), /ten point five percent to twelve point five percent/);
  assert.match(spoken("Rate 10%–12% a year."), /ten percent to twelve percent/);
  assert.match(spoken("Rate 10% - -2% a year."), /ten percent to minus two percent/);
  const chained = spoken("Rate 10% - 12% - 14% a year.");
  assert.match(chained, /ten percent to twelve percent to fourteen percent/);
  assert.doesNotMatch(chained, /minus|-/);
});
