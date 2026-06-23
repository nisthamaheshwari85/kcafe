"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.email || !form.password) return setError("Please fill all fields!");
    if (form.password !== form.confirm) return setError("Passwords don't match!");
    if (form.password.length < 6) return setError("Password must be at least 6 characters!");
    setLoading(true);
    const success = await register(form.name, form.email, form.password);
    setLoading(false);
    if (success) router.push("/");
    else setError("Registration failed. Email may already be registered!");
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
          <h1 className="text-3xl font-bold text-[#2C1A0E]" style={{ fontFamily: "Georgia, serif" }}>Join K&apos;s Cafe</h1>
          <p className="text-[#8B7355] mt-2">Create your account and start earning rewards</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm mb-6">
            {error}
          </motion.div>
        )}

        <div className="flex flex-col gap-4">
          {[
            { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
            { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            { name: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
            { name: "confirm", label: "Confirm Password", type: "password", placeholder: "Repeat password" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">{field.label}</label>
              <input name={field.name} type={field.type} placeholder={field.placeholder}
                value={form[field.name as keyof typeof form]} onChange={handle}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all" />
            </div>
          ))}

          <motion.button onClick={submit} disabled={loading}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="w-full bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white py-3 rounded-full font-bold hover:shadow-lg transition-all mt-2 disabled:opacity-70">
            {loading ? "Creating account..." : "Create Account"}
          </motion.button>

          <p className="text-center text-[#8B7355] text-sm mt-2">
            Already have an account?{" "}
            <Link href="/login" className="text-[#C67C3B] font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}