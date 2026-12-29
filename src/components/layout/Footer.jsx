import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Facebook, ArrowUpRight, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-primary)] text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Branding Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-secondary)] opacity-[0.03] blur-[100px] rounded-full -mr-48 -mt-48" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* =========================================
             1. CORPORATE IDENTITY
          ========================================= */}
          <div className="space-y-8">
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-tighter text-white">
                ANIMORA
              </span>
              <span className="text-[11px] font-bold text-[var(--color-secondary)] uppercase tracking-[0.3em] leading-none">
                PROBIOTIC SCIENCE
              </span>
            </div>
            
            <p className="text-white/70 text-base leading-relaxed max-w-xs">
              Pioneering metagenomic microbial solutions for sustainable aquaculture and high-yield ecosystem restoration.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-[var(--color-secondary)] hover:border-transparent transition-all duration-300 group">
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-[var(--color-secondary)] hover:border-transparent transition-all duration-300 group">
                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* =========================================
             2. CORE VERTICALS
          ========================================= */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-[0.2em] mb-8 text-white/50">Core Verticals</h4>
            <ul className="space-y-5">
              <li>
                <NavLink to="/products" className="text-white/80 hover:text-[var(--color-secondary)] flex items-center gap-2 transition-colors font-bold text-sm group">
                  Aquaculture Probiotics 
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className="text-white/80 hover:text-[var(--color-secondary)] flex items-center gap-2 transition-colors font-bold text-sm group">
                  Bio-remediation Systems 
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="text-white/80 hover:text-[var(--color-secondary)] flex items-center gap-2 transition-colors font-bold text-sm group">
                  Soil Health Analytics 
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className="text-white/80 hover:text-[var(--color-secondary)] flex items-center gap-2 transition-colors font-bold text-sm group">
                  Custom Fermentation
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                </NavLink>
              </li>
            </ul>
          </div>

          {/* =========================================
             3. INNOVATION PIPELINE (Executive Gold)
          ========================================= */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-[0.2em] mb-8 text-[var(--color-gold)]">R&D Pipeline 2026</h4>
            <ul className="space-y-6">
              <li className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm">Hatchery Bio-Shield</span>
                  <span className="text-[9px] bg-[var(--color-gold)]/20 text-[var(--color-gold)] px-2 py-0.5 rounded-md font-black uppercase">Q3 Release</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-[var(--color-gold)]" />
                </div>
              </li>
              <li className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm">Metagenomic Mapping</span>
                  <span className="text-[9px] bg-white/10 text-white/50 px-2 py-0.5 rounded-md font-black uppercase">Beta Testing</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-1/2 h-full bg-[var(--color-secondary)]" />
                </div>
              </li>
              <li className="flex items-center gap-2 text-white/40 text-xs font-bold italic">
                <ShieldCheck size={14} /> ISO 22000 Certification Pending
              </li>
            </ul>
          </div>

          {/* =========================================
             4. GLOBAL HQ DETAILS
          ========================================= */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-[0.2em] mb-8 text-white/50">Global HQ</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-[var(--color-secondary)] shrink-0" size={20} />
                <span className="text-white/80 text-sm font-medium leading-relaxed">
                  Animora Formulations LLP,<br/>
                  Biotech Innovation Hub, Sector 14,<br/>
                  Industrial Area, India
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-[var(--color-secondary)] shrink-0" size={20} />
                <span className="text-white/80 text-sm font-bold">+91 000 000 0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-[var(--color-secondary)] shrink-0" size={20} />
                <span className="text-white/80 text-sm font-bold">corporate@animora.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* =========================================
           BOTTOM BAR & LEGAL
        ========================================= */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <p className="text-xs text-white/40 font-medium">
              © 2026 Animora Probiotic & Supplement Formulation LLP. 
            </p>
            <p className="text-[10px] text-white/20 uppercase tracking-widest font-black">
              Registration No: ALP-000-2026-IN
            </p>
          </div>

          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/40 hover:text-white transition-colors font-bold uppercase tracking-wider">Privacy Policy</a>
            <a href="#" className="text-xs text-white/40 hover:text-white transition-colors font-bold uppercase tracking-wider">Compliance</a>
            <a href="#" className="text-xs text-white/40 hover:text-white transition-colors font-bold uppercase tracking-wider">Dealers Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;