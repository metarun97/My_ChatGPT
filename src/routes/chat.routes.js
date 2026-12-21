const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const chatController = require("../controllers/chat.controller");


/* Router created */
const router = express.Router();


/**
 @route /api/chat/
 @name createChat
 @access private
 */
router.post("/", authMiddleware.authUser, chatController.createChat);


module.exports = router;
