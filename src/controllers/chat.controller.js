const chatModel = require("../models/chat.model");
const jwt = require("jsonwebtoken");


/**
@name createChat
@description expects title in req.body
@access private
 */
const createChat = async (req, res) => {

 const { title } = req.body;
 const user = req.user;

 try {
  const chat = await chatModel.create({
   user: user._id,
   title,
  })

  res.status(201).json({
   message: "Chat created successfully!",
   chat: {
    _id: chat._id,
    title: chat.title,
    lastActivity: chat.lastActivity,
    user: chat.user,
   }
  })
 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in chat creation!",
  })
 }
}


module.exports = { createChat };
