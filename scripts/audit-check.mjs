// Legal Help App — Dec 22, 2026 audit checks.
// Run: npm run audit                          (repo invariants only)
//      AUDIT_BASE_URL=https://<preview> npm run audit   (+ live probes)
//      node scripts/audit-check.mjs https://<preview>
// Exit 0 = green, 1 = red. No dependencies; Node 20+ only.
// Live probes are minimal: GET /, GET /app, cross-site POST to both
// mutating API routes (expect 403), one oversized POST (expect 413).
// No token is minted and no upstream call is made by the probes:
// cross-site/oversized requests are refused before any upstream work.

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = (process.argv[2] || process.env.AUDIT_BASE_URL || "").replace(/\/$/, "");

let failures = 0;
let passes = 0;
function check(name, ok, detail = "") {
  if (ok) { passes++; console.log(`  PASS  ${name}`); }
  else { failures++; console.log(`  FAIL  ${name}${detail ? " — " + detail : ""}`); }
}
const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const has = (p, re) => re.test(read(p));

console.log("\n[1] Security headers / CSP (repo)");
check("poweredByHeader off (no X-Powered-By)", has("next.config.ts", /poweredByHeader:\s*false/));
check("headers applied to all routes", has("next.config.ts", /source:\s*"\/:path\*"/));
for (const token of [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' blob:",
  "worker-src 'self' blob:",
  "connect-src 'self' https: wss:",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
]) {
  check(`CSP has ${token}`, read("next.config.ts").includes(token));
}
for (const h of [
  "Content-Security-Policy",
  "X-Content-Type-Options",
  "X-Frame-Options",
  "Referrer-Policy",
  "Permissions-Policy",
  "Strict-Transport-Security",
  "Cross-Origin-Opener-Policy",
]) {
  check(`header ${h} set`, read("next.config.ts").includes(h));
}
check("HSTS 2yr + preload", read("next.config.ts").includes("max-age=63072000; includeSubDomains; preload"));
// Dec 28, 2026: CORP same-origin (exact value; COOP already present).
check("CORP same-origin", read("next.config.ts").includes('{ key: "Cross-Origin-Resource-Policy", value: "same-origin" }'));
check("COOP same-origin", read("next.config.ts").includes('{ key: "Cross-Origin-Opener-Policy", value: "same-origin" }'));
// Dec 28, 2026 Preview round 6: Genie token/TTS API responses no-store.
check("API Cache-Control no-store", read("next.config.ts").includes('source: "/api/:path*"') && read("next.config.ts").includes('{ key: "Cache-Control", value: "no-store" }'));
check("microphone=(self) for Genie Talk, camera/geolocation off",
  has("next.config.ts", /microphone=\(self\)/) && has("next.config.ts", /camera=\(\)/));

console.log("\n[2] API guard: CSRF 403 + 256 KB body cap 413 (repo)");
check("lib/api-guard.ts exists", existsSync(path.join(ROOT, "lib/api-guard.ts")));
check("guard refuses Sec-Fetch-Site cross-site with 403",
  has("lib/api-guard.ts", /sec-fetch-site/) && has("lib/api-guard.ts", /status:\s*403/));
check("guard refuses mismatched Origin with 403",
  has("lib/api-guard.ts", /origin/) && has("lib/api-guard.ts", /cross_site_request/));
check("guard caps JSON body at 256 KB with 413",
  has("lib/api-guard.ts", /256 \* 1024/) && has("lib/api-guard.ts", /status:\s*413/));
check("genie-live-token POST uses guard", has("app/api/genie-live-token/route.ts", /guardMutatingJson/));
check("genie-tts POST uses guard", has("app/api/genie-tts/route.ts", /guardMutatingJson/));
check("rate limiter exists (Dec 25, free in-app, no new deps)",
  existsSync(path.join(ROOT, "lib/rate-limit.ts")) &&
  Object.keys(JSON.parse(read("package.json")).dependencies).length === 5);
