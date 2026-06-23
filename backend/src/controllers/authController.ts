import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

const generateToken = (id: string, role: string) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET!, { expiresIn: "7d" });

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already registered" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    res.status(201).json({
      token: generateToken(user._id.toString(), user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });
    res.json({
      token: generateToken(user._id.toString(), user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const getMe = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const makeAdmin = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.userId, { role: "admin" }, { new: true });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ 
      message: "You are now an admin! Please logout and login again to refresh your token.",
      user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};