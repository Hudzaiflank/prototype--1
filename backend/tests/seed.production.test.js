import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const seedScript = fileURLToPath(
  new URL("../src/scripts/seed.js", import.meta.url),
);

test("database seeding is refused in production", () => {
  const result = spawnSync(process.execPath, [seedScript], {
    encoding: "utf8",
    env: { ...process.env, NODE_ENV: "production" },
  });

  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /Database seeding is disabled when NODE_ENV=production/);
});
