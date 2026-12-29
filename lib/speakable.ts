/**
 * Speakable text — turns Genie's written reply into something that
 * sounds natural when read out loud, in English.
 *
 * The written bubble keeps the full answer; the spoken version is a
 * simplified transform of it:
 *  - numbers become words, including decimals ("41.2" -> "forty-one
 *    point two") and percents;
 *  - dollar amounts become words ("$243" -> "two hundred and
 *    forty-three dollars");
 *  - acronyms are spelled letter by letter ("LSO" -> "L S O"), except
 *    common words spoken as words;
 *  - markdown, bullets, symbols and URLs are stripped;
 *  - the result is split into short sentence chunks so Genie speaks
 *    with natural pauses instead of one long robotic utterance.
 *
 * Pure functions — no browser APIs.
 */

const EN_ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function under100(n: number): string {
  if (n < 20) return EN_ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? EN_TENS[t] : `${EN_TENS[t]} ${EN_ONES[o]}`;
}

function integerToWords(n: number): string {
  if (n === 0) return under100(0);
  if (n < 0) return `minus ${integerToWords(-n)}`;
  if (n < 100) return under100(n);
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const rest = n % 100;
    const head = `${under100(h)} hundred`;
    return rest === 0 ? head : `${head} and ${integerToWords(rest)}`;
  }
  if (n < 100000) {
    const th = Math.floor(n / 1000);
    const rest = n % 1000;
    const head = `${integerToWords(th)} thousand`;
    return rest === 0 ? head : `${head} ${integerToWords(rest)}`;
  }
  if (n < 10000000) {
    const lk = Math.floor(n / 100000);
    const rest = n % 100000;
    const head = `${integerToWords(lk)} lakh`;
    return rest === 0 ? head : `${head} ${integerToWords(rest)}`;
  }
  const cr = Math.floor(n / 10000000);
  const rest = n % 10000000;
  const head = `${integerToWords(cr)} crore`;
  return rest === 0 ? head : `${head} ${integerToWords(rest)}`;
}

/** "41.2" -> "forty-one point two"; "-0.97" -> "minus zero point nine seven". */
export function numberToWords(value: number): string {
  if (!Number.isFinite(value)) return "";
  if (Number.isInteger(value)) return integerToWords(value);
  const sign = value < 0 ? "minus " : "";
  const abs = Math.abs(value);
  const intPart = Math.floor(abs);
  // String(0.0000001) is "1e-7" (no "."), so expand exponential form
  // before reading the fractional digits or they are silently dropped.
  const absStr = String(abs).includes("e")
    ? abs.toFixed(20).replace(/0+$/, "").replace(/\.$/, "")
    : String(abs);
  const frac = absStr.split(".")[1] ?? "";
  const digits = frac
    .split("")
    .map((d) => under100(Number(d)))
    .join(" ");
  return `${sign}${integerToWords(intPart)} point ${digits}`;
}

/** Acronyms that are spoken as words, not spelled out. */
const SPELL_EXCEPTIONS = new Set(["ONTARIO", "CANADA", "SMALL", "CLAIMS", "COURT"]);

/**
 * Turn written text into short speakable sentence chunks. The written
 * text is never modified — only the spoken copy.
 */
