"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.email || !form.password) return setError("Please fill all fields!");
    setLoading(true);
    const success = await login(form.email, form.password);
    setLoading(false);
    if (success) router.push("/");
    else setError("Invalid email or password!");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">☕</div>
          <h1 className="text-3xl font-bold text-[#2C1A0E]" style={{ fontFamily: "Georgia, serif" }}>Welcome Back</h1>
          <p className="text-[#8B7355] mt-2">Sign in to your K&apos;s Cafe account</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm mb-6">
            {error}
          </motion.div>
        )}

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Email</label>
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all" />
          </div>
          <div>
            <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Password</label>
            <input name="password" type="password" placeholder="••••••••" value={form.password} onChange={handle}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all" />
          </div>

          <motion.button onClick={submit} disabled={loading}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="w-full bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white py-3 rounded-full font-bold hover:shadow-lg transition-all mt-2 disabled:opacity-70">
            {loading ? "Signing in..." : "Sign In"}
          </motion.button>

          <p className="text-center text-[#8B7355] text-sm mt-2">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#C67C3B] font-semibold hover:underline">Register</Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}