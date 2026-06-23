"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const orderController_1 = require("../controllers/orderController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.post("/", auth_1.protect, orderController_1.createOrder);
router.post("/verify-payment", auth_1.protect, orderController_1.verifyPayment);
router.get("/my", auth_1.protect, orderController_1.getMyOrders);
router.get("/all", auth_1.protect, auth_1.adminOnly, orderController_1.getAllOrders);
router.put("/:id/status", auth_1.protect, auth_1.adminOnly, orderController_1.updateOrderStatus);
exports.default = router;
