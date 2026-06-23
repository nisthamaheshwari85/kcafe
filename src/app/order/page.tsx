"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import Script from "next/script";

interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  emoji: string;
  bestseller: boolean;
}

interface CartItem extends MenuItem { qty: number; }

export default function OrderPage() {
  const { user, token } = useAuth();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [phone, setPhone] = useState("");
  const [ordered, setOrdered] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    fetch(`${API_URL}/api/menu`)
      .then((res) => res.json())
      .then((data) => { setMenuItems(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const ex = prev.find((i) => i._id === item._id);
      if (ex) return prev.map((i) => i._id === item._id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((i) => i._id !== id));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const handlePayment = async () => {
    if (!token) {
      alert("Please login to place an order!");
      window.location.href = "/login";
      return;
    }

    setProcessing(true);

    try {
      // 1. Fetch Razorpay Key ID
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const configRes = await fetch(`${API_URL}/api/config/razorpay`);
      const { keyId } = await configRes.json();

      // 2. Create Order on Backend
      const items = cart.map(item => ({
        menuItem: item._id,
        name: item.name,
        price: item.price,
        qty: item.qty
      }));

      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ items, total, phone })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create order");

      // 3. Initialize Razorpay
      if (keyId === "your_razorpay_key") {
        // MOCK PAYMENT Flow
        console.log("Mock Payment Triggered");
        setOrderId(data.order._id);
        setOrdered(true);
        setCart([]);
        setProcessing(false);
        return;
      }

      const options = {
        key: keyId, 
        amount: total * 100,
        currency: "INR",
        name: "K's Cafe",
        description: "Order Payment",
        order_id: data.razorOrderId,
        handler: async function (response: any) {
          try {
            // 4. Verify Payment
            const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
            const verifyRes = await fetch(`${API_URL}/api/orders/verify-payment`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
              },
              body: JSON.stringify({
                orderId: data.order._id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature
              })
            });

            const verifyData = await verifyRes.json();
            if (verifyRes.ok) {
              setOrderId(data.order._id);
              setOrdered(true);
              setCart([]);
            } else {
              alert("Payment verification failed!");
            }
          } catch (error) {
            console.error("Verification error:", error);
            alert("Error verifying payment.");
          }
        },
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: phone || ""
        },
        theme: {
          color: "#C67C3B"
        }
      };

      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert("Payment Failed: " + response.error.description);
      });
      rzp.open();

    } catch (error) {
      console.error(error);
      alert("Could not initialize payment. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDF6EC]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Navbar />

      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center">
        <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>Order Online</h1>
        <p className="text-[#F5E6C8]/60">Fresh, fast, delivered to your table or door</p>
      </section>

      <section className="py-16 px-8 flex gap-10 items-start max-w-7xl mx-auto">
        {/* MENU */}
        <div className="flex-[2]">
          <h2 className="text-2xl font-bold text-[#2C1A0E] mb-8" style={{ fontFamily: "Georgia, serif" }}>Pick Your Items</h2>
          {loading ? (
             <div className="text-center text-[#C67C3B] text-xl animate-pulse">Loading menu...</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {menuItems.map((item) => (
                <div key={item._id}
                  className="group bg-white rounded-2xl p-5 text-center border border-[#C67C3B]/10 shadow-md hover:-translate-y-3 hover:rotate-1 hover:shadow-2xl hover:border-[#C67C3B]/30 transition-all duration-300 cursor-pointer"
                  style={{ transformStyle: "preserve-3d", perspective: "800px" }}>
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{item.emoji}</div>
                  <h3 className="font-bold text-[#2C1A0E] text-sm mb-1">{item.name}</h3>
                  <p className="text-[#C67C3B] font-bold mb-3">₹{item.price}</p>
                  <button onClick={() => addToCart(item)}
                    className="bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white px-4 py-1.5 rounded-full text-xs font-bold hover:scale-110 transition-transform shadow-md w-full">
                    + Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CART */}
        <div className="flex-1 sticky top-24 bg-white rounded-2xl p-7 shadow-2xl border border-[#C67C3B]/15">
          <h2 className="text-xl font-bold text-[#2C1A0E] mb-5" style={{ fontFamily: "Georgia, serif" }}>🛒 Your Cart</h2>

          {cart.length === 0 ? (
            <p className="text-[#8B7355] text-sm text-center py-8">Your cart is empty.<br />Add some items!</p>
          ) : (
            <div className="flex flex-col gap-3 mb-6">
              {cart.map((item) => (
                <div key={item._id} className="flex items-center justify-between bg-[#C67C3B]/05 rounded-xl px-4 py-3 border border-[#C67C3B]/10">
                  <div>
                    <p className="font-semibold text-[#2C1A0E] text-sm">{item.emoji} {item.name} {item.qty > 1 && <span className="text-[#C67C3B]">x{item.qty}</span>}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#C67C3B] font-bold">₹{item.price * item.qty}</span>
                    <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600 hover:scale-125 transition-all">✕</button>
                  </div>
                </div>
              ))}

              <div className="border-t border-[#C67C3B]/15 pt-4 mt-2 flex flex-col gap-2">
                <div className="flex justify-between text-sm text-[#4a3520]"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-sm text-[#4a3520]"><span>GST (5%)</span><span>₹{gst}</span></div>
                <div className="flex justify-between font-bold text-[#2C1A0E] text-base mt-1"><span>Total</span><span>₹{total}</span></div>
              </div>

              <div className="mt-2 mb-2">
                <label className="block text-[#5C3317] text-xs font-semibold mb-1 uppercase tracking-wide">WhatsApp Number (For Updates)</label>
                <input 
                  type="tel" 
                  placeholder="+91 98765 43210" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#C67C3B]/20 bg-[#FDF6EC] text-[#2C1A0E] text-sm focus:outline-none focus:border-[#C67C3B] transition-all"
                />
              </div>

              <button onClick={handlePayment} disabled={processing}
                className="w-full bg-gradient-to-r from-[#C67C3B] to-[#D4A847] text-white py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg mt-2 disabled:opacity-50 disabled:scale-100">
                {processing ? "Processing..." : "Place Order – Pay Now"}
              </button>
              <p className="text-center text-xs text-[#8B7355] mt-1">🔒 Secured by Razorpay · UPI / Cards</p>
            </div>
          )}
        </div>
      </section>

      {/* SUCCESS MODAL */}
      {ordered && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-12 text-center max-w-sm w-full mx-4 shadow-2xl animate-bounce" style={{ animationDuration: "0.5s", animationIterationCount: 1 }}>
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-[#2C1A0E] mb-2" style={{ fontFamily: "Georgia, serif" }}>Order Placed!</h2>
            <p className="text-[#8B7355] text-sm mb-2">Your payment was successful and the order is being prepared.</p>
            <p className="text-[#4a3520] text-sm font-semibold mb-6">Order ID: <span className="text-[#C67C3B]">{orderId}</span></p>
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