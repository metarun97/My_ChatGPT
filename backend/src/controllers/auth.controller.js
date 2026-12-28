const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");


/* Register User API controller */
const registerUser = async (req, res) => {

 const { fullName: { firstName, lastName }, email, password } = req.body;

 const isUserAlreadyExists = await userModel.findOne({ email });

 if (isUserAlreadyExists) {
  return res.status(400).json({
   message: "User already Exists!",
  })
 }

 const hashPassword = await bcrypt.hash(password, 10);

 const user = await userModel.create({
  email,
  fullName: {
   firstName,
   lastName,
  },
  password: hashPassword,
 })

 const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

 res.cookie("token", token);

 res.status(201).json({
  message: "User registered successfully!",
  user: {
   id: user._id,
   email: user.email,
   fullName: user.fullName,
  }
 })
}


/* Login User API controller */
const loginUser = async (req, res) => {

 const { email, password } = req.body;

 const user = await userModel.findOne({ email });

 if (!user) {
  return res.status(400).json({
   message: "Invalid email or password!",
  })
 }

 const isPasswordValid = await bcrypt.compare(password, user.password);

 if (!isPasswordValid) {
  return res.status(400).json({
   message: "Invalid email or password!",
  })
 }

 const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

 res.cookie("token", token);

 res.status(200).json({
  message: "User LoggedIn successfully!",
  user: {
   id: user._id,
   email: user.email,
   fullName: user.fullName,
  }
 })
}

module.exports = { registerUser, loginUser };
