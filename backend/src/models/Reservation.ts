import mongoose, { Schema, Document } from "mongoose";

export interface IReservation extends Document {
  user?: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: Date;
  updatedAt: Date;
}

const ReservationSchema = new Schema<IReservation>({
  user: { type: Schema.Types.ObjectId, ref: "User" },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true },
  note: { type: String, default: "" },
  status: { type: String, enum: ["pending", "confirmed", "cancelled", "completed"], default: "pending" },
}, { timestamps: true });

export default mongoose.model<IReservation>("Reservation", ReservationSchema);
