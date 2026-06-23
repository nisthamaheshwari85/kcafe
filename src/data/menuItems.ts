import { MenuItem, Review, Feature } from "@/types";

export const menuItems: MenuItem[] = [
  // Fast Food & Sandwiches
  { id: "1", name: "Bombay Sandwich", description: "Fresh and loaded with vegetables and green chutney", price: 150, category: "fast_food", emoji: "🥪", bestseller: true },
  { id: "2", name: "Barbeque Chicken Wings", description: "Crispy wings tossed in smoky BBQ sauce", price: 280, category: "fast_food", emoji: "🍗", bestseller: true },
  { id: "3", name: "Classic Veg Burger", description: "Aloo tikki patty, fresh lettuce, and house sauce", price: 120, category: "fast_food", emoji: "🍔" },
  
  // Italian & Pizza
  { id: "4", name: "Mexican Delight Pizza", description: "Jalapenos, corn, bell peppers, and Mexican herbs", price: 350, category: "pizza", emoji: "🍕" },
  { id: "5", name: "Margherita Pizza", description: "Classic cheese and tomato sauce", price: 250, category: "pizza", emoji: "🍕" },
  { id: "6", name: "Aglio E Olio Pasta", description: "Spaghetti tossed in olive oil, garlic, and chili flakes", price: 280, category: "italian", emoji: "🍝", bestseller: true },
  { id: "7", name: "Penne Alfredo", description: "Creamy white sauce pasta with mushrooms", price: 290, category: "italian", emoji: "🍝" },
  { id: "8", name: "Spaghetti Bolognese", description: "Rich and hearty minced meat sauce", price: 350, category: "italian", emoji: "🍝" },

  // Korean & Asian
  { id: "9", name: "Veg Ramen Bowl", description: "Authentic Korean noodles in spicy broth", price: 320, category: "korean", emoji: "🍜", bestseller: true },
  { id: "10", name: "Hot and Sour Veg", description: "Spicy and tangy oriental soup", price: 180, category: "korean", emoji: "🍲" },
  { id: "11", name: "Chicken Tikka Salad", description: "Healthy salad with tender tandoori chicken", price: 220, category: "fast_food", emoji: "🥗" },

  // Desserts & Beverages
  { id: "12", name: "Classic Waffle", description: "Served with maple syrup and whipped cream", price: 190, category: "dessert", emoji: "🧇" },
  { id: "13", name: "Nutella Waffle", description: "Loaded with Nutella and choco chips", price: 230, category: "dessert", emoji: "🧇", bestseller: true },
  { id: "14", name: "Classic Cold Brew", description: "18-hour steeped, smooth finish", price: 180, category: "beverages", emoji: "☕" },
  { id: "15", name: "Oreo Milkshake", description: "Thick shake with crushed Oreos", price: 200, category: "beverages", emoji: "🥤" },
  { id: "16", name: "Cappuccino", description: "Classic hot coffee with frothy milk", price: 160, category: "beverages", emoji: "☕" },
];

export const reviews: Review[] = [
  { id: "1", name: "Priya S.", rating: 5, comment: "Best cold brew in town. The vibe is unmatched and staff is super friendly!" },
  { id: "2", name: "Rahul M.", rating: 5, comment: "Ordered online, got updates on WhatsApp, food was amazing. 10/10 experience." },
  { id: "3", name: "Anjali K.", rating: 4, comment: "The loyalty points system is genius. Already redeemed my free coffee twice!" },
];

export const features: Feature[] = [
  { id: "1", icon: "📱", title: "QR Table Ordering", description: "Scan, browse, and order from your table. No waiting, no queues." },
  { id: "2", icon: "🎁", title: "Loyalty Rewards", description: "Earn points on every order. Redeem for free drinks and discounts." },
  { id: "3", icon: "🤖", title: "AI Recommendations", description: "Our smart assistant suggests your perfect order based on your taste.", href: "/recommend" },
  { id: "4", icon: "📅", title: "Table Reservations", description: "Book your favourite spot in advance. No disappointments." },
  { id: "5", icon: "💳", title: "Easy Payments", description: "UPI, cards, wallets — pay your way with Razorpay integration." },
  { id: "6", icon: "💬", title: "WhatsApp Updates", description: "Order confirmations and offers directly on WhatsApp." },
];