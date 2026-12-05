import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { progressiveLoginDelay } from "../src/middleware/loginProtection.middleware.js";
import { rateLimit } from "../src/middleware/rateLimit.middleware.js";

function loginRequest(email) {
  return { validated: { body: { email } } };
}

function responseWithFinish(statusCode) {
  let finish;
  return {
    statusCode,
    on(event, callback) {
      if (event === "finish") finish = callback;
    },
    finish() {
      finish?.();
    },
  };
}

async function runLoginProtection(email, statusCode) {
  const response = responseWithFinish(statusCode);
  await new Promise((resolve) =>
    progressiveLoginDelay(loginRequest(email), response, resolve),
  );
  response.finish();
}

test("repeated failed logins incur delay, and successful login clears it", async () => {
  const email = `${randomUUID()}@example.com`;
  for (let attempt = 0; attempt < 5; attempt += 1)
    await runLoginProtection(email, 401);

  const delayedStart = Date.now();
  await runLoginProtection(email, 200);
  assert.ok(Date.now() - delayedStart >= 200);

  const nextAttemptStart = Date.now();
  await runLoginProtection(email, 401);
  assert.ok(Date.now() - nextAttemptStart < 200);
});

test("login IP limits use the reverse proxy client address", () => {
  const limiter = rateLimit({ limit: 1, windowMs: 60_000 });
  const makeRequest = (realIp) => ({
    method: "POST",
    baseUrl: "/api/v1/auth",
    path: "/login",
    headers: { "x-real-ip": realIp },
  });
  const invoke = (request) => {
    let statusCode = 200;
    let nextCalled = false;
    const response = {
      status(code) {
        statusCode = code;
        return this;
      },
      json() {
        return this;
      },
    };
    limiter(request, response, () => {
      nextCalled = true;
    });
    return { statusCode, nextCalled };
  };

  assert.deepEqual(invoke(makeRequest("198.51.100.10")), {
    statusCode: 200,
    nextCalled: true,
  });
  assert.deepEqual(invoke(makeRequest("198.51.100.10")), {
    statusCode: 429,
    nextCalled: false,
  });
  assert.deepEqual(invoke(makeRequest("198.51.100.11")), {
    statusCode: 200,
    nextCalled: true,
  });
});
