import test from "node:test";
import assert from "node:assert/strict";
import { generateTemporaryPassword } from "../src/utils/temporaryPassword.js";

test("temporary passwords are high-entropy URL-safe values", () => {
  const passwords = new Set(
    Array.from({ length: 20 }, () => generateTemporaryPassword()),
  );

  assert.equal(passwords.size, 20);
  for (const password of passwords) {
    assert.match(password, /^[A-Za-z0-9_-]{32}$/);
  }
});
