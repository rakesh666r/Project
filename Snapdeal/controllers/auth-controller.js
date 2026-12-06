import userSchema from "../models/user-schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerController = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res
        .status(404)
        .json({ success: false, message: "All feilds required" });
    }

    const isEmailExist = await userSchema.findOne({ email: email });
    if (isEmailExist) {
      return res
        .status(404)
        .json({ success: false, message: "Email is already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userSchema.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res
      .status(201)
      .json({ success: true, message: "Registered Succefully" });
  } catch (error) {
    console.log("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required." });
    }

    const user = await userSchema.findOne({ email, isAccountDeleted: false });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true only when your site uses HTTPS
      sameSite: "lax", // "none" only with HTTPS in production
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
