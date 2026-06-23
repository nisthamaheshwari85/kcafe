import mongoose, { Schema, Document } from "mongoose";

export interface IMenuItem extends Document {
  name: string;
  description: string;
  price: number;
  category: "fast_food" | "pizza" | "italian" | "korean" | "dessert" | "beverages";
  emoji: string;
  bestseller: boolean;
  available: boolean;
}

const MenuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, enum: ["fast_food", "pizza", "italian", "korean", "dessert", "beverages"], required: true },
  emoji: { type: String, default: "☕" },
  bestseller: { type: Boolean, default: false },
  available: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model<IMenuItem>("MenuItem", MenuItemSchema);