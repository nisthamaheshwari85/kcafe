"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ReservationPage() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "8:00 AM", guests: "2", note: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.phone || !form.date) return alert("Please fill name, phone and date!");
    setLoading(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        alert(data.message || "Failed to book table");
      }
    } catch (err) {
      alert("Network error booking table");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDF6EC]">
      <Navbar />

      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center">
        <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>Reserve Your Table</h1>
        <p className="text-[#F5E6C8]/60">Book in advance, arrive in style</p>
      </section>

      <section className="py-16 px-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* INFO */}
        <div>
          <h2 className="text-3xl font-bold text-[#2C1A0E] mb-4" style={{ fontFamily: "Georgia, serif" }}>Plan Your Visit</h2>
          <p className="text-[#8B7355] mb-8 leading-relaxed">We&apos;re open 7 days a week, 8am to 10pm. Reserve your favourite spot and we&apos;ll have it ready for you.</p>
          <div className="flex flex-col gap-5 mb-8">
            {[["📍", "Ghaziabad, Uttar Pradesh"], ["🕐", "Mon – Sun: 8:00 AM – 10:00 PM"], ["👥", "Up to 12 guests per booking"], ["💬", "Confirmation via WhatsApp"]].map(([icon, text]) => (
              <div key={text} className="flex items-center gap-4 text-[#4a3520]">
                <span className="text-2xl">{icon}</span>
                <span className="text-sm">{text}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {["🎂 Special occasion setup on request", "🎁 Loyalty points on every dine-in", "📱 QR ordering at your table"].map((p) => (
              <div key={p} className="bg-[#C67C3B]/08 border border-[#C67C3B]/15 rounded-xl px-4 py-3 text-sm text-[#4a3520]">{p}</div>
            ))}
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-[#C67C3B]/10" style={{ transformStyle: "preserve-3d" }}>
          <h3 className="text-xl font-bold text-[#2C1A0E] mb-6" style={{ fontFamily: "Georgia, serif" }}>Book a Table</h3>
          <div className="flex flex-col gap-4">
            {[["name", "Full Name", "text", "Your name"], ["phone", "Phone Number", "tel", "+91 XXXXX XXXXX"]].map(([name, label, type, placeholder]) => (
              <div key={name}>
                <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">{label}</label>
                <input name={name} type={type} placeholder={placeholder} value={form[name as keyof typeof form]} onChange={handle}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] focus:shadow-[0_0_0_4px_rgba(198,124,59,0.1)] transition-all" />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Date</label>
                <input name="date" type="date" value={form.date} onChange={handle}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all" />
              </div>
              <div>
                <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Time</label>
                <select name="time" value={form.time} onChange={handle}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all">
                  {["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM","9:00 PM"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Guests</label>
              <select name="guests" value={form.guests} onChange={handle}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all">
                {Array.from({ length: 12 }, (_, i) => i + 1).map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Special Request</label>
              <textarea name="note" rows={3} placeholder="Birthday celebration, window seat, etc." value={form.note} onChange={handle}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all resize-none" />
            </div>
            <button onClick={submit} disabled={loading}
              className="w-full bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg disabled:opacity-50 disabled:hover:scale-100">
              {loading ? "Booking..." : "Confirm Reservation"}
            </button>
          </div>
        </div>
      </section>

      {submitted && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-12 text-center max-w-sm w-full mx-4 shadow-2xl">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-[#2C1A0E] mb-2" style={{ fontFamily: "Georgia, serif" }}>Table Booked!</h2>
            <p className="text-[#8B7355] text-sm mb-6">Table for {form.guests} on {form.date} at {form.time}. See you soon, {form.name}! 🎉</p>
            <a href="/" className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform inline-block">
              Back to Home
            </a>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}