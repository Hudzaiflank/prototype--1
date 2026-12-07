import { createHash } from "node:crypto";
import { pool } from "../config/database.js";

const cleanupThreshold = 1000;
let writesSinceCleanup = 0;

const hashKey = (key) =>
  createHash("sha256").update(key).digest("hex");

async function cleanupExpiredAttempts() {
  writesSinceCleanup += 1;
  if (writesSinceCleanup < cleanupThreshold) return;
  writesSinceCleanup = 0;
  await pool.execute(
    `DELETE FROM auth_login_limits
     WHERE expires_at <= CURRENT_TIMESTAMP
     ORDER BY expires_at LIMIT 1000`,
  );
}

export async function incrementAuthLoginAttempt(key, windowMs) {
  if (!Number.isSafeInteger(windowMs) || windowMs < 1000)
    throw new RangeError("Login attempt window must be at least one second");

  const keyHash = hashKey(key);
  const now = Date.now();
  const cutoff = new Date(now - windowMs);
  const expiresAt = new Date(now + windowMs);
  await pool.execute(
    `INSERT INTO auth_login_limits
       (key_hash, attempt_count, window_started_at, expires_at)
     VALUES (?, 1, CURRENT_TIMESTAMP, ?)
     ON DUPLICATE KEY UPDATE
       attempt_count = IF(window_started_at <= ?, 1, attempt_count + 1),
       window_started_at = IF(window_started_at <= ?, CURRENT_TIMESTAMP, window_started_at),
       expires_at = ?`,
    [keyHash, expiresAt, cutoff, cutoff, expiresAt],
  );
  const [rows] = await pool.execute(
    "SELECT attempt_count FROM auth_login_limits WHERE key_hash = ?",
    [keyHash],
  );
  if (!rows.length)
    throw new Error("Login attempt counter was not available after update");

  await cleanupExpiredAttempts();
  return Number(rows[0].attempt_count);
}

export async function getAuthLoginAttemptCount(key) {
  const [rows] = await pool.execute(
    `SELECT attempt_count FROM auth_login_limits
     WHERE key_hash = ? AND expires_at > CURRENT_TIMESTAMP`,
    [hashKey(key)],
  );
  return Number(rows[0]?.attempt_count ?? 0);
}

export async function clearAuthLoginAttempts(key) {
  await pool.execute("DELETE FROM auth_login_limits WHERE key_hash = ?", [
    hashKey(key),
  ]);
}
