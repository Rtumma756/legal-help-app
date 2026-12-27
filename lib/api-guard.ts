import { NextResponse } from "next/server";
import { rateLimitHeaders, type RateLimitResult } from "./rate-limit";

/**
 * Dec 22, 2026 audit guard for mutating /api/* routes (genie-live-token,
 * genie-tts). Zero logic change for same-origin callers:
 * - Cross-site requests are refused 403 (CSRF / cross-origin abuse of the
 *   server-side Gemini key): Sec-Fetch-Site: cross-site, or an Origin
 *   header whose host differs from the request Host.
 * - JSON bodies over 256 KB are refused 413 before any parsing/upstream
 *   call. Real bodies here are tiny (a model name; <=3000 chars of text).
 * Requests with neither Origin nor Sec-Fetch-Site (non-browser clients)
 * are allowed through, matching prior behaviour.
 */

export const MAX_JSON_BODY_BYTES = 256 * 1024;

export function crossSiteResponse(req: Request): NextResponse | null {
  const secFetchSite = req.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite.toLowerCase() === "cross-site") {
    return NextResponse.json(
      { error: "forbidden", reason: "cross_site_request" },
      { status: 403 },
    );
  }
  const origin = req.headers.get("origin");
  if (origin) {
    const host =
      req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    let originHost: string | null = null;
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = null;
    }
    if (!originHost || (host && originHost !== host)) {
      return NextResponse.json(
        { error: "forbidden", reason: "cross_site_request" },
        { status: 403 },
      );
    }
  }
  return null;
}

function tooLarge(): NextResponse {
  return NextResponse.json(
    { error: "payload_too_large", reason: "body_over_256kb" },
    { status: 413 },
  );
}

export type JsonBodyResult =
  | { ok: true; body: unknown }
  | { ok: false; response: NextResponse };

/**
 * Read + parse a JSON body under the 256 KB cap.
 * - Oversized (declared or actual) -> 413.
 * - Empty or invalid JSON -> body: undefined (callers keep their
 *   existing handling: token route defaults, TTS route 400s).
 *   A literal JSON `null` stays null, exactly as req.json() gave.
 */
export async function readJsonBodyCapped(req: Request): Promise<JsonBodyResult> {
  const declared = Number(req.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > MAX_JSON_BODY_BYTES) {
    return { ok: false, response: tooLarge() };
  }
  // Streamed cap (Dec 26, 2026): a chunked body carries no declared
  // length, and req.text() buffered it whole before the size check —
  // the cap is now enforced while reading and the stream is cancelled
  // as soon as it is exceeded, so oversize is never fully buffered.
  let text = "";
  if (req.body) {
    const reader = req.body.getReader();
    const decoder = new TextDecoder();
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_JSON_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, response: tooLarge() };
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  }
  if (!text.trim()) return { ok: true, body: undefined };
  try {
    return { ok: true, body: JSON.parse(text) as unknown };
  } catch {
    return { ok: true, body: undefined };
  }
}

/** Combined guard: cross-site 403 first, then capped JSON body. */
export async function guardMutatingJson(req: Request): Promise<JsonBodyResult> {
  const blocked = crossSiteResponse(req);
  if (blocked) return { ok: false, response: blocked };
  return readJsonBodyCapped(req);
}

/**
 * Honest 429 for the in-app rate limiter (lib/rate-limit.ts).
 * reason "too_many_requests" is deliberately distinct from the
 * upstream free-tier 429 (reason "free_tier_unavailable").
 */
export function rateLimitedResponse(result: RateLimitResult): NextResponse {
  return NextResponse.json(
    {
      error: "rate_limited",
      reason: "too_many_requests",
      retryAfterSeconds: result.retryAfterSeconds,
    },
    { status: 429, headers: rateLimitHeaders(result) },
  );
}
