// Streamed body cap (2026-12-26) source guard: api-guard imports
// next/server (not loadable under bare node), so the live 413 behaviour
// is proven against the built server in the round evidence; this test
// pins that the unbounded req.text() path cannot return.
import assert from "node:assert";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../lib/api-guard.ts", import.meta.url), "utf8");
assert.doesNotMatch(src, /await req\.text\(\)/);
assert.match(src, /req\.body\.getReader\(\)/);
assert.match(src, /total > MAX_JSON_BODY_BYTES/);
assert.match(src, /reader\.cancel\(\)/);
console.log("api-guard-stream OK");
