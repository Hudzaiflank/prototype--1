import { comparePassword, hashPassword } from "../utils/password.js";
import { AppError } from "../utils/errors.js";
import {
  clearAuthLoginAttempts,
  incrementAuthLoginAttempt,
} from "../repositories/authLoginLimit.repository.js";
import {
  findUserByEmail,
  findAuthUserById,
  findUserById,
  findValidRefreshTokens,
  invalidateUserSessions,
  revokeRefreshToken,
  storeRefreshToken,
  updateLastLogin,
  updatePassword,
} from "../repositories/user.repository.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "../utils/token.js";

const normalizeEmail = (email) => email.trim().toLowerCase();

const publicUser = (user) => ({
  id: user.id,
  role: user.role,
  fullName: user.full_name,
  email: user.email,
  mustChangePassword: Boolean(user.must_change_password),
  school: user.school_id
    ? { id: user.school_id, name: user.school_name, level: user.school_level }
    : null,
});

const tokenPayload = (user) => ({
  userId: user.id,
  role: user.role,
  schoolId: user.school_id,
  mustChangePassword: Boolean(user.must_change_password),
  authVersion: Number(user.auth_version ?? 0),
});

async function issueTokens(user) {
  const accessToken = signAccessToken(tokenPayload(user));
  const refreshToken = signRefreshToken(tokenPayload(user));
  const refreshPayload = verifyRefreshToken(refreshToken);
  await storeRefreshToken(
    user.id,
    await hashPassword(refreshToken),
    new Date(refreshPayload.exp * 1000),
  );
  return { accessToken, refreshToken };
}

export async function login(email, password) {
  const normalizedEmail = normalizeEmail(email);
  const user = await findUserByEmail(normalizedEmail);
  if (
    !user ||
    user.status !== "ACTIVE" ||
    !(await comparePassword(password, user.password_hash))
  ) {
    await incrementAuthLoginAttempt(
      `account:${normalizedEmail}`,
      30 * 60 * 1000,
    );
    throw new AppError("Invalid email or password", "INVALID_CREDENTIALS", 401);
  }
  if (user.school_id && user.school_status !== "ACTIVE")
    throw new AppError("School is inactive", "SCHOOL_INACTIVE", 403);
  await updateLastLogin(user.id);
  const tokens = await issueTokens(user);
  await clearAuthLoginAttempts(`account:${normalizedEmail}`);
  return { ...tokens, user: publicUser(user) };
}

export async function authenticateAccessToken(token) {
  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch {
    throw new AppError("Invalid access token", "INVALID_TOKEN", 401);
  }
  const userId = Number(payload.userId);
  if (!Number.isSafeInteger(userId) || userId < 1)
    throw new AppError("Invalid access token", "INVALID_TOKEN", 401);

  const user = await findAuthUserById(userId);
  if (
    !user ||
    user.status !== "ACTIVE" ||
    (user.school_id && user.school_status !== "ACTIVE") ||
    Number(payload.authVersion ?? 0) !== Number(user.auth_version)
  )
    throw new AppError("Invalid access token", "INVALID_TOKEN", 401);

  return {
    userId: user.id,
    role: user.role,
    schoolId: user.school_id,
    mustChangePassword: Boolean(user.must_change_password),
    authVersion: Number(user.auth_version),
  };
}

export async function refresh(refreshToken) {
  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError("Invalid refresh token", "INVALID_REFRESH_TOKEN", 401);
  }
  const tokens = await findValidRefreshTokens(payload.userId);
  let storedToken;
  for (const candidate of tokens) {
    if (await comparePassword(refreshToken, candidate.token_hash)) {
      storedToken = candidate;
      break;
    }
  }
  if (!storedToken)
    throw new AppError("Invalid refresh token", "INVALID_REFRESH_TOKEN", 401);
  const user = await findUserById(payload.userId);
  if (!user || user.status !== "ACTIVE")
    throw new AppError("User is inactive", "USER_INACTIVE", 403);
  if (user.school_id && user.school_status !== "ACTIVE")
    throw new AppError("School is inactive", "SCHOOL_INACTIVE", 403);
  if (Number(payload.authVersion ?? 0) !== Number(user.auth_version))
    throw new AppError("Invalid refresh token", "INVALID_REFRESH_TOKEN", 401);
  if (!(await revokeRefreshToken(storedToken.id)))
    throw new AppError("Invalid refresh token", "INVALID_REFRESH_TOKEN", 401);
  return { ...(await issueTokens(user)), user: publicUser(user) };
}

export async function logout(userId) {
  if (!(await invalidateUserSessions(userId)))
    throw new AppError("User not found", "USER_NOT_FOUND", 404);
}

export async function getCurrentUser(userId) {
  const user = await findUserById(userId);
  if (!user || user.status !== "ACTIVE")
    throw new AppError("User not found", "USER_NOT_FOUND", 404);
  return publicUser(user);
}

export async function changePassword(userId, currentPassword, newPassword) {
  const user = await findUserById(userId);
  if (!user || !(await comparePassword(currentPassword, user.password_hash)))
    throw new AppError(
      "Current password is incorrect",
      "INVALID_PASSWORD",
      400,
    );
  if (!(await updatePassword(userId, await hashPassword(newPassword))))
    throw new AppError("User not found", "USER_NOT_FOUND", 404);
}
