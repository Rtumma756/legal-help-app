import type { NextConfig } from "next";

// Dec 22, 2026 audit hardening (Preview only, no logic change):
// security headers on every route. CSP notes:
// - script-src 'unsafe-inline' blob: — Next.js inline bootstrap + the
//   AudioWorklet processor blob used by Genie Live mic capture.
// - worker-src 'self' blob: — AudioWorklet runs as a worker from a blob.
// - connect-src https: wss: — Gemini Live websocket + Google APIs.
// - microphone=(self) — Genie Talk needs the mic on this origin only.
// - frame-ancestors 'none' — the app must never be framed (clickjacking).
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' blob:",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https: wss:",
  "media-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Dec 28, 2026: CORP noted missing Dec 27 (COOP already present).
  // connect-src deliberately NOT narrowed (needs Genie-origin UAT).
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  env: {
    // Preview/production data isolation (Dec 26, 2026): bake Vercel's
    // injected VERCEL_ENV into the client so localStorage keys are
    // namespaced per environment (lib/data-env.mjs). Empty outside
    // Vercel = ambiguous production build = storage fail-closed.
    NEXT_PUBLIC_DATA_ENV: process.env.VERCEL_ENV ?? "",
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      {
        // Dec 28, 2026 Preview round 6: the only API routes are the Genie
        // ephemeral-token/TTS quota routes — token and audio responses must
        // never be stored by a browser/shared cache (Exam/InvestEasy
        // precedent). Pages unchanged.
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
