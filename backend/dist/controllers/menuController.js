"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedMenu = exports.deleteMenuItem = exports.updateMenuItem = exports.addMenuItem = exports.getMenu = void 0;
const MenuItem_1 = __importDefault(require("../models/MenuItem"));
const getMenu = async (req, res) => {
    try {
        const { category } = req.query;
        const filter = { available: true };
        if (category)
            filter.category = category;
        const items = await MenuItem_1.default.find(filter);
        res.json(items);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.getMenu = getMenu;
const addMenuItem = async (req, res) => {
    try {
        const item = await MenuItem_1.default.create(req.body);
        res.status(201).json(item);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.addMenuItem = addMenuItem;
const updateMenuItem = async (req, res) => {
    try {
        const item = await MenuItem_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(item);
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.updateMenuItem = updateMenuItem;
const deleteMenuItem = async (req, res) => {
    try {
        await MenuItem_1.default.findByIdAndDelete(req.params.id);
        res.json({ message: "Item deleted" });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.deleteMenuItem = deleteMenuItem;
const seedMenu = async (req, res) => {
    try {
        await MenuItem_1.default.deleteMany({});
        await MenuItem_1.default.insertMany([
            { name: "Bombay Sandwich", description: "Fresh and loaded with vegetables and green chutney", price: 150, category: "fast_food", emoji: "🥪", bestseller: true },
            { name: "Barbeque Chicken Wings", description: "Crispy wings tossed in smoky BBQ sauce", price: 280, category: "fast_food", emoji: "🍗", bestseller: true },
            { name: "Classic Veg Burger", description: "Aloo tikki patty, fresh lettuce, and house sauce", price: 120, category: "fast_food", emoji: "🍔" },
            { name: "Mexican Delight Pizza", description: "Jalapenos, corn, bell peppers, and Mexican herbs", price: 350, category: "pizza", emoji: "🍕" },
            { name: "Margherita Pizza", description: "Classic cheese and tomato sauce", price: 250, category: "pizza", emoji: "🍕" },
            { name: "Aglio E Olio Pasta", description: "Spaghetti tossed in olive oil, garlic, and chili flakes", price: 280, category: "italian", emoji: "🍝", bestseller: true },
            { name: "Penne Alfredo", description: "Creamy white sauce pasta with mushrooms", price: 290, category: "italian", emoji: "🍝" },
            { name: "Spaghetti Bolognese", description: "Rich and hearty minced meat sauce", price: 350, category: "italian", emoji: "🍝" },
            { name: "Veg Ramen Bowl", description: "Authentic Korean noodles in spicy broth", price: 320, category: "korean", emoji: "🍜", bestseller: true },
            { name: "Hot and Sour Veg", description: "Spicy and tangy oriental soup", price: 180, category: "korean", emoji: "🍲" },
            { name: "Chicken Tikka Salad", description: "Healthy salad with tender tandoori chicken", price: 220, category: "fast_food", emoji: "🥗" },
            { name: "Classic Waffle", description: "Served with maple syrup and whipped cream", price: 190, category: "dessert", emoji: "🧇" },
            { name: "Nutella Waffle", description: "Loaded with Nutella and choco chips", price: 230, category: "dessert", emoji: "🧇", bestseller: true },
            { name: "Classic Cold Brew", description: "18-hour steeped, smooth finish", price: 180, category: "beverages", emoji: "☕" },
            { name: "Oreo Milkshake", description: "Thick shake with crushed Oreos", price: 200, category: "beverages", emoji: "🥤" },
            { name: "Cappuccino", description: "Classic hot coffee with frothy milk", price: 160, category: "beverages", emoji: "☕" },
        ]);
        res.json({ message: "✅ Menu seeded!" });
    }
    catch {
        res.status(500).json({ message: "Server error" });
    }
};
exports.seedMenu = seedMenu;
