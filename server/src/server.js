require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDB = require("./config/db");
const socketHandler = require("./socket");

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || "*", credentials: true } });
  app.set("io", io);
  socketHandler(io);
  server.listen(PORT, () => console.log(`🚀 FlowForge API on :${PORT}`));
})();
