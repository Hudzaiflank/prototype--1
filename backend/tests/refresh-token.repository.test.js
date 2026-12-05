import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../src/config/database.js";
import { revokeRefreshToken } from "../src/repositories/user.repository.js";

test("refresh-token rotation consumes only an unrevoked, unexpired token", async (t) => {
  let executedSql;
  t.mock.method(pool, "execute", async (sql) => {
    executedSql = sql;
    return [{ affectedRows: 0 }];
  });

  assert.equal(await revokeRefreshToken(7), false);
  assert.match(executedSql, /revoked_at IS NULL AND expires_at > NOW\(\)/);
});

test("refresh-token rotation reports successful single-use consumption", async (t) => {
  t.mock.method(pool, "execute", async () => [{ affectedRows: 1 }]);

  assert.equal(await revokeRefreshToken(8), true);
});
