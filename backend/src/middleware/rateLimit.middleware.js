import { isIP } from "node:net";
import { incrementAuthLoginAttempt } from "../repositories/authLoginLimit.repository.js";

const requests = new Map();
let requestsSinceCleanup = 0;

export function getClientIp(request) {
  const realIp = request.get?.("x-real-ip") ?? request.headers?.["x-real-ip"];
  if (typeof realIp === "string" && isIP(realIp)) return realIp;
  return request.ip ?? request.socket?.remoteAddress ?? "unknown";
}

export function persistentRateLimit({
  limit = 60,
  windowMs = 60_000,
  keyGenerator,
} = {}) {
  return async (request, response, next) => {
    try {
      const identityKey = keyGenerator?.(request);
      const routeKey = `${request.method}:${request.baseUrl}${request.path}`;
      const key =
        identityKey ?? `${routeKey}:${getClientIp(request)}`;
      const attemptCount = await incrementAuthLoginAttempt(
        `rate-limit:${key}`,
        windowMs,
      );
      if (attemptCount > limit)
        return response.status(429).json({
          success: false,
          message: "Too many requests",
          error: { code: "RATE_LIMITED", details: {} },
        });
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

function cleanupExpiredRequests(now) {
  if (requests.size < 1000 && requestsSinceCleanup < 1000) return;
  requestsSinceCleanup = 0;
  for (const [key, entry] of requests) {
    if (entry.expiresAt <= now) requests.delete(key);
  }
}

export function rateLimit({
  limit = 60,
  windowMs = 60_000,
  keyGenerator,
} = {}) {
  return (request, response, next) => {
    const identityKey = keyGenerator?.(request);
    const routeKey = `${request.method}:${request.baseUrl}${request.path}`;
    const key =
      identityKey ??
      `${routeKey}:${getClientIp(request)}`;
    const now = Date.now();
    requestsSinceCleanup += 1;
    cleanupExpiredRequests(now);
    const entry = requests.get(key);
    if (!entry || now - entry.startedAt >= windowMs) {
      requests.set(key, {
        startedAt: now,
        expiresAt: now + windowMs,
        count: 1,
      });
      return next();
    }
    entry.count += 1;
    if (entry.count > limit)
      return response
        .status(429)
        .json({
          success: false,
          message: "Too many requests",
          error: { code: "RATE_LIMITED", details: {} },
        });
    next();
  };
}
