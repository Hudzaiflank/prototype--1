import { authenticateAccessToken } from "../services/auth.service.js";

export function enforceSocketUserSession(socket, requiredRole) {
  socket.use((_packet, next) => {
    authenticateAccessToken(socket.handshake.auth?.token)
      .then((user) => {
        if (user.mustChangePassword || user.role !== requiredRole) {
          socket.disconnect(true);
          next(new Error("Socket authentication failed"));
          return;
        }
        socket.data.identity = { kind: requiredRole, user };
        next();
      })
      .catch(() => {
        socket.disconnect(true);
        next(new Error("Socket authentication failed"));
      });
  });
}
