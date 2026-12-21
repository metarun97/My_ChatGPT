const mongoose = require("mongoose");


/* Schema created */
const userSchema = new mongoose.Schema({
 email: {
  type: String,
  required: true,
  unique: true,
 },

 fullName: {
  firstName: { type: String, requred: true },
  lastName: { type: String, requred: true },
 },

 password: {
  type: String,
  required: true,
 }
}, { timestamps: true });


/* Model created */
const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
