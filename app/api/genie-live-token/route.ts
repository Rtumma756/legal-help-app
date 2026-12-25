import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { guardMutatingJson, rateLimitedResponse } from "../../../lib/api-guard";
import { clientKey, rateLimitHeaders, tokenRateLimiter } from "../../../lib/rate-limit";

/**
 * POST /api/genie-live-token — mint a short-lived ephemeral token for
 * Gemini Live (Talk mode), locked to gemini-4-live (allowlisted fallback gemini-3.8-live), AUDIO only.
 *
 * The long-lived key lives ONLY in the server env var GEMINI_API_KEY —
 * it is never sent to the browser, never logged, never echoed in any
 * response. The browser gets a single-use token that expires 30 minutes
 * after minting and can only start a new session within 1 minute.
 *
 * No key configured -> clean 503 { error: "not_configured" } and Talk
 * falls back to the browser voice path. In-app rate limit (Dec 25,
 * lib/rate-limit.ts): 10/min + 60/hour per IP, 300/hour per instance
 * -> 429 { error: "rate_limited", reason: "too_many_requests" } with
 * Retry-After, before any token is minted. Upstream 429 -> 429
 * { error: "rate_limited", reason: "free_tier_unavailable" }.
 * Any other upstream failure -> 502 { error: "token_unavailable" }.
 * No stack traces, no key material, ever.
 *
 * GET /api/genie-live-token — lightweight configured check, no token
 * minted: { configured: boolean }. Talk entry uses it to decide whether
 * the Live path + free-tier note show, even before mic permission.
 *
 * Wire shape (verified against the live endpoint Nov 29, 2026): the
 * REST field for the constraints is `bidiGenerateContentSetup` — the
 * SDK name `liveConnectConstraints` is NOT a valid REST field and
 * Google rejects the request with "Unknown name ... at 'auth_token'".
 * `fieldMask` locks ONLY the model and the audio modality:
 * everything else in the setup (system instruction, tools,
 * transcriptions, session resumption) still comes from the Live
 * connection itself, so per-session grounding keeps working. Without
 * a fieldMask the token's setup would replace the connection's setup
 * entirely and the session would lose its instructions.
 *
 * Test hook (no production effect): GEMINI_AUTH_TOKENS_URL overrides
 * the Google endpoint, so the Playwright suite can point the route at
 * a local stub and prove the token is returned and the key is not.
 *
 * NOTE: this app runs with `cacheComponents: true`, so the route does
 * NOT use `export const dynamic = "force-dynamic"` (rejected by the
 * compiler). POST handlers are dynamic by default; the GET below reads
 * request headers so it stays dynamic too and is never prerendered
 * with a baked-in `configured` value.
 */

const LIVE_MODEL = "gemini-4-live";
const LIVE_FALLBACK_MODEL = "gemini-3.8-live";
/** The only models a token may ever be locked to. The client asks for
 * the primary first and the fallback only if the primary cannot start;
 * anything else is refused — the token can never be pointed at an
 * arbitrary (e.g. paid) model. */
const ALLOWED_LIVE_MODELS = new Set([LIVE_MODEL, LIVE_FALLBACK_MODEL]);
const AUTH_TOKENS_URL =
  process.env.GEMINI_AUTH_TOKENS_URL ??
  "https://generativelanguage.googleapis.com/v1beta/auth_tokens";

type TokenResult =
  | { ok: true; token: string }
  | { ok: false; status: number; error: string; reason: string };

function isoIn(minutes: number): string {
  return new Date(Date.now() + minutes * 60 * 1000).toISOString();
}

export async function POST(req: Request): Promise<NextResponse> {
  // Audit guard (Dec 22): cross-site 403, body over 256 KB 413.
  // Same-origin behaviour unchanged: no/invalid body still defaults.
  const guarded = await guardMutatingJson(req);
  if (!guarded.ok) return guarded.response;
  let model = LIVE_MODEL;
  const body = guarded.body as { model?: unknown } | null | undefined;
  if (body && typeof body.model === "string" && body.model) model = body.model;
  if (!ALLOWED_LIVE_MODELS.has(model)) {
    return NextResponse.json(
      { error: "model_not_allowed", reason: "model_not_allowed" },
      { status: 400 },
    );
  }
  // Rate limit (Dec 25): counted after guard + model allowlist,
  // before minting — a blocked caller never reaches upstream.
  const rate = tokenRateLimiter.attempt(clientKey(req));
  if (!rate.allowed) return rateLimitedResponse(rate);
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "not_configured", reason: "voice_key_missing" },
      { status: 503, headers: rateLimitHeaders(rate) },
    );
  }
  let upstream: Response;
  try {
    upstream = await fetch(AUTH_TOKENS_URL, {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        uses: 1,
        expireTime: isoIn(30),
        newSessionExpireTime: isoIn(1),
        // See the header comment: the wire field is
        // bidiGenerateContentSetup, and fieldMask locks only the model
        // + audio modality so the connection's own system instruction,
        // tools and session resumption still apply.
        fieldMask: "model,generationConfig.responseModalities",
        bidiGenerateContentSetup: {
          model: `models/${model}`,
          generationConfig: {
            responseModalities: ["AUDIO"],
          },
        },
      }),
    });
  } catch {
    return NextResponse.json(
      { error: "token_unavailable", reason: "upstream_unreachable" },
      { status: 502 },
    );
  }
  if (!upstream.ok) {
    if (upstream.status === 429) {
      return NextResponse.json(
        { error: "rate_limited", reason: "free_tier_unavailable" },
        { status: 429 },
      );
    }
    return NextResponse.json(
      {
        error: "token_unavailable",
        reason: "upstream_error",
        upstreamStatus: upstream.status,
      },
      { status: 502 },
    );
  }
  let data: unknown;
  try {
    data = await upstream.json();
  } catch {
    return NextResponse.json(
      { error: "token_unavailable", reason: "bad_upstream_response" },
      { status: 502 },
    );
  }
  const name =
    data && typeof data === "object" && "name" in data
      ? (data as { name?: unknown }).name
      : undefined;
  if (typeof name !== "string" || !name) {
    return NextResponse.json(
      { error: "token_unavailable", reason: "bad_upstream_response" },
      { status: 502 },
    );
  }
  const result: TokenResult = { ok: true, token: name };
  return NextResponse.json(
    { token: result.token, model },
    { headers: rateLimitHeaders(rate) },
  );
}

/** Lightweight configured check — mints no token, calls no upstream. */
export async function GET(): Promise<NextResponse> {
  // Dynamic API: keeps this GET dynamic (never prerendered) under
  // `cacheComponents` — the value must reflect the live env, not the
  // build-time env.
  await headers();
  return NextResponse.json({ configured: Boolean(process.env.GEMINI_API_KEY) });
}
