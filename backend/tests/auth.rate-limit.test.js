import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../src/config/database.js";
import { progressiveLoginDelay } from "../src/middleware/loginProtection.middleware.js";
import {
  persistentRateLimit,
  rateLimit,
} from "../src/middleware/rateLimit.middleware.js";

function loginRequest(email) {
  return { validated: { body: { email } } };
}

function mockResponse() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.payload = payload;
      return this;
    },
  };
}

test("progressive login delay reads shared database failure count", async (t) => {
  let executedSql;
  t.mock.method(pool, "execute", async (sql) => {
    executedSql = sql;
    return [[{ attempt_count: 5 }]];
  });
  let nextCalledAt;
  const startedAt = Date.now();
  await progressiveLoginDelay(loginRequest("teacher@example.com"), null, () => {
    nextCalledAt = Date.now();
  });
  await new Promise((resolve) => setTimeout(resolve, 300));

  assert.match(executedSql, /expires_at > CURRENT_TIMESTAMP/);
  assert.ok(nextCalledAt - startedAt >= 200);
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

test("persistent login limit returns 429 after the shared counter exceeds limit", async (t) => {
  let attemptCount = 0;
  t.mock.method(pool, "execute", async (sql) => {
    if (sql.startsWith("SELECT attempt_count"))
      return [[{ attempt_count: ++attemptCount }]];
    return [{ affectedRows: 1 }];
  });
  const limiter = persistentRateLimit({ limit: 1, windowMs: 60_000 });
  const request = {
    method: "POST",
    baseUrl: "/api/v1/auth",
    path: "/login",
    headers: { "x-real-ip": "198.51.100.20" },
  };
  const invoke = async () => {
    let nextCalled = false;
    const response = mockResponse();
    await limiter(request, response, () => {
      nextCalled = true;
    });
    return { statusCode: response.statusCode, nextCalled };
  };

  assert.deepEqual(await invoke(), { statusCode: 200, nextCalled: true });
  assert.deepEqual(await invoke(), { statusCode: 429, nextCalled: false });
});

test("persistent login limit forwards database failures instead of failing open", async (t) => {
  const databaseError = new Error("database unavailable");
  t.mock.method(pool, "execute", async () => {
    throw databaseError;
  });
  let nextError;
  const limiter = persistentRateLimit({ limit: 30 });

  await limiter(
    {
      method: "POST",
      baseUrl: "/api/v1/auth",
      path: "/login",
      headers: { "x-real-ip": "198.51.100.21" },
    },
    mockResponse(),
    (error) => {
      nextError = error;
    },
  );

  assert.equal(nextError, databaseError);
});
