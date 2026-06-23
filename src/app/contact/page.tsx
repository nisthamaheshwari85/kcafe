"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FDF6EC]">
      <Navbar />

      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center">
        <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>Get In Touch</h1>
        <p className="text-[#F5E6C8]/60">We&apos;d love to hear from you</p>
      </section>

      <section className="py-16 px-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold text-[#2C1A0E] mb-8" style={{ fontFamily: "Georgia, serif" }}>Visit or Reach Us</h2>
          <div className="flex flex-col gap-6">
            {[
              ["📍", "Location", "Ghaziabad, Uttar Pradesh, India"],
              ["🕐", "Hours", "Mon – Sun: 8:00 AM – 10:00 PM"],
              ["📞", "Phone", "+91 XXXXX XXXXX"],
              ["📸", "Instagram", "@kscafe"],
            ].map(([icon, label, val]) => (
              <div key={label} className="flex gap-5 group">
                <div className="w-12 h-12 bg-[#C67C3B]/10 border border-[#C67C3B]/20 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-[#C67C3B] group-hover:scale-110 transition-all duration-300">
                  {icon}
                </div>
                <div>
                  <p className="font-bold text-[#2C1A0E] text-sm">{label}</p>
                  <p className="text-[#8B7355] text-sm">{val}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-5 group">
              <div className="w-12 h-12 bg-[#C67C3B]/10 border border-[#C67C3B]/20 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 group-hover:bg-[#C67C3B] group-hover:scale-110 transition-all duration-300">
                🍽️
              </div>
              <div>
                <p className="font-bold text-[#2C1A0E] text-sm">Zomato</p>
                <a href="https://zomato.onelink.me/xqzv/ut8q9bi8" target="_blank" className="text-[#C67C3B] text-sm hover:underline">Order on Zomato →</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-[#C67C3B]/10">
          <h3 className="text-xl font-bold text-[#2C1A0E] mb-6" style={{ fontFamily: "Georgia, serif" }}>Send a Message</h3>
          <div className="flex flex-col gap-4">
            {[["Name", "text", "Your name"], ["Email", "email", "you@example.com"]].map(([label, type, placeholder]) => (
              <div key={label}>
                <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">{label}</label>
                <input type={type} placeholder={placeholder}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] focus:shadow-[0_0_0_4px_rgba(198,124,59,0.1)] transition-all" />
              </div>
            ))}
            <div>
              <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">Message</label>
              <textarea rows={4} placeholder="Say hi, give feedback, or ask anything..."
                className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all resize-none" />
            </div>
            <button onClick={() => alert("Message sent! We'll get back to you soon ☕")}
              className="w-full bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
              Send Message
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}