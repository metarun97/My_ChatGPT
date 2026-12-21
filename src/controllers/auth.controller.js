const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");


/**
@name registerUser
@description expects fullName,email and password in req.body
@access pubic
 */
const registerUser = async (req, res) => {

 const { email, fullName: { firstName, lastName }, password } = req.body;

 const isUserAlreadyExists = await userModel.findOne({ email });

 if (isUserAlreadyExists) {
  return res.status(400).json({
   message: "User already exists!",
  })
 }

 try {

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
   fullName: { firstName, lastName },
   email,
   password: hash,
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

 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in Registeration!",
  })
 }

}


/**
@name loginUser
@description expects email and password in req.body
@access pubic
 */
const loginUser = async (req, res) => {
 const { email, password } = req.body;

 const user = await userModel.findOne({ email });

 if (!user) {
  return res.status(400).json({
   message: "Invalid email address!",
  })
 }

 const isPasswordValid = await bcrypt.compare(password, user.password);

 if (!isPasswordValid) {
  return res.status(400).json({
   message: "Invalid password detail!",
  })
 }

 const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

 res.cookie("token", token);

 res.status(200).json({
  message: "User loggedIn successfully!",
  user: {
   id: user._id,
   email: user.email,
   fullName: user.fullName,
  }
 })


}

module.exports = { registerUser, loginUser };
