require("dotenv").config();
const app = require("./src/app");
const connectToDB  = require('./src/db/db');


/* Database connection called */
connectToDB();

/* Server started */
app.listen(3000, () => {
 console.log("Server is running on Port: 3000");
})
