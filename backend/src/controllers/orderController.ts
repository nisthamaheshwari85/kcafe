import { Request, Response } from "express";
import Order from "../models/Order";
import User from "../models/User";
import Razorpay from "razorpay";
import crypto from "crypto";
import { sendWhatsAppUpdate } from "../services/whatsappService";

let razorpayInstance: Razorpay | null = null;
const getRazorpay = () => {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!
    });
  }
  return razorpayInstance;
};

export const createOrder = async (req: Request & { userId?: string }, res: Response) => {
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
    } else {
      console.log(`[MOCK RAZORPAY] Order created for ₹${total}`);
    }
    
    const order = await Order.create({ 
      user: req.userId, 
      items, 
      total, 
      tableNumber: tableNumber || null,
      phone: phone || null,
      razorpayOrderId: razorOrderId 
    });
    
    res.status(201).json({ order, razorOrderId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error creating order" });
  }
};

export const verifyPayment = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const { orderId, razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;
    
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest("hex");
      
    if (expectedSignature === razorpay_signature) {
      const order = await Order.findByIdAndUpdate(orderId, {
        paymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paymentStatus: "paid", 
        status: "confirmed",
      }, { new: true });
      
      if (order) {
        await User.findByIdAndUpdate(req.userId, { $inc: { loyaltyPoints: Math.floor(order.total / 10) } });
      }
      res.json({ message: "Payment verified", order });
    } else {
      res.status(400).json({ message: "Invalid signature" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error verifying payment" });
  }
};

export const getMyOrders = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate("user", "name");
    
    if (order && order.phone) {
      // @ts-ignore
      const userName = order.user?.name || "Guest";
      await sendWhatsAppUpdate(order.phone, order._id.toString(), order.status, userName);
    }
    
    res.json(order);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};