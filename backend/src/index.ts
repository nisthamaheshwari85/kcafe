import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import menuRoutes from "./routes/menu";
import orderRoutes from "./routes/order";
import reservationRoutes from "./routes/reservation";
import aiRoutes from "./routes/ai";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/ai", aiRoutes);
app.get("/api/config/razorpay", (req, res) => {
  res.json({ keyId: process.env.RAZORPAY_KEY_ID });
});

app.get("/", (req, res) => {
  res.json({ message: "☕ KCafe API Running!" });
});

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("✅ MongoDB Connected");
    const port = process.env.PORT || 5000;
    app.listen(port as number, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (err) {
    console.error("❌ MongoDB Error:", err);
    process.exit(1);
  }
};

start();