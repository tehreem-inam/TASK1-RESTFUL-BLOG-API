import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });
    const userData = await newUser.save();

   
    return res
      .status(201)
      .json({ message: "User registered successfully", user: userData  });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
const generateAccessToken = async (user) => {
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "2h" });
  return token;
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userData = await User.findOne({ email });
    if (!userData) {
      return res.status(400).json({ message: "Email is incorrect" });
    }
    const isPasswordValid = await bcrypt.compare(password, userData.password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ message: "Email or Password is incorrect" });
    }
    const accessToken = await generateAccessToken({ user: userData });
     res.cookie("token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });


  
    return res.status(200).json({
      success: true,
      message: "Login successful",
      
      accessToken: accessToken,
      data: userData,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
export const getProfile = async(req,res)=>{
    try {
         const user_id = req.user._id;
        const user = await User.findOne({_id: user_id}).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User profile:", data: user });
        
    } catch (error) {
        return res.status(400).json({ message: error.message });
        
    }
}
