import { authenticateAccessToken } from "../services/auth.service.js";
import { ROLES } from "../constants/roles.js";
import { enforceSocketUserSession } from "./socketSessionAuth.js";

export function registerMonitorSocket(namespace) {
  namespace.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      const user = token ? await authenticateAccessToken(token) : null;
      if (user?.mustChangePassword)
        return next(new Error("Password change required"));
      if (user?.role !== ROLES.SUPER_ADMIN)
        return next(new Error("Super admin authorization required"));
      socket.data.identity = { kind: ROLES.SUPER_ADMIN, user };
      enforceSocketUserSession(socket, ROLES.SUPER_ADMIN);
      next();
    } catch {
      next(new Error("Socket authentication failed"));
    }
  });
}