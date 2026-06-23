"use client";
import { motion } from "framer-motion";
import { features } from "@/data/menuItems";
import Link from "next/link";

export default function Features() {
  return (
    <section className="py-28 px-8 bg-gradient-to-b from-[#FDF6EC] to-[#F5E6C8] overflow-hidden">
      <motion.div className="text-center mb-16"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <h2 className="text-4xl font-bold text-[#2C1A0E] mb-3" style={{ fontFamily: "Georgia, serif" }}>Everything You Need</h2>
        <p className="text-[#8B7355]">From ordering to rewards — all in one place</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-6xl mx-auto">
        {features.map((f, i) => {
          const Content = (
            <motion.div key={f.id}
              initial={{ opacity: 0, y: 60, rotateX: 20 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -14, rotateX: 6, rotateY: -3, scale: 1.03, boxShadow: "0 30px 70px rgba(44,26,14,0.18)" }}
              className="bg-white rounded-2xl p-8 border border-[#C67C3B]/10 shadow-lg cursor-pointer relative overflow-hidden group h-full"
              style={{ transformStyle: "preserve-3d" }}>
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C67C3B] to-[#D4A847] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-2xl" />
              <motion.div className="text-4xl mb-5" whileHover={{ scale: 1.3, rotate: 10 }} transition={{ type: "spring", stiffness: 300 }}>
                {f.icon}
              </motion.div>
              <h3 className="text-lg font-bold text-[#2C1A0E] mb-2">{f.title}</h3>
              <p className="text-[#8B7355] text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          );
          return f.href ? <Link href={f.href} key={f.id} className="block h-full">{Content}</Link> : Content;
        })}
      </div>
    </section>
  );
}