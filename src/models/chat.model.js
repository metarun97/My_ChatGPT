const mongoose = require("mongoose");


/* Schema created */
const chatSchema = new mongoose.Schema({
 user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "user",
  required: true,
 },

 title: {
  type: String,
  required: true,
 },

 lastActivity: {
  type: Date,
  default: Date.now,
 }

}, { timestamps: true });


/* Model created */
const chatModel = mongoose.model("chat", chatSchema);

module.exports = chatModel;

