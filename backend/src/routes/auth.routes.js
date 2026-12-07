import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validation.middleware.js";
import {
  changePassword,
  login,
  logout,
  me,
  refresh,
} from "../controllers/auth.controller.js";
import { loginSchema, passwordSchema } from "../validators/auth.validator.js";
import { allowRoles } from "../middleware/role.middleware.js";
import { ROLES } from "../constants/roles.js";
import { persistentRateLimit, rateLimit } from "../middleware/rateLimit.middleware.js";
import { progressiveLoginDelay } from "../middleware/loginProtection.middleware.js";
import { requireAllowedAuthOrigin } from "../middleware/authOrigin.middleware.js";

const router = Router();
router.post(
  "/login",
  persistentRateLimit({ limit: 30, windowMs: 15 * 60 * 1000 }),
  validate(loginSchema),
  progressiveLoginDelay,
  login,
);
router.post(
  "/refresh",
  requireAllowedAuthOrigin,
  rateLimit(),
  refresh,
);
router.post("/logout", requireAuth, logout);
router.get("/me", requireAuth, me);
router.patch(
  "/password",
  requireAuth,
  allowRoles(ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.TEACHER),
  validate(passwordSchema),
  changePassword,
);
export default router;
