import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const signAccessToken = (payload) =>
  jwt.sign(payload, env.jwt.accessSecret, {
    algorithm: "HS256",
    expiresIn: env.jwt.accessExpiresIn,
  });
export const verifyAccessToken = (token) =>
  jwt.verify(token, env.jwt.accessSecret, { algorithms: ["HS256"] });
export const signRefreshToken = (payload) =>
  jwt.sign(payload, env.jwt.refreshSecret, {
    algorithm: "HS256",
    expiresIn: env.jwt.refreshExpiresIn,
  });
export const verifyRefreshToken = (token) =>
  jwt.verify(token, env.jwt.refreshSecret, { algorithms: ["HS256"] });
