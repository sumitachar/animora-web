import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Fish, Sprout, Beaker, ArrowRight, Zap, Microscope, ShoppingBag, Package } from 'lucide-react';

const ProductCatalog = () => {
  const categories = [
    {
      title: "Fishery Culture",
      desc: "Industrial-grade probiotics and water modifiers engineered for high-density shrimp and fish pond ecosystems.",
      icon: <Fish size={44} />,
      path: "/products/fishery",
      status: "In Stock",
      statusColor: "bg-emerald-100 text-emerald-700",
      borderColor: "hover:border-emerald-500",
      tag: "Live Batch 2026",
      itemCount: "12 Products Available"
    },
    {
      title: "Nursery & Hatchery",
      desc: "Specialized microbial inoculants and endophytic solutions for seed vitality and sapling root-zone colonization.",
      icon: <Sprout size={44} />,
      path: "/products/nursery-hatchery",
      status: "Pre-Order",
      statusColor: "bg-amber-100 text-amber-700",
      borderColor: "hover:border-amber-500",
      tag: "Pilot Trials",
      itemCount: "Phase III Active"
    },
    {
      title: "Custom LLP Blends",
      desc: "Bespoke microbial consortia and supplement formulation services for industrial-scale bulk distribution partners.",
      icon: <Beaker size={44} />,
      path: "/contact-sales",
      status: "Consult Only",
      statusColor: "bg-slate-100 text-slate-700",
      borderColor: "hover:border-slate-900",
      tag: "OEM / White-Label",
      itemCount: "Bulk R&D"
    }
  ];

  return (
    <div className="pt-44 pb-32 px-6 bg-[#F8FAFC] overflow-hidden min-h-screen">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50 rounded-l-full blur-3xl -z-10 opacity-60" />
      
      <div className="container mx-auto max-w-7xl">
        {/* =========================================
            1. SECTION HEADER
        ========================================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-1 bg-emerald-500 rounded-full" />
              <span className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Verticals & Portals</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">
              Product <span className="text-emerald-600">Solutions.</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Select a vertical to browse our validated formulations. 
              All products include <span className="text-slate-900 font-bold">GST-ready billing</span> and 
              India-wide logistics support.
            </p>
          </div>
          <div className="hidden lg:block relative">
            <div className="absolute -inset-4 bg-emerald-100 rounded-full blur-2xl animate-pulse" />
            <Microscope className="text-slate-900 relative z-10" size={100} />
          </div>
        </div>

        {/* =========================================
            2. CATEGORY GRID
        ========================================= */}
        <div className="grid md:grid-cols-3 gap-10">
          {categories.map((cat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -12 }}
              className={`group relative p-10 rounded-[3rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/50 ${cat.borderColor} transition-all duration-500 flex flex-col`}
            >
              {/* Vertical Badge */}
              <div className="absolute top-8 right-8">
                <span className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl ${cat.statusColor} shadow-sm`}>
                  {cat.status}
                </span>
              </div>

              {/* Icon & Meta */}
              <div className="text-slate-900 mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:text-emerald-600">
                {cat.icon}
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} className="text-amber-500 fill-amber-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  {cat.tag}
                </span>
              </div>

              <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight group-hover:text-emerald-600 transition-colors">
                {cat.title}
              </h3>
              
              <p className="text-slate-500 mb-8 text-sm leading-relaxed font-medium flex-grow">
                {cat.desc}
              </p>

              <div className="flex items-center gap-4 py-4 border-t border-slate-50 mb-6">
                <Package size={18} className="text-slate-400" />
                <span className="text-xs font-bold text-slate-600">{cat.itemCount}</span>
              </div>

              <NavLink 
                to={cat.path} 
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 group-hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
              >
                <ShoppingBag size={18} />
                Explore Products
              </NavLink>
            </motion.div>
          ))}
        </div>

        {/* =========================================
            3. GLOBAL QUALITY STANDARDS
        ========================================= */}
        <div className="mt-24 p-10 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
             <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                <Microscope size={32} />
             </div>
             <div className="text-left">
                <h4 className="text-lg font-bold text-slate-900">Metagenomic Stability Testing</h4>
                <p className="text-sm text-slate-500">Every 2026 batch is verified for microbial viability and shelf-life stability.</p>
             </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-full border border-slate-200">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-700">ISO 9001:2015 Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;