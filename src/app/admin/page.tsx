"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

interface Order {
  _id: string;
  user: { name: string; email: string };
  items: { name: string; qty: number; price: number }[];
  total: number;
  tableNumber: number | null;
  phone?: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
}
interface Reservation {
  _id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  status: string;
  createdAt: string;
}

const STATUS_OPTIONS = ["pending", "confirmed", "preparing", "ready", "completed", "cancelled"];
const RES_STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];

export default function AdminDashboard() {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState<"orders" | "reservations">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const headers = { Authorization: `Bearer ${token}` };
      const [resOrders, resReservations] = await Promise.all([
        fetch(`${API_URL}/api/orders/all`, { headers }),
        fetch(`${API_URL}/api/reservations/all`, { headers })
      ]);
      const [ordersData, reservationsData] = await Promise.all([
        resOrders.json(), resReservations.json()
      ]);
      if (resOrders.ok) setOrders(ordersData);
      if (resReservations.ok) setReservations(reservationsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token || user?.role !== "admin") {
      if (!loading) window.location.href = "/";
      return;
    }
    fetchData();
  }, [token, user]);

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) { console.error(err); }
  };

  const updateReservationStatus = async (resId: string, newStatus: string) => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/reservations/${resId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) setReservations(reservations.map(r => r._id === resId ? { ...r, status: newStatus } : r));
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="min-h-screen bg-[#FDF6EC] pt-32 text-center text-[#2C1A0E] font-bold text-xl">Loading Admin Portal...</div>;

  if (user?.role !== "admin") return null;

  return (
    <main className="min-h-screen bg-[#FDF6EC] flex flex-col">
      <Navbar />

      <section className="pt-32 pb-10 px-8 bg-gradient-to-br from-[#2C1A0E] to-[#4a2810] text-center flex-shrink-0">
        <h1 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>Staff Dashboard</h1>
        
        {/* TABS */}
        <div className="flex justify-center gap-4">
          <button onClick={() => setActiveTab("orders")}
            className={`px-8 py-3 rounded-full font-bold transition-colors ${activeTab === "orders" ? "bg-[#C67C3B] text-white shadow-lg" : "bg-white/10 text-white/70 hover:bg-white/20"}`}>
            Orders
          </button>
          <button onClick={() => setActiveTab("reservations")}
            className={`px-8 py-3 rounded-full font-bold transition-colors ${activeTab === "reservations" ? "bg-[#C67C3B] text-white shadow-lg" : "bg-white/10 text-white/70 hover:bg-white/20"}`}>
            Reservations
          </button>
        </div>
      </section>

      <section className="py-12 px-8 flex-1 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-[#2C1A0E]" style={{ fontFamily: "Georgia, serif" }}>
            {activeTab === "orders" ? `Live Orders (${orders.length})` : `Table Reservations (${reservations.length})`}
          </h2>
          <button onClick={fetchData} className="bg-[#C67C3B]/10 text-[#C67C3B] px-4 py-2 rounded-full text-sm font-bold hover:bg-[#C67C3B] hover:text-white transition-colors">
            ↻ Refresh
          </button>
        </div>

        {activeTab === "orders" && (
          orders.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#C67C3B]/10 shadow-sm">
              <div className="text-5xl mb-4 opacity-50">🍽️</div>
              <p className="text-[#8B7355]">No orders found yet. Time to brew some coffee!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {orders.map(order => (
                <motion.div key={order._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-6 border border-[#C67C3B]/10 shadow-lg relative overflow-hidden flex flex-col">
                  
                  {/* Status Indicator Bar */}
                  <div className={`absolute top-0 left-0 w-full h-1 ${order.status === "completed" ? "bg-green-500" : order.status === "cancelled" ? "bg-red-500" : "bg-gradient-to-r from-[#C67C3B] to-[#D4A847]"}`} />

                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-[#2C1A0E] text-lg">{order.user?.name || "Guest"}</h3>
                      {order.phone && <p className="text-xs text-[#C67C3B] font-semibold mt-0.5">📞 {order.phone}</p>}
                      <p className="text-xs text-[#8B7355] mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-[#2C1A0E] text-lg">₹{order.total}</span>
                      <p className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mt-1 ${order.paymentStatus === "paid" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                        {order.paymentStatus}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 bg-[#FDF6EC] rounded-xl p-4 mb-4 border border-[#C67C3B]/10">
                    <h4 className="text-xs font-bold text-[#C67C3B] uppercase tracking-wide mb-2 flex justify-between">
                      <span>Order Items</span>
                      {order.tableNumber && <span>Table {order.tableNumber}</span>}
                    </h4>
                    <ul className="text-sm text-[#4a3520] space-y-1">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between">
                          <span>{item.qty}x {item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <label className="block text-xs font-bold text-[#5C3317] uppercase tracking-wide mb-1">Order Status</label>
                    <select 
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      className="w-full bg-[#C67C3B]/05 border-2 border-[#C67C3B]/20 rounded-xl px-4 py-2 text-[#2C1A0E] text-sm font-bold focus:outline-none focus:border-[#C67C3B] transition-colors appearance-none cursor-pointer"
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        )}

        {activeTab === "reservations" && (
          reservations.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#C67C3B]/10 shadow-sm">
              <div className="text-5xl mb-4 opacity-50">📅</div>
              <p className="text-[#8B7355]">No table reservations yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {reservations.map(res => (
                <motion.div key={res._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-6 border border-[#C67C3B]/10 shadow-lg relative overflow-hidden flex flex-col">
                  
                  <div className={`absolute top-0 left-0 w-full h-1 ${res.status === "completed" ? "bg-green-500" : res.status === "cancelled" ? "bg-red-500" : "bg-gradient-to-r from-[#C67C3B] to-[#D4A847]"}`} />

                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-[#2C1A0E] text-lg">{res.name}</h3>
                      <p className="text-xs text-[#C67C3B] font-semibold mt-0.5">📞 {res.phone}</p>
                      <p className="text-xs text-[#8B7355] mt-1">Booked: {new Date(res.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-[#2C1A0E] text-2xl">{res.guests}</span>
                      <p className="text-[10px] font-bold uppercase mt-1 text-[#8B7355]">Guests</p>
                    </div>
                  </div>

                  <div className="flex-1 bg-[#FDF6EC] rounded-xl p-4 mb-4 border border-[#C67C3B]/10 text-sm text-[#4a3520]">
                    <div className="flex justify-between font-bold text-[#C67C3B] mb-2">
                      <span>Date: {res.date}</span>
                      <span>Time: {res.time}</span>
                    </div>
                    {res.note && <p className="mt-2 text-xs italic opacity-80">"{res.note}"</p>}
                  </div>

                  <div className="mt-auto">
                    <label className="block text-xs font-bold text-[#5C3317] uppercase tracking-wide mb-1">Reservation Status</label>
                    <select 
                      value={res.status}
                      onChange={(e) => updateReservationStatus(res._id, e.target.value)}
                      className="w-full bg-[#C67C3B]/05 border-2 border-[#C67C3B]/20 rounded-xl px-4 py-2 text-[#2C1A0E] text-sm font-bold focus:outline-none focus:border-[#C67C3B] transition-colors appearance-none cursor-pointer"
                    >
                      {RES_STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              ))}
            </div>
          )
        )}
      </section>

      <Footer />
    </main>
  );
}
