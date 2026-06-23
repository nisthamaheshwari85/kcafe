"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_1 = __importDefault(require("./routes/auth"));
const menu_1 = __importDefault(require("./routes/menu"));
const order_1 = __importDefault(require("./routes/order"));
const reservation_1 = __importDefault(require("./routes/reservation"));
const ai_1 = __importDefault(require("./routes/ai"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/api/auth", auth_1.default);
app.use("/api/menu", menu_1.default);
app.use("/api/orders", order_1.default);
app.use("/api/reservations", reservation_1.default);
app.use("/api/ai", ai_1.default);
app.get("/api/config/razorpay", (req, res) => {
    res.json({ keyId: process.env.RAZORPAY_KEY_ID });
});
app.get("/", (req, res) => {
    res.json({ message: "☕ KCafe API Running!" });
});
const start = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Connected");
        app.listen(process.env.PORT, () => {
            console.log(`🚀 Server running on port ${process.env.PORT}`);
        });
    }
    catch (err) {
        console.error("❌ MongoDB Error:", err);
        process.exit(1);
    }
};
start();
