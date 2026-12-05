import { AppError } from "../utils/errors.js";
import { authenticateAccessToken } from "../services/auth.service.js";

export async function requireAuth(request, _response, next) {
  try {
    const authorization = request.headers.authorization;
    const token = authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];
    if (!token)
      throw new AppError("Authentication required", "AUTH_REQUIRED", 401);
    request.user = await authenticateAccessToken(token);
    const allowedDuringPasswordChange =
      request.baseUrl.endsWith("/auth") &&
      ((request.method === "GET" && request.path === "/me") ||
        (request.method === "PATCH" && request.path === "/password") ||
        (request.method === "POST" && request.path === "/logout"));
    if (
      request.user.mustChangePassword &&
      !allowedDuringPasswordChange
    )
      throw new AppError(
        "You must change your temporary password before continuing",
        "PASSWORD_CHANGE_REQUIRED",
        403,
      );
    return next();
  } catch (error) {
    return next(error);
  }
}
