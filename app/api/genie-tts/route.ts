import { NextResponse } from "next/server";
import { guardMutatingJson, rateLimitedResponse } from "../../../lib/api-guard";
import { clientKey, rateLimitHeaders, ttsRateLimiter } from "../../../lib/rate-limit";

/**
 * POST /api/genie-tts — cloud voice for Genie Hear reply / Talk replies
 * when the device has NO native English voice for the reply.
 *
 * Gemini TTS via the Interactions API, model gemini-3.8-flash-tts.
 * English only. The key lives ONLY in the server env var
 * GEMINI_API_KEY — never sent to the browser, never logged, never
 * echoed. The browser gets back base64 raw PCM (audio/l16, 24 kHz
 * mono) and nothing else.
 *
 * Body: { text: string (speakable text, max 3000 chars), lang: "en" }
 * Voice is a timbre only — the model detects the input language
 * automatically (Kore is an arbitrary pick for English).
 *
 * No key -> clean 503 { error: "not_configured" }. In-app rate limit
 * (Dec 25, lib/rate-limit.ts): 30/min + 300/hour per IP, 1000/hour
 * per instance -> 429 { error: "rate_limited",
 * reason: "too_many_requests" } with Retry-After, before any upstream
 * call. Upstream 429 -> 429 { reason: "free_tier_unavailable" }.
 * Other upstream failures -> 502.
 * No stack traces, no key material, ever.
 *
 * Test hook (no production effect): GEMINI_API_BASE_URL overrides the
 * Google endpoint, so the Playwright suite can point the route at a
 * local stub and prove audio comes back and the key does not.
 *
 * NOTE: this app runs with `cacheComponents: true`, so the route does
 * NOT use `export const dynamic = "force-dynamic"` (rejected by the
 * compiler). POST handlers are dynamic by default.
 */

const TTS_MODEL = "gemini-3.8-flash-tts";
const SAMPLE_RATE = 24000;
const MAX_TEXT_CHARS = 3000;
const API_BASE =
  process.env.GEMINI_API_BASE_URL ?? "https://generativelanguage.googleapis.com";

const VOICE_FOR_LANG: Record<string, string> = {
  en: "Kore",
};

function findAudio(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const steps = (data as { steps?: unknown }).steps;
  if (!Array.isArray(steps)) return null;
  // Last model_output step wins (the docs' own jq does the same).
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i] as { type?: unknown; content?: unknown };
    if (step?.type !== "model_output" || !Array.isArray(step.content)) continue;
    for (let j = step.content.length - 1; j >= 0; j--) {
      const item = step.content[j] as { type?: unknown; data?: unknown };
      if (item?.type === "audio" && typeof item.data === "string" && item.data) {
        return item.data;
      }
    }
  }
  return null;
}

export async function POST(req: Request): Promise<NextResponse> {
  // Audit guard (Dec 22): cross-site 403, body over 256 KB 413.
  // Same-origin behaviour unchanged: invalid/empty JSON still 400 below.
  const guarded = await guardMutatingJson(req);
  if (!guarded.ok) return guarded.response;
  const body: unknown = guarded.body;
  if (body === undefined) {
    return NextResponse.json({ error: "bad_request", reason: "invalid_json" }, { status: 400 });
  }
  const text =
    body && typeof body === "object" && "text" in body
      ? (body as { text?: unknown }).text
      : undefined;
  const lang =
    body && typeof body === "object" && "lang" in body
      ? (body as { lang?: unknown }).lang
      : undefined;
  if (typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ error: "bad_request", reason: "text_required" }, { status: 400 });
  }
  if (typeof lang !== "string" || !VOICE_FOR_LANG[lang]) {
    return NextResponse.json({ error: "bad_request", reason: "lang_required" }, { status: 400 });
  }
  const speakable = text.trim().slice(0, MAX_TEXT_CHARS);
  // Rate limit (Dec 25): counted after guard + validation, before
  // the upstream TTS call — a blocked caller never reaches upstream.
  const rate = ttsRateLimiter.attempt(clientKey(req));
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
    upstream = await fetch(`${API_BASE}/v1beta/interactions`, {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: TTS_MODEL,
        input: [
          {
            type: "user_input",
            content: [
              {
                type: "text",
                text: speakable,
                annotations: [{ type: "speech_metadata", style: "friendly and clear" }],
              },
            ],
          },
        ],
        response_format: { type: "audio", mime_type: "audio/l16", sample_rate: SAMPLE_RATE },
        generation_config: { speech_config: [{ voice: VOICE_FOR_LANG[lang] }] },
      }),
    });
  } catch {
    return NextResponse.json(
      { error: "tts_unavailable", reason: "upstream_unreachable" },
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
      { error: "tts_unavailable", reason: "upstream_error" },
      { status: 502 },
    );
  }
  let data: unknown;
  try {
    data = await upstream.json();
  } catch {
    return NextResponse.json(
      { error: "tts_unavailable", reason: "no_audio" },
      { status: 502 },
    );
  }
  const audio = findAudio(data);
  if (!audio) {
    return NextResponse.json(
      { error: "tts_unavailable", reason: "no_audio" },
      { status: 502 },
    );
  }
  return NextResponse.json(
    {
      audio,
      mimeType: "audio/l16",
      sampleRate: SAMPLE_RATE,
    },
    { headers: rateLimitHeaders(rate) },
  );
}
