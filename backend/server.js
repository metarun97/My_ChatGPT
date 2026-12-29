require("dotenv").config();
const app = require("./src/app");
const connectToDB = require('./src/db/db');
const initSocketServer = require("./src/sockets/socket.server");
const httpServer = require("http").createServer(app);


/* Database connection called */
connectToDB();

initSocketServer(httpServer);

/* Server started */
httpServer.listen(3000, () => {
 console.log("Server is running on Port: 3000");
})
