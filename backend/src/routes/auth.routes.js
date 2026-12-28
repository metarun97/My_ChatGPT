const express = require("express");
const authController = require('../controllers/auth.controller');


/* Router created */
const router = express.Router();


/* Register API With ROUTE */
router.post("/register", authController.registerUser);


/* Login API With ROUTE */
router.post("/login", authController.loginUser);




module.exports = router;
