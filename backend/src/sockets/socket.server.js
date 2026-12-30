const { Server, Socket } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const aiService = require("../services/ai.service");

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
    // console.log("user connected", socket.user);
    // console.log("Socket connection:", socket.id);

    socket.on("ai-message", async (messagePayload) => {
      console.log(messagePayload);

      const response = await aiService.generateResponse(messagePayload.content);

      socket.emit("ai-response", {
        content: response,
        chat: messagePayload.chat,
      })

    })
  })
}


module.exports = initSocketServer;
