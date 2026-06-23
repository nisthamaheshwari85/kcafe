"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeAdmin = exports.getMe = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const generateToken = (id, role) => jsonwebtoken_1.default.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exists = await User_1.default.findOne({ email });
        if (exists)
            return res.status(400).json({ message: "Email already registered" });
        const hashed = await bcryptjs_1.default.hash(password, 10);
        const user = await User_1.default.create({ name, email, password: hashed });
        res.status(201).json({
            token: generateToken(user._id.toString(), user.role),
            user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
        });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User_1.default.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });
        const match = await bcryptjs_1.default.compare(password, user.password);
        if (!match)
            return res.status(400).json({ message: "Invalid credentials" });
        res.json({
            token: generateToken(user._id.toString(), user.role),
            user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
        });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.login = login;
const getMe = async (req, res) => {
    try {
        const user = await User_1.default.findById(req.userId).select("-password");
        res.json(user);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getMe = getMe;
const makeAdmin = async (req, res) => {
    try {
        const user = await User_1.default.findByIdAndUpdate(req.userId, { role: "admin" }, { new: true });
        if (!user)
            return res.status(404).json({ message: "User not found" });
        res.json({
            message: "You are now an admin! Please logout and login again to refresh your token.",
            user: { id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints }
        });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.makeAdmin = makeAdmin;
