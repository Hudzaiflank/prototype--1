import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../src/config/database.js";
import {
  getAuthLoginAttemptCount,
  incrementAuthLoginAttempt,
} from "../src/repositories/authLoginLimit.repository.js";

test("persistent auth attempt counters hash their identifiers and use atomic upsert", async (t) => {
  const calls = [];
  t.mock.method(pool, "execute", async (sql, values) => {
    calls.push({ sql, values });
    if (sql.startsWith("SELECT attempt_count"))
      return [[{ attempt_count: 4 }]];
    return [{ affectedRows: 1 }];
  });

  const count = await incrementAuthLoginAttempt(
    "account:teacher@example.com",
    30 * 60 * 1000,
  );

  assert.equal(count, 4);
  assert.match(calls[0].sql, /ON DUPLICATE KEY UPDATE/);
  assert.match(calls[0].sql, /attempt_count = IF\(window_started_at <= \?, 1/);
  assert.match(calls[0].values[0], /^[a-f0-9]{64}$/);
  assert.doesNotMatch(JSON.stringify(calls), /teacher@example\.com/);
});

test("progressive attempt lookup ignores expired account state", async (t) => {
  let executedSql;
  let boundKey;
  t.mock.method(pool, "execute", async (sql, values) => {
    executedSql = sql;
    boundKey = values[0];
    return [[{ attempt_count: 5 }]];
  });

  assert.equal(
    await getAuthLoginAttemptCount("account:teacher@example.com"),
    5,
  );
  assert.match(executedSql, /expires_at > CURRENT_TIMESTAMP/);
  assert.match(boundKey, /^[a-f0-9]{64}$/);
  assert.notEqual(boundKey, "account:teacher@example.com");
});
