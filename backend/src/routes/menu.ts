import express from "express";
import { getMenu, addMenuItem, updateMenuItem, deleteMenuItem, seedMenu } from "../controllers/menuController";
import { protect, adminOnly } from "../middleware/auth";

const router = express.Router();
router.get("/", getMenu);
router.get("/seed", seedMenu);
router.post("/", protect, adminOnly, addMenuItem);
router.put("/:id", protect, adminOnly, updateMenuItem);
router.delete("/:id", protect, adminOnly, deleteMenuItem);

export default router;