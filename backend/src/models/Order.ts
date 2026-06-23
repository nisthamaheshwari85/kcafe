import mongoose, { Schema, Document } from "mongoose";

export interface IOrderItem {
  menuItem: mongoose.Types.ObjectId;
  name: string;
  price: number;
  qty: number;
}

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  items: IOrderItem[];
  total: number;
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered";
  paymentId: string;
  razorpayOrderId?: string;
  razorpaySignature?: string;
  paymentStatus: "pending" | "paid" | "failed";
  tableNumber?: number;
  phone?: string;
}

const OrderSchema = new Schema<IOrder>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    menuItem: { type: Schema.Types.ObjectId, ref: "MenuItem" },
    name: String, price: Number, qty: Number,
  }],
  total: { type: Number, required: true },
  status: { type: String, enum: ["pending", "confirmed", "preparing", "ready", "delivered"], default: "pending" },
  paymentId: { type: String, default: "" },
  razorpayOrderId: { type: String },
  razorpaySignature: { type: String },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  tableNumber: { type: Number },
  phone: { type: String },
}, { timestamps: true });

export default mongoose.model<IOrder>("Order", OrderSchema);