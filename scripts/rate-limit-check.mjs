// Legal Help App — Dec 25, 2026 rate-limit checks.
// Run: npm run rate-limit                          (unit + repo invariants)
//      npm run build && node scripts/rate-limit-check.mjs --integration
//        (also boots `next start` locally against a stub upstream with
//         lowered env limits and proves the honest-429 path end to end;
//         no real Gemini call, no spend, fake key only)
// Exit 0 = green, 1 = red. No dependencies; Node 20+ only
// (unit part imports lib/rate-limit.ts via Node type stripping).

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const INTEGRATION = process.argv.includes("--integration");

let failures = 0;
let passes = 0;
function check(name, ok, detail = "") {
  if (ok) { passes++; console.log(`  PASS  ${name}`); }
  else { failures++; console.log(`  FAIL  ${name}${detail ? " — " + detail : ""}`); }
}
const read = (p) => readFileSync(path.join(ROOT, p), "utf8");
const has = (p, re) => re.test(read(p));

const {
  RouteRateLimiter,
  clientKey,
  rateLimitHeaders,
  tokenRateLimiter,
  ttsRateLimiter,
} = await import(path.join(ROOT, "lib/rate-limit.ts"));

console.log("\n[1] Sliding-window limiter (unit)");
{
  const MIN = 60_000, HOUR = 3_600_000, t0 = 1_700_000_000_000;
  const lim = new RouteRateLimiter(
    [{ limit: 3, windowMs: MIN }, { limit: 5, windowMs: HOUR }],
    [{ limit: 100, windowMs: HOUR }],
  );
  const r1 = lim.attempt("a", t0);
  check("first attempt allowed, remaining counts down", r1.allowed && r1.remaining === 2 && r1.limit === 3);
  check("attempts 2-3 allowed", lim.attempt("a", t0 + 10_000).allowed && lim.attempt("a", t0 + 20_000).allowed);
  const blocked = lim.attempt("a", t0 + 30_000);
  check("4th within a minute blocked (scope ip, remaining 0)",
    !blocked.allowed && blocked.scope === "ip" && blocked.remaining === 0);
  check("retry-after points at oldest expiry (~30s)",
    blocked.retryAfterSeconds >= 29 && blocked.retryAfterSeconds <= 31,
    `got ${blocked.retryAfterSeconds}`);
  check("different caller unaffected", lim.attempt("b", t0 + 30_000).allowed);
  check("blocked attempt does not extend lockout (allowed once oldest expires)",
    lim.attempt("a", t0 + 61_000).allowed);
  // Hour window: a has used 4 of 5; one more ok after minute clears, then blocked by hour.
  check("5th in the hour allowed", lim.attempt("a", t0 + 130_000).allowed);
  const hourBlocked = lim.attempt("a", t0 + 140_000);
  check("6th in the hour blocked by hour window", !hourBlocked.allowed && hourBlocked.limit === 5);
  check("allowed again after the hour slides past", lim.attempt("a", t0 + HOUR + 1_000).allowed);
}
{
  const HOUR = 3_600_000, t0 = 1_700_000_000_000;
  const lim = new RouteRateLimiter(
    [{ limit: 100, windowMs: HOUR }],
    [{ limit: 2, windowMs: HOUR }],
  );
  lim.attempt("x", t0); lim.attempt("y", t0);
  const g = lim.attempt("z", t0);
  check("global backstop blocks a fresh caller (scope global)", !g.allowed && g.scope === "global");
}
{
  const req = (headers) => new Request("http://localhost/api/genie-tts", { headers });
  const k1 = clientKey(req({ "x-real-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.9" }));
  check("clientKey prefers x-real-ip", k1 === clientKey(req({ "x-real-ip": "203.0.113.7" })));
  check("clientKey falls back to first x-forwarded-for entry",
    clientKey(req({ "x-forwarded-for": "198.51.100.9, 10.0.0.1" })) ===
    clientKey(req({ "x-forwarded-for": "198.51.100.9" })));
  check("clientKey is hashed (no raw IP) and stable for unknown",
    !k1.includes("203") && clientKey(req({})) === clientKey(req({})));
  check("different IPs get different keys",
    clientKey(req({ "x-real-ip": "203.0.113.7" })) !== clientKey(req({ "x-real-ip": "203.0.113.8" })));
  const blockedHeaders = rateLimitHeaders({
    allowed: false, scope: "ip", limit: 10, remaining: 0,
    retryAfterSeconds: 42, resetAtMs: 1_700_000_042_000,
  });
  check("429 headers carry Retry-After + X-RateLimit-*",
    blockedHeaders["Retry-After"] === "42" &&
    blockedHeaders["X-RateLimit-Limit"] === "10" &&
    blockedHeaders["X-RateLimit-Remaining"] === "0" &&
    Boolean(blockedHeaders["X-RateLimit-Reset"]));
  const okHeaders = rateLimitHeaders({
    allowed: true, scope: "ip", limit: 10, remaining: 9,
    retryAfterSeconds: 0, resetAtMs: 1_700_000_060_000,
  });
  check("allowed headers omit Retry-After", !("Retry-After" in okHeaders));
  check("default token limit is 10/min", tokenRateLimiter.attempt("unit-default-token").limit === 10);
  check("default TTS limit is 30/min", ttsRateLimiter.attempt("unit-default-tts").limit === 30);
}

