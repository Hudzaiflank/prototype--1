import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../src/config/database.js";
import {
  revokeLegacyRefreshTokens,
  revokeRefreshToken,
  updatePassword,
} from "../src/repositories/user.repository.js";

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

test("legacy bcrypt refresh hashes are revoked together", async (t) => {
  let executedSql;
  let executedValues;
  t.mock.method(pool, "execute", async (sql, values) => {
    executedSql = sql;
    executedValues = values;
    return [{ affectedRows: 2 }, []];
  });

  assert.equal(await revokeLegacyRefreshTokens(9), true);
  assert.match(executedSql, /token_hash LIKE \?/);
  assert.deepEqual(executedValues, [9, "$2%"]);
});

test("changing a password increments auth version and revokes refresh tokens", async (t) => {
  const statements = [];
  const connection = {
    async beginTransaction() {
      statements.push("BEGIN");
    },
    async execute(sql) {
      statements.push(sql);
      return [{ affectedRows: 1 }, []];
    },
    async commit() {
      statements.push("COMMIT");
    },
    async rollback() {
      statements.push("ROLLBACK");
    },
    release() {},
  };
  t.mock.method(pool, "getConnection", async () => connection);

  assert.equal(await updatePassword(5, "new-password-hash"), true);
  assert.match(statements[1], /auth_version = auth_version \+ 1/);
  assert.match(statements[2], /UPDATE refresh_tokens SET revoked_at/);
  assert.equal(statements.at(-1), "COMMIT");
});
