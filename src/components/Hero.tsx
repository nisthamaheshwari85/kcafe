"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";

function Counter({ to }: { to: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  useEffect(() => { animate(count, to, { duration: 2, ease: "easeOut" }); }, [count, to]);
  return <motion.span>{rounded}</motion.span>;
}

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section
      onMouseMove={handleMouse}
      className="min-h-screen bg-gradient-to-br from-[#1a0a00] via-[#2C1A0E] to-[#4a2008] flex items-center px-8 pt-24 pb-16 gap-16 relative overflow-hidden"
    >
      {/* Animated BG orbs */}
      {[...Array(3)].map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: `${300 + i * 150}px`, height: `${300 + i * 150}px`,
            background: `radial-gradient(circle, rgba(198,124,59,${0.08 - i * 0.02}), transparent)`,
            top: `${10 + i * 20}%`, right: `${-5 + i * 5}%`,
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-[#D4A847]/30 pointer-events-none"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [-20, 20, -20], opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
          transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
        />
      ))}

      {/* LEFT CONTENT */}
      <div className="flex-1 z-10">
        <motion.span
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-block bg-[#C67C3B]/20 border border-[#C67C3B]/50 text-[#C67C3B] px-4 py-1 rounded-full text-xs font-semibold tracking-widest mb-6"
        >
          NOW OPEN · GHAZIABAD
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Where Every Sip<br />
          <span className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] bg-clip-text text-transparent">
            Tells a Story
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
          className="text-[#F5E6C8]/70 text-lg mb-8 max-w-md leading-relaxed"
        >
          Handcrafted coffees, freshly baked treats, and a vibe that feels like home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
          className="flex gap-4 flex-wrap mb-12"
        >
          <Link href="/menu">
            <motion.button whileHover={{ scale: 1.07, boxShadow: "0 20px 40px rgba(198,124,59,0.5)" }} whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-8 py-3 rounded-full font-semibold shadow-lg">
              Explore Menu
            </motion.button>
          </Link>
          <Link href="/reservation">
            <motion.button whileHover={{ scale: 1.07, backgroundColor: "rgba(212,168,71,0.1)" }} whileTap={{ scale: 0.95 }}
              className="border-2 border-[#D4A847] text-[#D4A847] px-8 py-3 rounded-full font-semibold">
              Reserve a Table
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}
          className="flex gap-10 border-t border-white/10 pt-8"
        >
          {[["4.8", "★ Zomato Rating"], ["50", "+ Menu Items"], ["2000", "+ Happy Customers"]].map(([val, label], i) => (
            <div key={label}>
              <div className="text-[#D4A847] text-2xl font-bold">
                <Counter to={parseInt(val)} />{label.replace(/\d+/g, "")}
              </div>
              <div className="text-[#F5E6C8]/40 text-xs mt-1">{label.replace(/[^a-zA-Z\s★+]/g, "").trim()}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* RIGHT - 3D Interactive Cup */}
      <motion.div
        className="flex-1 hidden md:flex justify-center items-center z-10"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="relative w-80 h-80 flex justify-center items-center" style={{ transformStyle: "preserve-3d" }}>
          {/* Glow ring */}
          <motion.div
            className="absolute w-64 h-64 rounded-full border border-[#C67C3B]/20"
            animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-48 h-48 rounded-full border border-[#D4A847]/15"
            animate={{ rotate: -360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* Cup */}
          <motion.div
            animate={{ y: [-8, 8, -8] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative" style={{ transformStyle: "preserve-3d" }}
          >
            <div className="w-40 h-40 rounded-b-[45px] rounded-t-[12px] relative shadow-2xl"
              style={{ background: "linear-gradient(145deg, #fff9f0, #f5deb3, #d4a373)", transform: "perspective(400px) rotateX(8deg)", boxShadow: "0 30px 60px rgba(0,0,0,0.4), inset 4px 0 12px rgba(255,255,255,0.4)" }}>
              {/* Coffee */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-14 rounded-full"
                style={{ background: "radial-gradient(ellipse, #3d1800 0%, #6b3a1f 50%, #2C1A0E 100%)" }} />
              {/* Handle */}
              <div className="absolute -right-8 top-8 w-8 h-14 border-[10px] border-[#d4a373] border-l-0 rounded-r-3xl"
                style={{ boxShadow: "4px 4px 12px rgba(0,0,0,0.2)" }} />
              {/* Steam */}
              {["-left-1", "left-10", "left-20"].map((pos, i) => (
                <motion.div key={i}
                  className={`absolute ${pos} w-2 rounded-full bg-white/50`}
                  style={{ top: `-${35 + i * 5}px`, height: `${25 + i * 8}px` }}
                  animate={{ opacity: [0, 0.7, 0], scaleX: [1, 1.5, 1], y: [0, -15, -30] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                />
              ))}
            </div>
            {/* Saucer */}
            <div className="w-48 h-6 mx-auto mt-1 rounded-full"
              style={{ background: "linear-gradient(180deg, #f5deb3, #d4a373)", transform: "perspective(200px) rotateX(35deg)", boxShadow: "0 10px 25px rgba(0,0,0,0.3)" }} />

            {/* Shadow */}
            <motion.div
              className="w-40 h-4 mx-auto mt-2 rounded-full bg-black/20 blur-md"
              animate={{ scaleX: [1, 0.85, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Floating tags */}
          {[
            { text: "☕ Cold Brew", pos: "top-6 -left-8", delay: 0 },
            { text: "🥐 Croissant", pos: "top-16 -right-6", delay: 0.5 },
            { text: "⭐ Bestseller", pos: "bottom-16 -left-4", delay: 1 },
            { text: "🍰 Cheesecake", pos: "bottom-6 -right-8", delay: 1.5 },
          ].map(({ text, pos, delay }) => (
            <motion.div key={text}
              className={`absolute ${pos} bg-white/10 backdrop-blur-xl border border-white/25 text-white px-4 py-2 rounded-2xl text-xs font-semibold shadow-xl whitespace-nowrap`}
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay }}
            >
              {text}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}