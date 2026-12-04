import { verifyAccessToken } from "../utils/token.js";
import { AppError } from "../utils/errors.js";

export function requireAuth(request, _response, next) {
  try {
    const token = request.headers.authorization?.replace("Bearer ", "");
    if (!token)
      throw new AppError("Authentication required", "AUTH_REQUIRED", 401);
    request.user = verifyAccessToken(token);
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
    next();
  } catch (error) {
    next(
      error instanceof AppError
        ? error
        : new AppError("Invalid access token", "INVALID_TOKEN", 401),
    );
  }
}
