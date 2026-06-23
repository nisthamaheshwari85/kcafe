import express from "express";
import { createReservation, getAllReservations, getMyReservations, updateReservationStatus } from "../controllers/reservationController";
import { protect, adminOnly } from "../middleware/auth";

const router = express.Router();

// Public / User routes (authMiddleware is optional for creating if we allow guests, but let's make it optional by letting the controller handle it)
// We'll wrap createReservation with authMiddleware only if we want to enforce login. 
// The frontend doesn't strictly require login to book a table right now, but let's use a custom wrapper or just pass the token optionally.
// Actually, express doesn't easily support "optional" middleware unless written custom.
// For now, let's allow public booking:
router.post("/", createReservation);

// Secure routes
router.get("/my", protect, getMyReservations);
router.get("/all", protect, adminOnly, getAllReservations);
router.put("/:id/status", protect, adminOnly, updateReservationStatus);

export default router;
