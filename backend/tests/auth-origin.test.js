import test from "node:test";
import assert from "node:assert/strict";
import { requireAllowedAuthOrigin } from "../src/middleware/authOrigin.middleware.js";
import { env } from "../src/config/env.js";

function runOrigin(origin) {
  let nextError;
  const request = { get: () => origin };
  requireAllowedAuthOrigin(request, null, (error) => {
    nextError = error;
  });
  return nextError;
}

test("refresh origin guard accepts configured origins and non-browser clients", () => {
  assert.equal(runOrigin(env.frontendUrls[0]), undefined);
  assert.equal(runOrigin(undefined), undefined);
});

test("refresh origin guard rejects untrusted browser origins", () => {
  assert.equal(runOrigin("https://untrusted.example")?.code, "ORIGIN_NOT_ALLOWED");
});
