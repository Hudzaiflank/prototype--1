import {
  getAuthLoginAttemptCount,
} from "../repositories/authLoginLimit.repository.js";

const stateLifetimeMs = 30 * 60 * 1000;
const initialDelayMs = 250;
const maxDelayMs = 8000;

function getDelay(failures) {
  if (failures < 5) return 0;
  return Math.min(initialDelayMs * 2 ** (failures - 5), maxDelayMs);
}

export async function progressiveLoginDelay(request, _response, next) {
  try {
    const email = request.validated.body.email.trim().toLowerCase();
    const failures = await getAuthLoginAttemptCount(`account:${email}`);
    const delayMs = getDelay(failures);
    if (delayMs > 0) return setTimeout(next, delayMs);
    return next();
  } catch (error) {
    return next(error);
  }
}
