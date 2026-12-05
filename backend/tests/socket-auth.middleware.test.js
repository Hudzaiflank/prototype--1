import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../src/config/database.js";
import { enforceSocketUserSession } from "../src/sockets/socketSessionAuth.js";
import { signAccessToken } from "../src/utils/token.js";

test("socket packets disconnect after the account auth version changes", async (t) => {
  t.mock.method(pool, "execute", async () => [
    [
      {
        id: 1,
        school_id: 2,
        role: "TEACHER",
        must_change_password: 0,
        auth_version: 1,
        status: "ACTIVE",
        school_status: "ACTIVE",
      },
    ],
    [],
  ]);
  let packetMiddleware;
  let disconnected = false;
  const socket = {
    handshake: {
      auth: {
        token: signAccessToken({
          userId: 1,
          role: "TEACHER",
          authVersion: 0,
        }),
      },
    },
    data: {},
    use(handler) {
      packetMiddleware = handler;
    },
    disconnect(force) {
      disconnected = force;
    },
  };
  enforceSocketUserSession(socket, "TEACHER");

  const error = await new Promise((resolve) =>
    packetMiddleware([], resolve),
  );

  assert.equal(disconnected, true);
  assert.equal(error.message, "Socket authentication failed");
});
