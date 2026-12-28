const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const chatRoutes = require("./routes/chat.routes");

/* Server created */
const app = express();

/* Middleware to read cookies of the server */
app.use(cookieParser());

/* Middleware to read req.body data */
app.use(express.json());

/* Auth router with prefix */
app.use("/api/auth",authRoutes);

/* Auth router with prefix */
app.use("/api/chat",chatRoutes);

module.exports = app;
