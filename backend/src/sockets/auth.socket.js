import { authenticateAccessToken } from "../services/auth.service.js";
import { findParticipantBySession } from "../repositories/room.repository.js";
import { enforceSocketUserSession } from "./socketSessionAuth.js";

export function registerSocketAuth(namespace) {
  namespace.use(async (socket, next) => {
    try {
      const { token, participantSessionId, gameSessionId } =
        socket.handshake.auth ?? {};
      if (token) {
        const user = await authenticateAccessToken(token);
        if (user.mustChangePassword)
          return next(new Error("Password change required"));
        if (user.role !== "TEACHER")
          return next(new Error("Teacher socket authorization required"));
        socket.data.identity = {
          kind: "TEACHER",
          user,
        };
        enforceSocketUserSession(socket, "TEACHER");
        return next();
      }
      if (!participantSessionId || !gameSessionId)
        return next(new Error("Socket authentication required"));
      const participant = await findParticipantBySession(
        gameSessionId,
        participantSessionId,
      );
      if (!participant) return next(new Error("Participant session not found"));
      socket.data.identity = { kind: "STUDENT", participant };
      next();
    } catch {
      next(new Error("Socket authentication failed"));
    }
  });
}
