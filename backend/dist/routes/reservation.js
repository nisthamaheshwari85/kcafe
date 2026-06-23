"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const reservationController_1 = require("../controllers/reservationController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Public / User routes (authMiddleware is optional for creating if we allow guests, but let's make it optional by letting the controller handle it)
// We'll wrap createReservation with authMiddleware only if we want to enforce login. 
// The frontend doesn't strictly require login to book a table right now, but let's use a custom wrapper or just pass the token optionally.
// Actually, express doesn't easily support "optional" middleware unless written custom.
// For now, let's allow public booking:
router.post("/", reservationController_1.createReservation);
// Secure routes
router.get("/my", auth_1.protect, reservationController_1.getMyReservations);
router.get("/all", auth_1.protect, auth_1.adminOnly, reservationController_1.getAllReservations);
router.put("/:id/status", auth_1.protect, auth_1.adminOnly, reservationController_1.updateReservationStatus);
exports.default = router;
