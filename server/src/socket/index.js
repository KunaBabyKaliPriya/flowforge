const { verifyAccess } = require("../utils/jwt");

module.exports = (io) => {
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("No token"));
      socket.user = verifyAccess(token);
      next();
    } catch { next(new Error("Auth error")); }
  });

  io.on("connection", (socket) => {
    socket.join(`user:${socket.user.id}`);
    socket.on("project:join", (id) => socket.join(`project:${id}`));
    socket.on("project:leave", (id) => socket.leave(`project:${id}`));
    socket.on("task:join", (id) => socket.join(`task:${id}`));
    socket.on("typing", ({ taskId }) => socket.to(`task:${taskId}`).emit("typing", { userId: socket.user.id, name: socket.user.name }));
  });
};
