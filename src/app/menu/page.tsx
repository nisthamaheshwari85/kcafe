"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  bestseller: boolean;
}

type Category = "all" | "fast_food" | "pizza" | "italian" | "korean" | "dessert" | "beverages";

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [active, setActive] = useState<Category>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    fetch(`${API_URL}/api/menu`)
      .then((res) => res.json())
      .then((data) => { setItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <main className="min-h-screen bg-[#FDF6EC]">
      <Navbar />
      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center">
        <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>Our Menu</h1>
        <p className="text-[#F5E6C8]/60">Fresh, handcrafted, made with love</p>
      </section>

      <section className="py-16 px-8">
        <div className="flex gap-3 justify-center flex-wrap mb-12">
          {(["all", "fast_food", "pizza", "italian", "korean", "dessert", "beverages"] as Category[]).map((cat) => (
            <motion.button key={cat} onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-300 capitalize
                ${active === cat
                  ? "bg-gradient-to-r from-[#C67C3B] to-[#D4A847] border-transparent text-white shadow-lg"
                  : "border-[#C67C3B]/30 text-[#4a3520] hover:border-[#C67C3B] bg-white"}`}>
              {cat === "all" ? "All Items" : cat === "fast_food" ? "🍔 Fast Food" : cat === "pizza" ? "🍕 Pizza" : cat === "italian" ? "🍝 Italian" : cat === "korean" ? "🍜 Korean" : cat === "beverages" ? "🥤 Beverages" : "🍰 Desserts"}
            </motion.button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-[#C67C3B] text-xl animate-pulse">Loading menu...</div>
        ) : (
          <div className="max-w-5xl mx-auto flex flex-col gap-4">
            {filtered.map((item, i) => (
              <motion.div key={item._id}
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ x: 8, boxShadow: "0 12px 40px rgba(44,26,14,0.12)" }}
                className="group flex items-center gap-6 bg-white rounded-2xl px-6 py-5 border border-[#C67C3B]/10 shadow-md relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#C67C3B] to-[#D4A847] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-l-2xl" />
                <div className="text-4xl w-16 h-16 flex items-center justify-center bg-[#C67C3B]/08 rounded-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-[#2C1A0E] text-base">{item.name}</h3>
                    {item.bestseller && (
                      <span className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white text-xs px-2 py-0.5 rounded-full font-bold">Bestseller</span>
                    )}
                  </div>
                  <p className="text-[#8B7355] text-sm mb-2">{item.description}</p>
                  <span className="inline-block bg-[#C67C3B]/10 text-[#C67C3B] text-xs px-3 py-0.5 rounded-full font-semibold capitalize">{item.category}</span>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-[#2C1A0E] font-bold text-xl">₹{item.price}</span>
                  <Link href="/order">
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                      className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-md">
                      Add to Cart
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}