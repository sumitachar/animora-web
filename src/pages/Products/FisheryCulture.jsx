import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  ShieldCheck,
  Plus,
  Minus,
  ShoppingCart,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  Eye,
} from "lucide-react";

const FisheryCulture = () => {
  // Destructuring with a fallback to avoid "onOrder is not a function"
  // If your context uses 'addToInquiry', change 'addToCart' to 'addToInquiry' below
  const { addToCart, addToInquiry } = useApp();

  // Use whichever function is available in your context
  const handleOrderAction = addToCart || addToInquiry;

  const products = [
    {
      id: 1,
      name: "Aqua-Pro Gut",
      type: "Probiotic",
      price: 4500,
      unit: "25kg Drum",
      image:
        "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800",
      tags: ["FCR Optimizer", "Vibrio Control"],
      desc: "High-CFU intestinal colonizer designed for L. Vannamei and Finfish immunity.",
      inStock: true,
    },
    {
      id: 2,
      name: "Bio-Cleanse Pond",
      type: "Water Conditioner",
      price: 2850,
      unit: "10L Canister",
      image:
        "https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&q=80&w=800",
      tags: ["Ammonia Reducer", "Sludge Eater"],
      desc: "Metagenomic consortium for rapid nitrogen cycle activation and organic load reduction.",
      inStock: true,
    },
    {
      id: 3,
      name: "Immuno-Boost Max",
      type: "Supplement",
      price: 12000,
      unit: "5kg Pouch",
      image:
        "https://images.unsplash.com/photo-1532187896946-dbb5a40ff33b?auto=format&fit=crop&q=80&w=800",
      tags: ["Immunity", "Mineral Blend"],
      desc: "Bio-available trace mineral complex with proprietary botanical immunostimulants.",
      inStock: false,
    },
  ];

  return (
    <div className="pt-24 md:pt-32 lg:pt-40 pb-16 md:pb-24 bg-[#F8FAFC]">
      <div className="w-[92%] sm:w-[90%] lg:w-[85%] xl:w-[80%] mx-auto">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-16 gap-8">
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-6 md:w-8 h-1 bg-emerald-500 rounded-full" />
              <span className="text-[10px] md:text-xs text-slate-500 font-black uppercase tracking-widest">
                Direct Factory Distribution
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight">
              Fishery <span className="text-emerald-600">Solutions</span>
            </h2>
          </div>

          <div className="w-full sm:w-auto bg-white px-5 py-4 rounded-2xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <ShieldCheck size={20} className="text-emerald-500" />
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                Quality Assured
              </span>
              <span className="font-bold text-xs md:text-sm text-slate-700">
                ISO 9001 & GMP Certified
              </span>
            </div>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrder={handleOrderAction}
            />
          ))}
        </div>

        {/* BULK CTA */}
        <div className="mt-16 md:mt-20 p-6 md:p-10 bg-slate-900 rounded-3xl md:rounded-[2.5rem] text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <div className="bg-emerald-500/20 p-4 rounded-2xl">
              <FlaskConical className="text-emerald-400" size={36} />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold">
                Need industrial quantities?
              </h3>
              <p className="text-slate-400 text-sm md:text-base">
                Custom formulations and bulk GST invoicing available.
              </p>
            </div>
          </div>

          <button className="w-full sm:w-auto bg-emerald-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-2">
            Contact Wholesale <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onOrder }) => {
  const [qty, setQty] = useState(1);

  const handleAddToCart = () => {
    if (typeof onOrder === "function") {
      console.log("Adding to inquiry:", { ...product, quantity: qty });
      onOrder({ ...product, quantity: qty });
    } else {
      console.warn(
        "Order function not found in AppContext. Defaulting to alert.",
      );
      alert(`${product.name} (Qty: ${qty}) added to inquiry.`);
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 hover:border-emerald-500/30 hover:shadow-2xl transition-all duration-500 flex flex-col group">
      {/* Product Image - Clickable Link */}
      <Link
        to={`/product-details/${product.id}`}
        className="h-72 relative overflow-hidden bg-slate-100"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-xs flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
            <Eye size={14} /> View Details
          </span>
        </div>

        {/* Status Badge */}
        <div className="absolute top-5 left-5">
          {product.inStock ? (
            <span className="bg-white/90 backdrop-blur-md text-emerald-700 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
              <CheckCircle2 size={12} strokeWidth={3} /> IN STOCK
            </span>
          ) : (
            <span className="bg-white/90 backdrop-blur-md text-slate-500 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm">
              OUT OF STOCK
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex-grow">
          <span className="text-emerald-600 text-[10px] font-black uppercase tracking-[0.15em]">
            {product.type}
          </span>

          {/* Title - Clickable Link */}
          <Link to={`/product-details/${product.id}`}>
            <h4 className="text-2xl font-bold text-slate-900 mt-1 hover:text-emerald-600 transition-colors cursor-pointer">
              {product.name}
            </h4>
          </Link>

          <p className="text-slate-500 text-sm mt-3 leading-relaxed line-clamp-2">
            {product.desc}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Area */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-bold text-slate-900">₹</span>
              <span className="text-3xl font-black text-slate-900">
                {product.price.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-tighter">
              Per {product.unit}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-400 hover:text-emerald-600"
            >
              <Minus size={14} />
            </button>
            <span className="px-3 font-black text-slate-700 text-sm min-w-[2ch] text-center">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(qty + 1)}
              className="p-1.5 hover:bg-white hover:shadow-sm rounded-lg transition-all text-slate-400 hover:text-emerald-600"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Final Action Button */}
        <button
          type="button"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`w-full mt-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all duration-300
            ${
              product.inStock
                ? "bg-slate-900 text-white hover:bg-emerald-600 hover:shadow-[0_10px_20px_-10px_rgba(16,185,129,0.5)] active:scale-[0.98]"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }
          `}
        >
          <ShoppingCart size={16} />
          {product.inStock ? "Order Now" : "Restocking Soon"}
        </button>
      </div>
    </div>
  );
};

export default FisheryCulture;
