import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const issuer = "https://api.piscall.com";
const audience = "https://piscall.com";

export const signAccessToken = (payload) =>
  jwt.sign(payload, env.jwt.accessSecret, {
    algorithm: "HS256",
    issuer,
    audience,
    expiresIn: env.jwt.accessExpiresIn,
  });
export const verifyAccessToken = (token) =>
  jwt.verify(token, env.jwt.accessSecret, {
    algorithms: ["HS256"],
    issuer,
    audience,
  });
export const signRefreshToken = (payload) =>
  jwt.sign(payload, env.jwt.refreshSecret, {
    algorithm: "HS256",
    jwtid: randomUUID(),
    issuer,
    audience,
    expiresIn: env.jwt.refreshExpiresIn,
  });
export const verifyRefreshToken = (token) =>
  jwt.verify(token, env.jwt.refreshSecret, {
    algorithms: ["HS256"],
    issuer,
    audience,
  });
