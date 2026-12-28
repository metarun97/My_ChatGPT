const mongoose = require("mongoose");


/* Connect database function */
const connectToDB = async () => {
 try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected Successfully!");
 } catch (error) {
  console.log("MongoDB connection error", error);
 }
}

module.exports = connectToDB;
