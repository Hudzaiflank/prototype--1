import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import request from "supertest";
import publicRoutes from "../src/routes/public.routes.js";

test("room join allows 50 requests from one IP per minute and rejects the 51st", async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/v1/public", publicRoutes);
  app.use((error, _request, response, _next) =>
    response.status(error.statusCode ?? 500).json({
      success: false,
      error: { code: error.code },
    }),
  );
  const responses = [];

  for (let attempt = 0; attempt < 51; attempt += 1) {
    responses.push(
      await request(app)
        .post("/api/v1/public/rooms/join")
        .set("X-Real-IP", "198.51.100.230")
        .send({}),
    );
  }

  assert.equal(
    responses.slice(0, 50).filter(({ status }) => status === 400).length,
    50,
  );
  assert.equal(responses[50].status, 429);
});
