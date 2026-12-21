const express = require("express");
const cookieParser = require("cookie-parser");


/* Routes data */
const authRoutes = require("./routes/auth.routes");
const chatRoutes = require("./routes/chat.routes");

/* Server created */
const app = express();

/* Middleware used to read req.body data */
app.use(express.json());

/* Middleware used to read cookies data from browser */
app.use(cookieParser());

/* Prefix for auth routes */
app.use("/api/auth", authRoutes);

/* Prefix for chat routes */
app.use("/api/chat", chatRoutes);

module.exports = app;
