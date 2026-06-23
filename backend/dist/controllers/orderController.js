"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatus = exports.getAllOrders = exports.getMyOrders = exports.verifyPayment = exports.createOrder = void 0;
const Order_1 = __importDefault(require("../models/Order"));
const User_1 = __importDefault(require("../models/User"));
const razorpay_1 = __importDefault(require("razorpay"));
const crypto_1 = __importDefault(require("crypto"));
const whatsappService_1 = require("../services/whatsappService");
let razorpayInstance = null;
const getRazorpay = () => {
    if (!razorpayInstance) {
        razorpayInstance = new razorpay_1.default({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });
    }
    return razorpayInstance;
};
const createOrder = async (req, res) => {
    try {
        const { items, total, tableNumber, phone } = req.body;
        const options = {
            amount: Math.round(total * 100),
            currency: "INR",
            receipt: `receipt_order_${Date.now()}`
        };
        let razorOrderId = `mock_order_${Date.now()}`;
        if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== "your_razorpay_key") {
            const razorpayOrder = await getRazorpay().orders.create(options);
            razorOrderId = razorpayOrder.id;
        }
        else {
            console.log(`[MOCK RAZORPAY] Order created for ₹${total}`);
        }
        const order = await Order_1.default.create({
            user: req.userId,
            items,
            total,
            tableNumber: tableNumber || null,
            phone: phone || null,
            razorpayOrderId: razorOrderId
        });
        res.status(201).json({ order, razorOrderId });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error creating order" });
    }
};
exports.createOrder = createOrder;
const verifyPayment = async (req, res) => {
    try {
        const { orderId, razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto_1.default
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");
        if (expectedSignature === razorpay_signature) {
            const order = await Order_1.default.findByIdAndUpdate(orderId, {
                paymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                paymentStatus: "paid",
                status: "confirmed",
            }, { new: true });
            if (order) {
                await User_1.default.findByIdAndUpdate(req.userId, { $inc: { loyaltyPoints: Math.floor(order.total / 10) } });
            }
            res.json({ message: "Payment verified", order });
        }
        else {
            res.status(400).json({ message: "Invalid signature" });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error verifying payment" });
    }
};
exports.verifyPayment = verifyPayment;
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order_1.default.find({ user: req.userId }).sort({ createdAt: -1 });
        res.json(orders);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getMyOrders = getMyOrders;
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order_1.default.find().populate("user", "name email").sort({ createdAt: -1 });
        res.json(orders);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getAllOrders = getAllOrders;
const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order_1.default.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate("user", "name");
        if (order && order.phone) {
            // @ts-ignore
            const userName = order.user?.name || "Guest";
            await (0, whatsappService_1.sendWhatsAppUpdate)(order.phone, order._id.toString(), order.status, userName);
        }
        res.json(order);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.updateOrderStatus = updateOrderStatus;
