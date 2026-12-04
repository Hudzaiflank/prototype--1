import test from "node:test";
import assert from "node:assert/strict";
import { requireAuth } from "../src/middleware/auth.middleware.js";
import { signAccessToken } from "../src/utils/token.js";

const requestFor = (method, baseUrl, path) => ({
  headers: {
    authorization: `Bearer ${signAccessToken({
      userId: 1,
      role: "TEACHER",
      mustChangePassword: true,
    })}`,
  },
  method,
  baseUrl,
  path,
});

test("temporary-password tokens are blocked from normal protected routes", () => {
  let nextError;
  const request = requestFor("GET", "/api/v1/teachers", "/");

  requireAuth(request, null, (error) => {
    nextError = error;
  });

  assert.equal(nextError?.code, "PASSWORD_CHANGE_REQUIRED");
});

test("temporary-password tokens can access password change and logout", () => {
  for (const [method, path] of [
    ["GET", "/me"],
    ["PATCH", "/password"],
    ["POST", "/logout"],
  ]) {
    let nextError = "not called";
    const request = requestFor(method, "/api/v1/auth", path);

    requireAuth(request, null, (error) => {
      nextError = error;
    });

    assert.equal(nextError, undefined);
  }
});
