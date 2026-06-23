import express from "express";
import { register, login, getMe, makeAdmin } from "../controllers/authController";
import { protect } from "../middleware/auth";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.get("/make-admin", protect, makeAdmin);

export default router;