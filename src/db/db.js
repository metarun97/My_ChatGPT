const mongoose = require("mongoose");


/* MongoDB connection function setup  */
const connectToDB = async () => {
 try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Database Connected!");
 } catch (error) {
  console.log("MongoDB Connection Error!");
 }
}

module.exports = connectToDB;

