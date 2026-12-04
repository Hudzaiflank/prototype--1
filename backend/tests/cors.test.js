import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";
import { getFrontendUrls } from "../src/config/env.js";

test("production CORS excludes localhost even when configured", () => {
  const origins = getFrontendUrls(
    "production",
    "https://piscall.com,http://localhost:5173,https://dev.localhost,http://127.0.0.1:3000",
  );

  assert.ok(origins.includes("https://piscall.com"));
  assert.ok(!origins.includes("http://localhost:5173"));
  assert.ok(!origins.includes("https://dev.localhost"));
  assert.ok(!origins.includes("http://127.0.0.1:3000"));
});

test("production CORS excludes stale defaults and non-HTTPS configuration", () => {
  const origins = getFrontendUrls(
    "production",
    "https://piscall.com,http://insecure.example",
  );

  assert.deepEqual(origins, ["https://piscall.com"]);
  assert.ok(!origins.includes("https://prototype--1.pages.dev"));
  assert.ok(!origins.includes("https://phillyogo-frontend.pages.dev"));
  assert.ok(!origins.includes("https://www.piscall.com"));
});

test("production CORS allows an explicitly configured HTTPS origin", () => {
  const origins = getFrontendUrls(
    "production",
    "https://piscall.com,https://school.example",
  );

  assert.ok(origins.includes("https://school.example"));
});

test("development CORS allows the local frontend", () => {
  assert.ok(getFrontendUrls("development", "").includes("http://localhost:5173"));
});

test("allows piscall.com CORS preflight requests", async () => {
  const response = await request(createApp())
    .options("/api/v1/auth/login")
    .set("Origin", "https://piscall.com")
    .set("Access-Control-Request-Method", "POST")
    .set("Access-Control-Request-Headers", "content-type");

  assert.equal(response.status, 204);
  assert.equal(
    response.headers["access-control-allow-origin"],
    "https://piscall.com",
  );
});

test("rejects an origin that is not allowed", async () => {
  const response = await request(createApp())
    .get("/health")
    .set("Origin", "https://invalid.example");

  assert.equal(
    response.headers["access-control-allow-origin"],
    undefined,
  );
});
