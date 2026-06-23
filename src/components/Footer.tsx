"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a0a00] px-8 pt-20 pb-0">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h3 className="text-[#D4A847] text-2xl font-bold mb-4" style={{ fontFamily: "Georgia, serif" }}>☕ K&apos;s Cafe</h3>
          <p className="text-[#F5E6C8]/50 text-sm leading-relaxed mb-6">Where every sip tells a story. Visit us or order online.</p>
          <div className="flex gap-3">
            {["📸", "💬", "🍽️"].map((icon, i) => (
              <motion.a key={i} href="#" whileHover={{ scale: 1.2, y: -3 }}
                className="w-10 h-10 bg-[#C67C3B]/20 border border-[#C67C3B]/30 rounded-full flex items-center justify-center text-lg hover:bg-[#C67C3B] transition-colors">
                {icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <h4 className="text-[#F5E6C8] font-semibold mb-5">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[["Menu", "/menu"], ["Order Online", "/order"], ["Reservations", "/reservation"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={href} href={href}>
                <motion.span whileHover={{ x: 6, color: "#D4A847" }}
                  className="text-[#F5E6C8]/50 text-sm cursor-pointer block transition-colors">
                  → {label}
                </motion.span>
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <h4 className="text-[#F5E6C8] font-semibold mb-5">Visit Us</h4>
          <div className="flex flex-col gap-3 text-[#F5E6C8]/50 text-sm">
            <p>📍 Ghaziabad, Uttar Pradesh</p>
            <p>🕐 Mon–Sun: 8am – 10pm</p>
            <motion.a href="https://zomato.onelink.me/xqzv/ut8q9bi8" target="_blank"
              whileHover={{ color: "#D4A847" }} className="hover:underline transition-colors">
              🍽️ Order on Zomato →
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-[#C67C3B]/10 py-5 text-center text-[#F5E6C8]/20 text-sm max-w-6xl mx-auto">
        © 2025 K&apos;s Cafe. All rights reserved. Made with ☕
      </div>
    </footer>
  );
}