console.log("\n[2] Routes wired + standing rules intact (repo)");
check("lib/rate-limit.ts exists, zero new dependencies",
  existsSync(path.join(ROOT, "lib/rate-limit.ts")) &&
  Object.keys(JSON.parse(read("package.json")).dependencies).length === 5);
for (const [route, limiter] of [
  ["app/api/genie-live-token/route.ts", "tokenRateLimiter"],
  ["app/api/genie-tts/route.ts", "ttsRateLimiter"],
]) {
  const src = read(route);
  check(`${route} attempts ${limiter} and returns honest 429`,
    src.includes(`${limiter}.attempt(clientKey(req))`) && src.includes("rateLimitedResponse(rate)"));
  check(`${route} limits before upstream fetch`,
    src.indexOf(`${limiter}.attempt`) < src.indexOf("await fetch("));
  check(`${route} still distinguishes upstream free-tier 429`,
    src.includes('reason: "free_tier_unavailable"'));
}
check("429 body reason is too_many_requests (distinct from upstream)",
  has("lib/api-guard.ts", /reason: "too_many_requests"/) && has("lib/api-guard.ts", /status: 429/));
check("Beta label intact", has("app/layout.tsx", /Legal Help App \(Beta\)/) && has("app/page.tsx", />Beta</));
check("direction-only / never legal advice intact",
  has("app/page.tsx", /never legal advice/i) && has("app/app/page.tsx", /never legal advice/i) &&
  has("components/ui.tsx", /does not create a solicitor–client relationship/));
