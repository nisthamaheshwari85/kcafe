import express from "express";
import { createOrder, verifyPayment, getMyOrders, getAllOrders, updateOrderStatus } from "../controllers/orderController";
import { protect, adminOnly } from "../middleware/auth";

const router = express.Router();
router.post("/", protect, createOrder);
router.post("/verify-payment", protect, verifyPayment);
router.get("/my", protect, getMyOrders);
router.get("/all", protect, adminOnly, getAllOrders);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;