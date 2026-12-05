import { env } from "../config/env.js";
import { AppError } from "../utils/errors.js";

export function requireAllowedAuthOrigin(request, _response, next) {
  const origin = request.get("origin");
  if (
    origin &&
    !env.frontendUrls.includes(origin.replace(/\/+$/, ""))
  ) {
    return next(
      new AppError("Request origin not allowed", "ORIGIN_NOT_ALLOWED", 403),
    );
  }
  return next();
}
