import { Request, Response } from "express";
import MenuItem from "../models/MenuItem";

export const getMenu = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    const filter: Record<string, unknown> = { available: true };
    if (category) filter.category = category;
    const items = await MenuItem.find(filter);
    res.json(items);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const addMenuItem = async (req: Request, res: Response) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateMenuItem = async (req: Request, res: Response) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteMenuItem = async (req: Request, res: Response) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const seedMenu = async (req: Request, res: Response) => {
  try {
    await MenuItem.deleteMany({});
    await MenuItem.insertMany([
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
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};