const { Server, Socket } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const aiService = require("../services/ai.service");
const messageModel = require("../models/message.model");


/* Socketio setup function  */
function initSocketServer(httpServer) {

  const io = new Server(httpServer, {});

  /* Socket.io Middleware */
  io.use(async (socket, next) => {

    const cookies = cookie.parse(socket.handshake.headers?.cookie || "");

    if (!cookies.token) {
      next(new Error("Authentication error : No token provided!"));
    }

    try {

      const decodeed = jwt.verify(cookies.token, process.env.JWT_SECRET);

      const user = await userModel.findById(decodeed.id);

      socket.user = user;

      next();

    } catch (error) {

      next(new Error("Authentication error : Invalid token!"));

    }

  })

  io.on("connection", (socket) => {

    socket.on("ai-message", async (messagePayload) => {

      /* message to give ai */
      await messageModel.create({
        chat: messagePayload.chat,
        user: socket.user._id,
        content: messagePayload.content,
        role: "user",
      })

      /* Finding chat history */
      const chatHistory = (await messageModel.find({ chat: messagePayload.chat }).sort({ createdAt: -1 }).limit(20).lean()).reverse();

      /* Short term memory created */
      const response = await aiService.generateResponse(chatHistory.map(item => {
        return {
          role: item.role,
          parts: [{ text: item.content }]
        }
      }));

      /* Response that take from GEMINI */
      await messageModel.create({
        chat: messagePayload.chat,
        user: socket.user._id,
        content: response,
        role: "model",
      })

      socket.emit("ai-response", {
        content: response,
        chat: messagePayload.chat,
      })
    })
  })
}


module.exports = initSocketServer;
