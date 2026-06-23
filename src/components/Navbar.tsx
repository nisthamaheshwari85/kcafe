"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#2C1A0E]/90 backdrop-blur-xl border-b border-[#C67C3B]/30">
      <Link href="/" className="text-[#D4A847] font-bold text-2xl tracking-wide" style={{ fontFamily: "Georgia, serif" }}>
        ☕ K&apos;s Cafe
      </Link>

      <ul className="hidden md:flex gap-8 list-none">
        {[{ label: "Home", href: "/" }, { label: "Menu", href: "/menu" }, { label: "Reserve", href: "/reservation" }, { label: "Contact", href: "/contact" }].map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-[#F5E6C8] hover:text-[#D4A847] text-sm font-medium transition-colors duration-300">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-[#F5E6C8]/70 text-sm">
              Hi, <span className="text-[#D4A847] font-semibold">{user.name.split(" ")[0]}</span>
              <span className="ml-2 bg-[#C67C3B]/20 text-[#C67C3B] text-xs px-2 py-0.5 rounded-full">
                🎁 {user.loyaltyPoints} pts
              </span>
            </div>
            {user.role === "admin" && (
              <Link href="/admin" className="text-[#D4A847] text-sm hover:underline font-bold">Admin Portal</Link>
            )}
            <motion.button onClick={logout} whileHover={{ scale: 1.05 }}
              className="border border-[#C67C3B]/50 text-[#C67C3B] px-4 py-1.5 rounded-full text-sm hover:bg-[#C67C3B] hover:text-white transition-all">
              Logout
            </motion.button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className="text-[#F5E6C8] hover:text-[#D4A847] text-sm font-medium transition-colors">Login</Link>
            <Link href="/order">
              <motion.button whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(198,124,59,0.5)" }}
                className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                Order Now
              </motion.button>
            </Link>
          </div>
        )}
      </div>

      <button className="md:hidden text-[#F5E6C8] text-2xl" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#2C1A0E]/97 flex flex-col items-center gap-6 py-8 md:hidden">
          {[{ label: "Home", href: "/" }, { label: "Menu", href: "/menu" }, { label: "Reserve", href: "/reservation" }, { label: "Order Now", href: "/order" }].map((link) => (
            <Link key={link.href} href={link.href} className="text-[#F5E6C8] hover:text-[#D4A847] text-base font-medium" onClick={() => setIsOpen(false)}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={logout} className="text-[#C67C3B] font-medium">Logout</button>
          ) : (
            <Link href="/login" className="text-[#D4A847] font-medium">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}