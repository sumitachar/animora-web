import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Microscope, 
  Calendar, 
  Beaker, 
  Sprout, 
  ShieldAlert, 
  ArrowRight,
  ShoppingCart,
  Plus,
  Minus,
  Timer,
  Eye
} from 'lucide-react';

const NurseryHatchery = () => {
  const { addToCart } = useApp();

  const products = [
    { 
      id: 101, 
      name: "Root-Max Bio-Inoculant", 
      type: "Nursery Special", 
      price: 3200, 
      unit: "5kg Pack",
      image: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=800",
      tags: ["Root Acceleration", "Stress Shield"],
      desc: "Engineered specifically for fruit nurseries to ensure 40% faster root colonization.",
      status: "Pre-Order",
      launchDate: "OCT 2026"
    },
    { 
      id: 102, 
      name: "Hatchery-Pure Consortium", 
      type: "Larval Care", 
      price: 5800, 
      unit: "1L Bottle",
      image: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&q=80&w=800",
      tags: ["Vibrio Suppression", "Survival Boost"],
      desc: "High-density microbial strains stabilized for shrimp hatchery larval tanks.",
      status: "Pre-Order",
      launchDate: "DEC 2026"
    }
  ];

  return (
    <div className="pt-40 pb-32 px-6 bg-[#FDFCFB] overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-amber-50 rounded-full border border-amber-200 text-amber-700 mb-6">
            <Beaker size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">R&D Pipeline: Phase III Stabilization</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
            Terrestrial <span className="text-amber-500">Microbes</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            Next-gen soil and water stabilizers currently undergoing large-scale pilot trials. 
            Pre-order now to secure batch allocation for the 2026 season.
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {products.map(product => (
            <ProductCard key={product.id} product={product} onOrder={addToCart} />
          ))}

          {/* COMING SOON PLACEHOLDER */}
          <div className="border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-10 text-center bg-white/50">
             <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
                <Sprout size={40} />
             </div>
             <h4 className="text-xl font-bold text-slate-400">Soil Remediation Blend</h4>
             <p className="text-slate-400 text-sm mt-2">Currently in lab validation phase.</p>
             <span className="mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest">Target: Q1 2027</span>
          </div>
        </div>

        {/* TECHNICAL STATUS CARD */}
        <div className="bg-slate-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full" />
           <div className="md:w-2/3">
              <div className="flex items-center gap-2 text-amber-400 mb-4">
                 <ShieldAlert size={20} />
                 <span className="text-xs font-black uppercase tracking-widest">Lab Data Certified</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Precision Spore Technology</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                Our R&D division has successfully stabilized spore-forming Bacillus strains that exhibit 
                resilience to high-salinity waters and depleted nursery soils. Final reports indicate 
                a <span className="text-white font-bold">24-month shelf life</span> without refrigeration.
              </p>
              <button className="flex items-center gap-2 text-amber-500 font-bold hover:text-amber-400 transition-colors">
                 Download Stability Report <ArrowRight size={18} />
              </button>
           </div>
           <div className="md:w-1/3 flex justify-center">
              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
                 <Calendar className="text-amber-500 mb-4" size={48} />
                 <div className="text-sm font-bold">Field Trials Completion</div>
                 <div className="text-3xl font-black text-amber-500">August 2026</div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

// Reusable Product Card for Nursery
const ProductCard = ({ product, onOrder }) => {
  const [qty, setQty] = useState(1);

  return (
    <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500 flex flex-col group">
      
      {/* Product Image */}
      <Link to={`/product-details/${product.id}`} className="h-64 relative overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <span className="bg-white text-slate-900 px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-2">
             <Eye size={16} /> View Details
           </span>
        </div>
        
        {/* Status Badge */}
        <div className="absolute top-5 left-5">
            <span className="bg-amber-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
               <Timer size={12} /> {product.status}
            </span>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex-grow">
          <span className="text-amber-600 text-[10px] font-black uppercase tracking-widest">{product.type}</span>
          <Link to={`/product-details/${product.id}`}>
            <h4 className="text-2xl font-bold text-slate-900 mt-1 hover:text-amber-600 transition-colors">{product.name}</h4>
          </Link>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed line-clamp-2">{product.desc}</p>
        </div>

        {/* Pricing & Qty */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-bold text-slate-900">₹</span>
              <span className="text-3xl font-black text-slate-900">{product.price.toLocaleString('en-IN')}</span>
            </div>
            <span className="text-slate-400 text-[10px] font-bold">Launch: {product.launchDate}</span>
          </div>
          
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl p-1">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-1.5 hover:bg-white rounded-lg text-slate-400"><Minus size={14} /></button>
            <span className="px-3 font-black text-slate-700 text-sm">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-1.5 hover:bg-white rounded-lg text-slate-400"><Plus size={14} /></button>
          </div>
        </div>

        {/* Pre-Order Button */}
        <button 
          onClick={() => onOrder({ ...product, quantity: qty })}
          className="w-full mt-6 py-4 rounded-2xl bg-amber-500 text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-slate-900 hover:shadow-xl transition-all active:scale-95"
        >
          <ShoppingCart size={16} />
          Secure Pre-Order
        </button>
      </div>
    </div>
  );
};

export default NurseryHatchery;