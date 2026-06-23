"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

interface RecommendedItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
}

export default function RecommendPage() {
  const [craving, setCraving] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ item: RecommendedItem, reason: string } | null>(null);
  const [error, setError] = useState("");

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!craving.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/ai/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ craving })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDF6EC] flex flex-col">
      <Navbar />

      <section className="pt-32 pb-10 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center flex-shrink-0">
        <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>AI Recommendations</h1>
        <p className="text-[#F5E6C8]/60">Let our intelligent assistant find your perfect meal</p>
      </section>

      <section className="py-16 px-8 flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-[#C67C3B]/15 w-full text-center relative overflow-hidden">
          <div className="text-6xl mb-6">🤖</div>
          <h2 className="text-2xl font-bold text-[#2C1A0E] mb-2" style={{ fontFamily: "Georgia, serif" }}>What are you craving?</h2>
          <p className="text-[#8B7355] text-sm mb-8 max-w-md mx-auto">
            Describe what you're in the mood for (e.g., "something spicy and warm" or "a sweet dessert with chocolate") and Gemini will do the rest!
          </p>

          <form onSubmit={handleRecommend} className="relative max-w-2xl mx-auto mb-8">
            <input 
              type="text" 
              value={craving}
              onChange={(e) => setCraving(e.target.value)}
              placeholder="I'm craving..."
              className="w-full bg-[#C67C3B]/05 border-2 border-[#C67C3B]/20 rounded-full py-4 pl-6 pr-32 text-[#2C1A0E] focus:outline-none focus:border-[#C67C3B] transition-colors"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading || !craving.trim()}
              className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-6 rounded-full font-bold hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100 shadow-md">
              {loading ? "Thinking..." : "Ask AI"}
            </button>
          </form>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 bg-red-50 p-4 rounded-xl text-sm border border-red-100 max-w-2xl mx-auto">
              {error}
            </motion.div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="mt-8 text-left bg-gradient-to-br from-[#FDF6EC] to-white p-8 rounded-2xl border-2 border-[#C67C3B]/20 shadow-lg max-w-2xl mx-auto">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl bg-white p-3 rounded-2xl shadow-sm border border-[#C67C3B]/10">{result.item.emoji}</div>
                <div>
                  <div className="text-xs font-bold tracking-wider text-[#C67C3B] uppercase mb-1">AI Recommendation</div>
                  <h3 className="text-2xl font-bold text-[#2C1A0E] mb-1">{result.item.name}</h3>
                  <p className="text-[#8B7355] text-sm">{result.item.description}</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#C67C3B]/10 text-[#4a3520] italic text-sm mb-6 shadow-inner relative">
                <span className="absolute -top-3 -left-2 text-2xl">❝</span>
                {result.reason}
                <span className="absolute -bottom-4 -right-2 text-2xl rotate-180">❝</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#2C1A0E] font-bold text-2xl">₹{result.item.price}</span>
                <a href="/order" className="bg-[#2C1A0E] text-white px-8 py-2.5 rounded-full font-bold hover:bg-[#4a2810] transition-colors shadow-md">
                  Order Now
                </a>
              </div>
            </motion.div>
          )}

        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
