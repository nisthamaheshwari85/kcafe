"use client";
import { motion } from "framer-motion";
import { reviews } from "@/data/menuItems";

export default function Reviews() {
  return (
    <section className="py-28 px-8 bg-[#F5E6C8] overflow-hidden">
      <motion.div className="text-center mb-16"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-4xl font-bold text-[#2C1A0E] mb-3" style={{ fontFamily: "Georgia, serif" }}>What People Say</h2>
        <p className="text-[#8B7355]">Real love from real customers</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-5xl mx-auto">
        {reviews.map((r, i) => (
          <motion.div key={r.id}
            initial={{ opacity: 0, y: 60, rotateX: 15 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -10, rotateX: 4, rotateY: 3, boxShadow: "0 25px 60px rgba(44,26,14,0.15)" }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-[#C67C3B]/10 relative cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}>
            <div className="absolute top-3 left-5 text-8xl text-[#C67C3B]/08 font-serif leading-none select-none">"</div>
            <div className="text-[#D4A847] text-xl mb-4">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
            <p className="text-[#4a3520] text-sm leading-relaxed italic mb-5 relative z-10">&quot;{r.comment}&quot;</p>
            <div className="text-[#8B7355] text-sm font-semibold">— {r.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}