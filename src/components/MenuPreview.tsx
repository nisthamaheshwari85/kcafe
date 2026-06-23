"use client";
import { motion } from "framer-motion";
import { menuItems } from "@/data/menuItems";
import Link from "next/link";

export default function MenuPreview() {
  const featured = menuItems.slice(0, 4);
  return (
    <section className="py-28 px-8 bg-gradient-to-br from-[#1a0a00] via-[#2C1A0E] to-[#3d2510] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(198,124,59,0.12),transparent_50%)] pointer-events-none" />

      <motion.div className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-4xl font-bold text-[#F5E6C8] mb-3" style={{ fontFamily: "Georgia, serif" }}>Fan Favourites</h2>
        <p className="text-[#F5E6C8]/40">The ones everyone keeps coming back for</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto relative z-10 mb-14">
        {featured.map((item, i) => (
          <motion.div key={item.id}
            initial={{ opacity: 0, y: 80, rotateY: 30 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
            whileHover={{ y: -18, scale: 1.05, rotateX: 6, boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 40px rgba(198,124,59,0.2)" }}
            className="bg-white/08 backdrop-blur-xl border border-white/15 rounded-2xl overflow-hidden relative group cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}>
            {item.bestseller && (
              <div className="absolute top-3 right-3 bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white text-xs px-3 py-1 rounded-full font-bold z-10 shadow-lg">
                Bestseller
              </div>
            )}
            <div className="h-28 flex items-center justify-center bg-[#C67C3B]/10 border-b border-white/10">
              <motion.span className="text-5xl" whileHover={{ scale: 1.4, rotate: 15 }} transition={{ type: "spring", stiffness: 300 }}>
                {item.emoji}
              </motion.span>
            </div>
            <div className="p-5">
              <h3 className="text-white font-bold mb-1">{item.name}</h3>
              <p className="text-[#F5E6C8]/45 text-xs mb-4">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-[#D4A847] font-bold text-lg">₹{item.price}</span>
                <Link href="/order">
                  <motion.button whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
                    className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md">
                    Add
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="text-center relative z-10"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <Link href="/menu">
          <motion.button whileHover={{ scale: 1.08, boxShadow: "0 20px 40px rgba(198,124,59,0.4)" }} whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-12 py-3.5 rounded-full font-semibold shadow-lg">
            View Full Menu →
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
}