export function toSpeakableChunks(text: string): string[] {
  let s = text;
  s = s.replace(/https?:\/\/\S+/g, " ");
  s = s.replace(/[*#`_~|]/g, " ");
  // Parenthetical negatives ("Loss -$242.88 (-0.24%)", "$5 (-2%)") are a
  // separate value, not a range leg: dropping the brackets first let the
  // range pass below merge "88 (-0" into "eight to zero" and lose the
  // sign. Give them comma boundaries the range pass cannot cross — but
  // a parenthetical negative that IS a range leg ("10 - (-2)") keeps
  // its range. Loop for chained legs ("10 - (-2) - (-5)").
  const negParen = String.raw`\(\s*(-\s*(?:\$\s*)?(?:\d|\.\d)[^)]*)\)`;
  const tidyNeg = (c: string) => c.trim().replace(/^-\s+/, "-").replace(/^-\$\s+/, "-$");
  for (let prev = ""; prev !== s; ) {
    prev = s;
    s = s.replace(new RegExp(String.raw`(\d%?)\s*-\s*` + negParen, "g"),
      (_m, pre: string, c: string) => `${pre} to ${tidyNeg(c)}`);
  }
  s = s.replace(new RegExp(negParen, "g"), (_m, c: string) => `, ${tidyNeg(c)}, `);
  // Parentheticals: keep the words, drop the brackets.
  s = s.replace(/\(([^)]*)\)/g, " $1 ");
  s = s.replace(/[()]/g, " ");
  // Form numbers read naturally: "Form 18A" -> "Form 18 A".
  s = s.replace(/\bForm (\d+)([A-Z])\b/g, "Form $1 $2");
  // Ranges: "$1,153–$1,228" -> "$1,153 to $1,228"; other dashes -> comma.
  // An unspaced hyphen between digits is a range, never subtraction
  // (it used to be spoken as "minus"). ISO dates are not ranges.
  s = s.replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, "$1, $2, $3");
  // Percent-to-percent ranges ("10% - 12%"): the % blocks the digit
  // patterns below, leaving a stray hyphen / "minus". Full numbers are
  // captured so decimals ("10.5% - 12.5%") survive. A parenthetical
  // negative ("10% (-2%)") has a comma boundary by now, so it is safe.
  s = s.replace(/(\d[\d,]*(?:\.\d+)?)%\s*[–—]\s*(-?\d[\d,]*(?:\.\d+)?)%/g, "$1% to $2%");
  s = s.replace(/(\d)\s*[–—]\s*(\$?\d)/g, "$1 to $2");
  // Spaced hyphen ranges too ("10 - 12", "$1,153 - $1,228" left a stray
  // hyphen; "20 -30" read as minus). A hyphen right after a digit is a
  // range, never a sign — standalone negatives ("-3%", "-$242") have no
  // digit before the hyphen and keep their sign below. The fully-spaced
  // form may have a negative second leg ("-5 - -1"). Loop so chained
  // ranges ("1 - 2 - 3") convert every leg.
  for (let prev = ""; prev !== s; ) {
    prev = s;
    s = s.replace(/(\d[\d,]*(?:\.\d+)?)%\s+-\s+(-?\d[\d,]*(?:\.\d+)?)%/g, "$1% to $2%");
    s = s.replace(/(\d[\d,]*(?:\.\d+)?)%\s*-\s*(\d[\d,]*(?:\.\d+)?)%/g, "$1% to $2%");
    s = s.replace(/(\d)\s+-\s+(-?\$?\d)/g, "$1 to $2");
    s = s.replace(/(\d)\s*-\s*(\$?\d)/g, "$1 to $2");
  }
  s = s.replace(/[–—]/g, ", ");
  // Ratios: "2.5:1" -> "two point five to one" (colon used to survive).
  // (Decimal-first or ":1" only, so a clock time like 9:15 is untouched.)
  s = s.replace(/(\d+\.\d+)\s*:\s*(\d+(?:\.\d+)?)/g, "$1 to $2");
  s = s.replace(/(\d+)\s*:\s*1\b/g, "$1 to 1");
  // Spell acronyms letter by letter ("LSO" -> "L S O").
  s = s.replace(/\b[A-Z]{2,}\b/g, (tok) => (SPELL_EXCEPTIONS.has(tok) ? tok : tok.split("").join(" ")));
  // Currency ranges first: "$172 to 179" -> both legs in dollars, said once.
  // Number captures end on a digit so a following comma pause survives.
  s = s.replace(/\$\s*([\d,]*\d(?:\.\d+)?)\s+to\s+\$?\s*([\d,]*\d(?:\.\d+)?)/g,
    (_m, a: string, b: string) =>
      ` ${numberToWords(parseFloat(a.replace(/,/g, "")))} to ${numberToWords(parseFloat(b.replace(/,/g, "")))} dollars `);
  // Currency: "$1,383" -> words + "dollars"; "-$242" / "$-5" keep the sign
  // (the minus used to be dropped, leaving a stray hyphen to be read out).
  s = s.replace(/(-?)\$\s*(-?)([\d,]*\d(?:\.\d+)?)/g, (_m, signA: string, signB: string, num: string) => {
    const v = parseFloat(num.replace(/,/g, ""));
    const neg = signA === "-" || signB === "-";
    return ` ${neg ? "minus " : ""}${numberToWords(v)} dollars `;
  });
  // Percents: "40%" -> words + "percent".
  s = s.replace(/(-?[\d,]*\d(?:\.\d+)?)%/g, (_m, num: string) => {
    const v = parseFloat(num.replace(/,/g, ""));
    return ` ${numberToWords(v)} percent `;
  });
  // Remaining numbers -> words.
  s = s.replace(/-?\d(?:[\d,]*\d)?(\.\d+)?/g, (tok) => {
    const v = parseFloat(tok.replace(/,/g, ""));
    return ` ${numberToWords(v)} `;
  });
  // Drop leftover symbols that read badly out loud.
  s = s.replace(/[$%+<>=/\\]/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  // Tidy comma boundaries from parenthetical negatives: no space
  // before a comma, no doubled/leading/trailing comma, none before
  // sentence punctuation ("five dollars, minus two percent.").
  s = s.replace(/\s+,/g, ",").replace(/,+/g, ",")
    .replace(/,\s*([.!?;:])/g, "$1").replace(/^,\s*/, "").replace(/,\s*$/, "");
  if (!s) return [];
  // Split into sentences, then split over-long ones at commas.
  const sentences = s.split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
  const chunks: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= 180) {
      chunks.push(sentence);
      continue;
    }
    let current = "";
    for (const part of sentence.split(/,\s*/)) {
      if ((current + ", " + part).trim().length > 180 && current) {
        chunks.push(current.trim());
        current = part;
      } else {
        current = current ? `${current}, ${part}` : part;
      }
    }
    if (current.trim()) chunks.push(current.trim());
  }
  return chunks.filter(Boolean);
}
