import test from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../src/config/database.js";
import * as authService from "../src/services/auth.service.js";
import { env } from "../src/config/env.js";
import { hashPassword } from "../src/utils/password.js";
import { signRefreshToken } from "../src/utils/token.js";

test("login failures do not distinguish unknown accounts from wrong passwords", async (t) => {
  const knownPasswordHash = await hashPassword("known-correct-password");
  const comparedHashes = [];
  const compare = bcrypt.compare.bind(bcrypt);
  t.mock.method(bcrypt, "compare", async (password, passwordHash) => {
    comparedHashes.push(passwordHash);
    return compare(password, passwordHash);
  });
  const user = {
    id: 1,
    school_id: null,
    role: "TEACHER",
    full_name: "Test Teacher",
    email: "known@example.test",
    password_hash: knownPasswordHash,
    must_change_password: 0,
    auth_version: 0,
    status: "ACTIVE",
    school_status: null,
  };

  t.mock.method(pool, "execute", async (sql, values) => {
    if (sql.includes("WHERE u.email = ?")) {
      return [values[0] === user.email ? [user] : [], []];
    }
    if (sql.includes("INSERT INTO auth_login_limits")) {
      return [{ affectedRows: 1 }, []];
    }
    if (sql.includes("SELECT attempt_count FROM auth_login_limits")) {
      return [[{ attempt_count: 1 }], []];
    }
    throw new Error(`Unexpected SQL in login test: ${sql}`);
  });

  const errors = [];
  for (const email of ["missing@example.test", user.email]) {
    await assert.rejects(
      authService.login(email, "wrong-password"),
      (error) => {
        errors.push({
          code: error.code,
          message: error.message,
          statusCode: error.statusCode,
        });
        return true;
      },
    );
  }

  assert.deepEqual(errors[0], errors[1]);
  assert.deepEqual(errors[0], {
    code: "INVALID_CREDENTIALS",
    message: "Invalid email or password",
    statusCode: 401,
  });
  assert.equal(comparedHashes.length, 2);
  assert.notEqual(comparedHashes[0], knownPasswordHash);
  assert.equal(comparedHashes[1], knownPasswordHash);
});

test("expired refresh tokens are rejected", async () => {
  const token = jwt.sign(
    { userId: 1, authVersion: 0 },
    env.jwt.refreshSecret,
    {
      algorithm: "HS256",
      issuer: "https://api.piscall.com",
      audience: "https://piscall.com",
      expiresIn: -1,
    },
  );

  await assert.rejects(authService.refresh(token), {
    code: "INVALID_REFRESH_TOKEN",
    statusCode: 401,
  });
});

test("a rotated refresh token cannot be reused", async (t) => {
  const oldToken = signRefreshToken({
    userId: 1,
    role: "TEACHER",
    schoolId: null,
    authVersion: 0,
  });
  const legacyTokenHash = await hashPassword(oldToken);
  const tokens = [
    {
      id: 1,
      token_hash: legacyTokenHash,
      expires_at: new Date(Date.now() + 60_000),
    },
    {
      id: 2,
      token_hash: await hashPassword(oldToken),
      expires_at: new Date(Date.now() + 60_000),
    },
  ];
  const user = {
    id: 1,
    school_id: null,
    role: "TEACHER",
    full_name: "Test Teacher",
    email: "teacher@example.test",
    password_hash: "unused",
    must_change_password: 0,
    auth_version: 0,
    status: "ACTIVE",
    school_status: null,
  };
  let nextId = 3;

  t.mock.method(pool, "execute", async (sql, values) => {
    if (sql.includes("token_hash LIKE ?")) {
      const activeLegacyTokens = tokens.filter(
        (token) => !token.revoked && token.token_hash.startsWith("$2"),
      );
      for (const token of activeLegacyTokens) token.revoked = true;
      return [{ affectedRows: activeLegacyTokens.length }, []];
    }
    if (sql.startsWith("UPDATE refresh_tokens SET revoked_at")) {
      const token = tokens.find((candidate) => candidate.id === values[0]);
      if (!token || token.revoked) return [{ affectedRows: 0 }, []];
      token.revoked = true;
      return [{ affectedRows: 1 }, []];
    }
    if (
      sql.includes("FROM refresh_tokens") &&
      sql.includes("revoked_at IS NULL")
    ) {
      return [tokens.filter((token) => !token.revoked), []];
    }
    if (sql.includes("WHERE u.id = ? LIMIT 1")) {
      return [[user], []];
    }
    if (sql.startsWith("INSERT INTO refresh_tokens")) {
      tokens.push({
        id: nextId++,
        token_hash: values[1],
        expires_at: values[2],
      });
      return [{ affectedRows: 1 }, []];
    }
    throw new Error(`Unexpected SQL in refresh test: ${sql}`);
  });

  const rotated = await authService.refresh(oldToken);
  assert.notEqual(rotated.refreshToken, oldToken);
  assert.equal(tokens[0].revoked, true);
  assert.equal(tokens[1].revoked, true);
  assert.equal(tokens.length, 3);
  assert.match(tokens[2].token_hash, /^[a-f0-9]{64}$/);
  await assert.rejects(authService.refresh(oldToken), {
    code: "INVALID_REFRESH_TOKEN",
    statusCode: 401,
  });
});