check("token POST rate-limited before upstream (10/min per IP)",
  has("app/api/genie-live-token/route.ts", /tokenRateLimiter\.attempt\(clientKey\(req\)\)/) &&
  has("lib/rate-limit.ts", /RATE_LIMIT_TOKEN_PER_MINUTE", 10/));
check("tts POST rate-limited before upstream (30/min per IP)",
  has("app/api/genie-tts/route.ts", /ttsRateLimiter\.attempt\(clientKey\(req\)\)/) &&
  has("lib/rate-limit.ts", /RATE_LIMIT_TTS_PER_MINUTE", 30/));
check("honest 429 too_many_requests + Retry-After, distinct from upstream 429",
  has("lib/api-guard.ts", /reason: "too_many_requests"/) &&
  has("lib/rate-limit.ts", /Retry-After/));

console.log("\n[3] Beta label + standing rules unchanged (repo)");
check("Beta in page title", has("app/layout.tsx", /Legal Help App \(Beta\)/));
check("Beta badge on landing", has("app/page.tsx", />Beta</));
check("Beta badge in app shell", has("app/app/page.tsx", />Beta</));
check("a11y skip link in layout", has("app/layout.tsx", /className="skip-link" href="#main-content"/));
check("a11y focusable main landing", has("app/page.tsx", /<main id="main-content" tabIndex=\{-1\}/));
check("a11y focusable main app", has("app/app/page.tsx", /<main id="main-content" tabIndex=\{-1\}/));
check("a11y skip-link CSS viewport-capped", has("app/globals.css", /\.skip-link:focus\{[^}]*max-width:calc\(100vw - 1\.5rem\)/));
check("branded Beta 404", existsSync(path.join(ROOT, "app/not-found.tsx")) && has("app/not-found.tsx", />Beta</) && has("app/not-found.tsx", /not legal advice/));
check("branded Beta error recovery", existsSync(path.join(ROOT, "app/error.tsx")) && has("app/error.tsx", />Beta</) && has("app/error.tsx", /role="alert"/));
check("disclaimer / never legal advice intact",
  has("components/ui.tsx", /does not create a solicitor–client relationship/) &&
  has("app/page.tsx", /never legal advice/i) && has("app/app/page.tsx", /never legal advice/i));
check("Genie refusal intact",
  has("lib/genie.ts", /I can't advise you about your own case/) && has("lib/genie.ts", /1-855-255-7256/));
check("localStorage-only case data intact",
  has("lib/store.ts", /localStorage/) && has("lib/store.ts", /No backend, no account/));
check("deadline tracks 20/40/60 unchanged",
  has("lib/deadlines.ts", /days: 20/) && has("lib/deadlines.ts", /days: 40/) && has("lib/deadlines.ts", /days: 60/));

console.log("\n[4] Touch targets + overflow guard (repo)");
check("44px min-height touch targets", has("app/globals.css", /min-height:\s*44px/));
check("overflow-x guard", has("app/globals.css", /overflow-x:\s*clip/));

console.log("\n[5] Fix round: anchor offset + hash deep links (repo)");
check("scroll-padding-top clears sticky nav", has("app/globals.css", /scroll-padding-top:\s*76px/));
check("scroll-margin-top on anchored sections",
  has("app/globals.css", /section\[id\]\s*\{\s*scroll-margin-top:\s*76px/));
for (const label of ["My Case", "The Process", "Case Types", "Costs", "Free Help",
  "Sources", "Court Forms", "Hearing Prep", "What's Changed"]) {
  check(`section kept: ${label}`, read("app/app/page.tsx").includes(`label: "${label}"`));
}
for (const id of ["start", "case", "process", "cases", "costs", "help",
  "sources", "forms", "hearing", "changes"]) {
  check(`hash deep link id: #${id}`, read("app/app/page.tsx").includes(`id: "${id}"`));
}
check("initial load honours hash, invalid falls back to start",
  has("app/app/page.tsx", /tabFromHash\(window\.location\.hash\) \?\? "start"/));
check("section click pushes hash history entry",
  has("app/app/page.tsx", /history\.pushState\(null, "", `#\$\{next\}`\)/) &&
  has("app/app/page.tsx", /onClick=\{\(\) => selectTab\(t\.id\)\}/));
check("Back/Forward restores section (hashchange + popstate)",
  has("app/app/page.tsx", /addEventListener\("hashchange"/) &&
  has("app/app/page.tsx", /addEventListener\("popstate"/));
check("unknown hash safely returns null (no crash)",
  has("app/app/page.tsx", /TAB_ALIASES\[raw\] \?\? null/) &&
  has("app/app/page.tsx", /catch \{\s*return null;/));

if (BASE) {
  console.log(`\n[6] Live probes against ${BASE}`);
  try {
    const res = await fetch(`${BASE}/`, { redirect: "follow" });
    const html = await res.text();
    check("GET / 200", res.status === 200, `got ${res.status}`);
    const csp = res.headers.get("content-security-policy") || "";
    check("live CSP frame-ancestors 'none'", csp.includes("frame-ancestors 'none'"), csp.slice(0, 120));
    check("live CSP worker-src blob: (AudioWorklet)", csp.includes("worker-src 'self' blob:"));
    check("live CSP connect-src wss: (Gemini Live)", csp.includes("connect-src 'self' https: wss:"));
    check("live Permissions-Policy microphone=(self)",
      (res.headers.get("permissions-policy") || "").includes("microphone=(self)"));
    check("live X-Content-Type-Options nosniff", res.headers.get("x-content-type-options") === "nosniff");
    check("live no X-Powered-By", !res.headers.get("x-powered-by"));
    check("live Beta in title/UI", /\(Beta\)/.test(html) && />Beta</.test(html));
    check("live disclaimer present", /Not legal advice/i.test(html));
    const cssHrefs = [...html.matchAll(/href="([^"]+\.css[^"]*)"/g)].map((m) => m[1]);
    if (cssHrefs.length) {
      let css = "";
      for (const href of cssHrefs) css += await (await fetch(new URL(href, BASE))).text();
      check("live CSS scroll-padding-top (anchor offset)", /scroll-padding-top:\s*76px/.test(css));
      check("live CSS scroll-margin-top (anchor offset)", /scroll-margin-top:\s*76px/.test(css));
    } else {
      check("live CSS asset linked", false, "no .css href in / HTML");
    }
  } catch (err) {
    check("GET / reachable", false, String(err));
  }
  try {
    const res = await fetch(`${BASE}/app`, { redirect: "follow" });
    const html = await res.text();
    check("GET /app 200", res.status === 200, `got ${res.status}`);
    check("live /app Beta badge", />Beta</.test(html));
    check("live /app CSP present", (res.headers.get("content-security-policy") || "").includes("frame-ancestors 'none'"));
  } catch (err) {
    check("GET /app reachable", false, String(err));
  }
  for (const route of ["/api/genie-live-token", "/api/genie-tts"]) {
    try {
      const res = await fetch(`${BASE}${route}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://evil.example.com",
          "Sec-Fetch-Site": "cross-site",
        },
        body: JSON.stringify({ text: "hi", lang: "en" }),
      });
      check(`cross-site POST ${route} -> 403`, res.status === 403, `got ${res.status}`);
    } catch (err) {
      check(`cross-site POST ${route}`, false, String(err));
    }
  }
  try {
    const res = await fetch(`${BASE}/api/genie-tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "x".repeat(300 * 1024), lang: "en" }),
    });
    check("oversized POST /api/genie-tts -> 413", res.status === 413, `got ${res.status}`);
  } catch (err) {
    check("oversized POST /api/genie-tts", false, String(err));
  }
} else {
  console.log("\n[6] Live probes skipped (no AUDIT_BASE_URL / argument)");
}

console.log(`\n${passes} passed, ${failures} failed.`);
if (failures) { console.log("RED — audit checks failing."); process.exit(1); }
console.log("GREEN — audit checks pass.");
