import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  ChevronLeft,
  Info,
  Building2,
  MapPin,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, cartCount } = useApp();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("online");

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const gst = subtotal * 0.18; // Standard 18% GST for industrial probiotics
  const total = subtotal + gst;

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-black">No items to checkout</h2>
        <Link to="/products" className="text-emerald-600 font-bold underline">
          Go back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC] min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors mb-8 font-bold text-sm"
        >
          <ChevronLeft size={18} /> BACK TO CART
        </button>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* LEFT: Shipping & Billing Form */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-emerald-500" />
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                  Delivery Address
                </h2>
              </div>
              <form className="grid gap-4">
                {/* Name and Phone */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                </div>

                {/* Full Address */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                    Full Address
                  </label>
                  <textarea
                    rows="3"
                    placeholder="House No, Street, Area..."
                    className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                {/* Landmark Field (Added Here) */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                    Landmark
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Near New Hatchery Bridge"
                    className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                {/* Pincode and City */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                      Pincode
                    </label>
                    <input
                      type="text"
                      placeholder="524001"
                      className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                      City
                    </label>
                    <input
                      type="text"
                      placeholder="Nellore"
                      className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                </div>
              </form>
            </section>

            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="text-emerald-500" />
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                  GST Details (Optional)
                </h2>
              </div>
              <input
                type="text"
                placeholder="GSTIN Number for Input Tax Credit"
                className="w-full p-4 rounded-xl border border-slate-100 bg-slate-50 outline-none mb-2 uppercase"
              />
              <p className="text-[10px] text-slate-400 font-medium italic">
                * Enter valid GSTIN to receive a B2B invoice.
              </p>
            </section>

            <section className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard className="text-emerald-500" />
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                  Payment Method
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod("online")}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === "online" ? "border-emerald-500 bg-emerald-50" : "border-slate-100"}`}
                >
                  <span className="font-bold text-sm">Online Payment</span>
                  <span className="text-[10px] text-slate-400">
                    Cards, UPI, NetBanking
                  </span>
                </button>
                <button
                  onClick={() => setPaymentMethod("bank")}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === "bank" ? "border-emerald-500 bg-emerald-50" : "border-slate-100"}`}
                >
                  <span className="font-bold text-sm">NEFT / RTGS</span>
                  <span className="text-[10px] text-slate-400">
                    Direct Bank Transfer
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] sticky top-32 shadow-2xl">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                Order Summary{" "}
                <span className="bg-emerald-500 text-white text-[10px] px-2 py-1 rounded-full">
                  {cartCount}
                </span>
              </h3>

              <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto custom-scrollbar">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-start gap-4"
                  >
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden">
                        <img
                          src={item.image || item.media?.[0]?.url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold line-clamp-1">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-black">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>GST (18%)</span>
                  <span>₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Industrial Shipping</span>
                  <span className="text-emerald-400 font-bold uppercase">
                    Free
                  </span>
                </div>
                <div className="flex justify-between text-2xl font-black pt-2 text-emerald-400">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center gap-3">
                <ShieldCheck size={18} />
                {paymentMethod === "online"
                  ? "Pay Now & Confirm"
                  : "Generate Proforma Invoice"}
              </button>

              <div className="mt-6 flex items-center justify-center gap-4 opacity-50">
                <Truck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Ships via Animora Logistics
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3">
              <Info className="text-blue-500 shrink-0" size={18} />
              <p className="text-[10px] text-blue-700 leading-relaxed font-medium">
                Orders placed before 2:00 PM are dispatched the same day. Large
                drum orders (25kg+) are shipped via specialized surface
                transport.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
