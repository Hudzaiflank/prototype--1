import { createHash } from "node:crypto";

const failedAttempts = new Map();
const stateLifetimeMs = 30 * 60 * 1000;
const initialDelayMs = 250;
const maxDelayMs = 8000;
let requestsSinceCleanup = 0;

function accountKey(email) {
  return createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest("hex");
}

function getDelay(failures) {
  if (failures < 5) return 0;
  return Math.min(initialDelayMs * 2 ** (failures - 5), maxDelayMs);
}

function cleanupExpiredAttempts(now) {
  requestsSinceCleanup += 1;
  if (requestsSinceCleanup < 100) return;
  requestsSinceCleanup = 0;
  for (const [key, entry] of failedAttempts) {
    if (entry.expiresAt <= now) failedAttempts.delete(key);
  }
}

export function progressiveLoginDelay(request, response, next) {
  const email = request.validated.body.email;
  const key = accountKey(email);
  const now = Date.now();
  cleanupExpiredAttempts(now);

  const entry = failedAttempts.get(key);
  const delayMs = entry?.expiresAt > now ? getDelay(entry.count) : 0;
  failedAttempts.set(key, {
    count: entry?.expiresAt > now ? entry.count + 1 : 1,
    expiresAt: now + stateLifetimeMs,
  });

  response.on("finish", () => {
    if (response.statusCode === 200) {
      failedAttempts.delete(key);
    }
  });

  if (delayMs > 0) {
    setTimeout(next, delayMs);
    return;
  }
  next();
}
