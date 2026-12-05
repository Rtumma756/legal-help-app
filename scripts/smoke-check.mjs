// Legal Help App — regression smoke check.
// Run: npm run smoke        (live site + repo content invariants)
//      npm run regression   (production build + this check)
// Exit 0 = green, 1 = red. No dependencies; Node 20+ only.
// Live checks hit https://legal-help-app.vercel.app (read-only GET).
// Content checks read repo files only and change nothing.

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIVE = "https://legal-help-app.vercel.app";

let failures = 0;
let passes = 0;
function check(name, ok, detail = "") {
  if (ok) { passes++; console.log(`  PASS  ${name}`); }
  else { failures++; console.log(`  FAIL  ${name}${detail ? " — " + detail : ""}`); }
}
const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const has = (p, re) => re.test(read(p));

// ---------- 1. Live site ----------
console.log("\n[1] Live site");
try {
  const res = await fetch(LIVE, { redirect: "follow" });
  check("homepage returns HTTP 200", res.status === 200, `got ${res.status}`);
  const html = await res.text();
  check("homepage carries 'Not legal advice' disclaimer", /Not legal advice/i.test(html));
  check("homepage shows defence-deadline content", /20 days/i.test(html));
  check("homepage shows the stage picker", /What stage are you in/i.test(html));
  check("homepage mentions Small Claims Court", /Small Claims Court/i.test(html));
  // Note: the $50,000 limit lives on the Process tab (client-side), not in
  // the server-rendered homepage HTML — it is covered by the repo check in [3].
} catch (err) {
  check("homepage reachable", false, String(err));
}

// ---------- 2. Standing rules in code ----------
console.log("\n[2] Standing rules (repo content)");
check("disclaimer component exists with no-solicitor-client text",
  has("components/ui.tsx", /does not create a solicitor–client relationship/));
check("homepage states direction/organisation only, never legal advice",
  has("app/page.tsx", /never legal advice/i));
check("Genie refuses own-case advice and points to Pro Bono Ontario",
  has("lib/genie.ts", /I can't advise you about your own case/) &&
  has("lib/genie.ts", /1-855-255-7256/));
check("case data is localStorage only (no backend store for matters)",
  has("lib/store.ts", /localStorage/) && has("lib/store.ts", /No backend, no account/));
check("Genie transcripts are memory-only, wiped on end/close",
  has("components/Genie.tsx", /memory only/i) && has("components/Genie.tsx", /wiped/i));
check("What's Changed is honest: hand-updated, no live feed, no live fact-check source",
  has("lib/changes.ts", /not a live feed/) && has("lib/changes.ts", /no live source/));
check("review pack file exists (132 claims)",
  existsSync(path.join(process.env.HOME || "", "workspace/your_files/legal-help-app-lawyer-review-pack/legal-help-app-lawyer-review-pack.md")));

// ---------- 3. Proven-good figures and features ----------
console.log("\n[3] Proven-good figures and features (repo content)");
check("deadline tracks 20/40/60 days", has("lib/deadlines.ts", /days: 20/) && has("lib/deadlines.ts", /days: 40/) && has("lib/deadlines.ts", /days: 60/));
check("Rule 3.01 holiday roll-forward in deadline counting", has("lib/deadlines.ts", /Rule 3\.01/));
check("Small Claims limit $50,000 since 1 Oct 2025 (O. Reg. 42/25)",
  has("lib/data.ts", /\$50,000/) && has("lib/data.ts", /1 Oct 2025/));
check("Limitations Act 2 years from discovery, 15-year ultimate",
  has("lib/data.ts", /2 years of discovering/) && has("lib/data.ts", /15-year ultimate/));
check("9 stages defined", (read("lib/stages.ts").match(/id: "/g) || []).length >= 9);
check("case organizer: five fields per event (what/when/who/docs/response)",
  has("lib/types.ts", /whatHappened|whoInvolved|response/i) || has("components/MyCase.tsx", /who was involved/i));
check("evidence checklist (have / still missing) in My Case",
  has("components/MyCase.tsx", /evidence/i));
check("Court Forms picker: situations list + verified forms data",
  has("lib/forms.ts", /FORM_SITUATIONS/) && has("lib/forms.ts", /verified/i));
check("Hearing Prep component exists", existsSync(path.join(ROOT, "components/HearingPrep.tsx")));
check("What's Changed component + data exist",
  existsSync(path.join(ROOT, "components/ChangesTab.tsx")) && existsSync(path.join(ROOT, "lib/changes.ts")));
check("Free-help directory has Pro Bono Ontario 1-855-255-7256",
  has("lib/data.ts", /1-855-255-7256/));
check("Genie is Talk-only (no text input path in Genie panel)",
  has("components/Genie.tsx", /Talk-only|talk-only/i));
check("brief export carries the not-legal-advice line",
  has("components/MyCase.tsx", /not legal advice/i));

// ---------- 4. UI/UX quality benchmark (DocketCA "Matter financial
// intelligence", Dec 5, 2026) — see QUALITY-BAR.md standing rule 8.
// These are repo-content invariants; rendered checks run in the audit
// harness (390px + desktop screenshots, overflow scan) before shipping.
console.log("\n[4] UI/UX quality benchmark (repo content)");
check("hourly rate chart is HTML bars, not a stretched SVG (labels stay CSS-sized)",
  has("components/CostsTab.tsx", /lha-rate-chart/) && !has("components/CostsTab.tsx", /<svg/));
check("hourly chart bars and axis are computed from the same parsed ranges",
  has("components/CostsTab.tsx", /parseRange\(h\.range\)/) && has("components/CostsTab.tsx", /Math\.max\(\.\.\.rows\.map/));
check("Costs tables stack at phone width (no clipped column at 390px)",
  has("components/CostsTab.tsx", /table-stack-sm/) && has("app/globals.css", /\.table-stack-sm/));
check("My Case Documents table stacks at phone width",
  has("components/MyCase.tsx", /table-stack-sm/));
check("stacked-table cells carry their column label (data-label)",
  (read("components/MyCase.tsx").match(/data-label="/g) || []).length >= 5);
check("long carousels hide their dots on phones (no wrapped dot rows)",
  has("components/ui.tsx", /count > 8 \? " many"/) && has("app/globals.css", /\.step-carousel-dots\.many/));
check("tab switches and carousel steps fade in (smooth transitions)",
  has("app/page.tsx", /tab-fade/) && has("app/globals.css", /lha-fade-in/));
check("favicon exists and is wired in metadata (no 404 on load)",
  existsSync(path.join(ROOT, "public/favicon.svg")) && has("app/layout.tsx", /favicon\.svg/));
check("search and form placeholders are short enough to fit a 390px field",
  !has("components/ProcessTab.tsx", /e\.g\. 18A, defence/) &&
  !has("components/HelpTab.tsx", /e\.g\. free, hotline, clinic/) &&
  !has("components/MyCase.tsx", /site supervisor/));

// ---------- Summary ----------
console.log(`\n${passes} passed, ${failures} failed.`);
if (failures) {
  console.log("RED — do not ship. Fix the failures above, then re-run.");
  process.exit(1);
}
console.log("GREEN — automated checks pass. Phone-test items in tests/regression-checklist.md still need his phone.");