check("Genie refusal intact",
  has("lib/genie.ts", /I can't advise you about your own case/) && has("lib/genie.ts", /1-855-255-7256/));
check("client already maps token 429 to plain fallback note",
  has("components/Genie.tsx", /res\.status === 429/) && has("components/Genie.tsx", /fallbackRateLimited/));

if (INTEGRATION) {
  console.log("\n[3] Local integration (next start + stub upstream, fake key, lowered limits)");
  if (!existsSync(path.join(ROOT, ".next/BUILD_ID"))) {
    check("production build exists (run npm run build first)", false);
  } else {
    let authHits = 0, ttsHits = 0;
    const stub = http.createServer((req, res) => {
      req.resume();
      req.on("end", () => {
        res.setHeader("Content-Type", "application/json");
        if (req.url.includes("auth_tokens")) {
          authHits++;
          res.end(JSON.stringify({ name: "tokens/fake-test-token" }));
        } else {
          ttsHits++;
          res.end(JSON.stringify({
            steps: [{ type: "model_output", content: [{ type: "audio", data: "AAAA" }] }],
          }));
        }
      });
    });
    await new Promise((r) => stub.listen(0, "127.0.0.1", r));
    const stubPort = stub.address().port;
    const appPort = 3217;
    const child = spawn(
      path.join(ROOT, "node_modules/.bin/next"),
      ["start", "-p", String(appPort)],
      {
        cwd: ROOT,
        env: {
          ...process.env,
          GEMINI_API_KEY: "fake-test-key-not-real",
          GEMINI_AUTH_TOKENS_URL: `http://127.0.0.1:${stubPort}/auth_tokens`,
          GEMINI_API_BASE_URL: `http://127.0.0.1:${stubPort}`,
          RATE_LIMIT_TOKEN_PER_MINUTE: "3",
          RATE_LIMIT_TTS_PER_MINUTE: "2",
        },
        stdio: "ignore",
      },
    );
    const base = `http://127.0.0.1:${appPort}`;
    const post = (route, ip, body, extra = {}) =>
      fetch(`${base}${route}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-real-ip": ip, ...extra },
        body: JSON.stringify(body),
      });
    try {
      let up = false;
      for (let i = 0; i < 60 && !up; i++) {
        try { up = (await fetch(`${base}/api/genie-live-token`)).ok; }
        catch { await new Promise((r) => setTimeout(r, 500)); }
      }
      check("local server up, GET configured check 200", up);

      const ipA = "203.0.113.10";
      const codes = [];
      for (let i = 0; i < 3; i++) codes.push((await post("/api/genie-live-token", ipA, {})).status);
      check("token: 3 allowed mints return 200", codes.join() === "200,200,200", codes.join());
      const limited = await post("/api/genie-live-token", ipA, {});
      const limitedBody = await limited.json();
      check("token: 4th in a minute is honest 429 too_many_requests + Retry-After",
        limited.status === 429 &&
        limitedBody.error === "rate_limited" &&
        limitedBody.reason === "too_many_requests" &&
        Number(limited.headers.get("retry-after")) >= 1 &&
        limited.headers.get("x-ratelimit-remaining") === "0",
        `${limited.status} ${JSON.stringify(limitedBody)}`);
      check("token: blocked request never reached upstream", authHits === 3, `authHits=${authHits}`);
      check("token: different IP still allowed",
        (await post("/api/genie-live-token", "203.0.113.11", {})).status === 200);

      const ipC = "203.0.113.12";
      const cross = await post("/api/genie-live-token", ipC, {}, { Origin: "https://evil.example.com" });
      check("cross-site still 403 before limiting", cross.status === 403, `got ${cross.status}`);
      const afterCross = [];
      for (let i = 0; i < 3; i++) afterCross.push((await post("/api/genie-live-token", ipC, {})).status);
      check("403 did not burn quota (3 mints still allowed)", afterCross.join() === "200,200,200", afterCross.join());

      const ipD = "203.0.113.13";
      for (let i = 0; i < 5; i++) await post("/api/genie-live-token", ipD, { model: "not-allowed" });
      const afterInvalid = [];
      for (let i = 0; i < 3; i++) afterInvalid.push((await post("/api/genie-live-token", ipD, {})).status);
      check("400 model_not_allowed did not burn quota", afterInvalid.join() === "200,200,200", afterInvalid.join());

      const ipT = "203.0.113.20";
      for (let i = 0; i < 3; i++) await post("/api/genie-tts", ipT, { text: "", lang: "en" });
      const ttsCodes = [];
      for (let i = 0; i < 2; i++) {
        ttsCodes.push((await post("/api/genie-tts", ipT, { text: "hello", lang: "en" })).status);
      }
      check("tts: invalid 400s did not burn quota, 2 valid return 200",
        ttsCodes.join() === "200,200", ttsCodes.join());
      const ttsLimited = await post("/api/genie-tts", ipT, { text: "hello", lang: "en" });
      const ttsBody = await ttsLimited.json();
      check("tts: 3rd in a minute is honest 429 too_many_requests",
        ttsLimited.status === 429 && ttsBody.reason === "too_many_requests",
        `${ttsLimited.status} ${JSON.stringify(ttsBody)}`);
      check("tts: blocked request never reached upstream", ttsHits === 2, `ttsHits=${ttsHits}`);
      check("GET configured check unaffected by POST limits",
        (await fetch(`${base}/api/genie-live-token`)).status === 200);
    } finally {
      child.kill("SIGTERM");
      stub.close();
    }
  }
} else {
  console.log("\n[3] Integration skipped (pass --integration after npm run build)");
}

console.log(`\n${passes} passed, ${failures} failed.`);
if (failures) { console.log("RED — rate-limit checks failing."); process.exit(1); }
console.log("GREEN — rate-limit checks pass.");
