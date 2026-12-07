import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { pool } from "../src/config/database.js";
import { requireAuth } from "../src/middleware/auth.middleware.js";
import { env } from "../src/config/env.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "../src/utils/token.js";

const activeTemporaryUser = {
  id: 1,
  school_id: 11,
  role: "TEACHER",
  must_change_password: 1,
  auth_version: 0,
  status: "ACTIVE",
  school_status: "ACTIVE",
};

const requestFor = (method, baseUrl, path, authVersion = 0) => ({
  headers: {
    authorization: `Bearer ${signAccessToken({
      userId: 1,
      role: "TEACHER",
      mustChangePassword: true,
      authVersion,
    })}`,
  },
  method,
  baseUrl,
  path,
});

test("temporary-password tokens are blocked from normal protected routes", async (t) => {
  t.mock.method(pool, "execute", async () => [
    [activeTemporaryUser],
    [],
  ]);
  let nextError;
  const request = requestFor("GET", "/api/v1/teachers", "/");
  const parsedToken =
    request.headers.authorization.match(/^Bearer\s+(\S+)$/i)?.[1];
  assert.ok(parsedToken);
  assert.doesNotThrow(() => verifyAccessToken(parsedToken));

  await requireAuth(request, null, (error) => {
    nextError = error;
  });

  assert.equal(nextError?.code, "PASSWORD_CHANGE_REQUIRED");
});

test("temporary-password tokens can access password change and logout", async (t) => {
  t.mock.method(pool, "execute", async () => [
    [activeTemporaryUser],
    [],
  ]);
  for (const [method, path] of [
    ["GET", "/me"],
    ["PATCH", "/password"],
    ["POST", "/logout"],
  ]) {
    let nextError = "not called";
    const request = requestFor(method, "/api/v1/auth", path);

    await requireAuth(request, null, (error) => {
      nextError = error;
    });

    assert.equal(nextError, undefined);
  }
});

test("tokens are rejected after the user's auth version changes", async (t) => {
  t.mock.method(pool, "execute", async () => [
    [{ ...activeTemporaryUser, must_change_password: 0, auth_version: 1 }],
    [],
  ]);
  let nextError;

  await requireAuth(
    requestFor("GET", "/api/v1/teachers", "/"),
    null,
    (error) => {
      nextError = error;
    },
  );

  assert.equal(nextError?.code, "INVALID_TOKEN");
});

test("inactive accounts cannot use existing access tokens", async (t) => {
  t.mock.method(pool, "execute", async () => [
    [{ ...activeTemporaryUser, status: "INACTIVE" }],
    [],
  ]);
  let nextError;

  await requireAuth(
    requestFor("GET", "/api/v1/teachers", "/"),
    null,
    (error) => {
      nextError = error;
    },
  );

  assert.equal(nextError?.code, "INVALID_TOKEN");
});

test("access tokens reject algorithms outside the configured allowlist", () => {
  const token = jwt.sign(
    { userId: 1, role: "TEACHER" },
    env.jwt.accessSecret,
    { algorithm: "HS512", expiresIn: "1h" },
  );

  assert.throws(() => verifyAccessToken(token));
});

test("access and refresh tokens require the configured issuer and audience", () => {
  const accessToken = signAccessToken({ userId: 1, role: "TEACHER" });
  const refreshToken = signRefreshToken({ userId: 1, role: "TEACHER" });

  assert.equal(verifyAccessToken(accessToken).iss, "https://api.piscall.com");
  assert.equal(verifyAccessToken(accessToken).aud, "https://piscall.com");
  assert.equal(verifyRefreshToken(refreshToken).iss, "https://api.piscall.com");
  assert.equal(verifyRefreshToken(refreshToken).aud, "https://piscall.com");

  const wrongIssuer = jwt.sign(
    { userId: 1, role: "TEACHER" },
    env.jwt.accessSecret,
    {
      algorithm: "HS256",
      issuer: "https://untrusted.example",
      audience: "https://piscall.com",
      expiresIn: "1h",
    },
  );
  const wrongAudience = jwt.sign(
    { userId: 1, role: "TEACHER" },
    env.jwt.refreshSecret,
    {
      algorithm: "HS256",
      issuer: "https://api.piscall.com",
      audience: "https://untrusted.example",
      expiresIn: "1h",
    },
  );

  assert.throws(() => verifyAccessToken(wrongIssuer));
  assert.throws(() => verifyRefreshToken(wrongAudience));
});
