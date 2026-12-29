import React from 'react';
import { motion } from 'framer-motion';
import { 
  FlaskConical, 
  Truck, 
  Settings2, 
  ShieldCheck, 
  Microscope, 
  Users,
  ArrowRight,
  TestTube2
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const ServicesPage = () => {
  const services = [
    {
      title: "Custom Formulation (OEM)",
      desc: "Bespoke microbial blending for industrial partners. We adjust CFU counts and strain ratios to meet specific environmental challenges.",
      icon: <Settings2 size={40} />,
      features: ["Custom Branding", "Exclusive Strain Access", "Bulk Packaging"]
    },
    {
      title: "Metagenomic Analysis",
      desc: "Advanced pond-side diagnostic services to identify pathogenic loads before they impact your yield.",
      icon: <Microscope size={40} />,
      features: ["Vibrio Profiling", "Water Quality Mapping", "Soil Health Audit"]
    },
    {
      title: "Supply Chain & Logistics",
      desc: "Optimized cold-chain logistics ensuring that live probiotic cultures remain viable from our lab to your pond.",
      icon: <Truck size={40} />,
      features: ["Temperature Controlled", "Real-time Tracking", "PAN India Delivery"]
    }
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* =========================================
          1. HERO SECTION
      ========================================= */}
      <section className="pt-44 pb-24 bg-[var(--color-primary-light)] relative">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] mb-4 block">
              Professional Solutions
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-[var(--color-primary)] mb-8 tracking-tighter">
              The LLP <span className="text-gradient-green">Advantage.</span>
            </h1>
            <p className="text-xl text-[var(--color-neutral-700)] max-w-2xl mx-auto leading-relaxed">
              We provide more than just supplements. We offer a technical ecosystem 
              designed to stabilize and scale commercial biosystems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          2. CORE SERVICES GRID
      ========================================= */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {services.map((service, i) => (
              <div key={i} className="card-professional p-12 bg-white border border-[var(--border-soft)] hover:border-[var(--color-secondary)] transition-all group">
                <div className="text-[var(--color-secondary)] mb-8 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black text-[var(--color-primary)] mb-4 uppercase tracking-tight">
                  {service.title}
                </h3>
                <p className="text-[var(--color-neutral-500)] mb-8 text-sm leading-relaxed font-medium">
                  {service.desc}
                </p>
                <ul className="space-y-3 mb-10">
                  {service.features.map(feat => (
                    <li key={feat} className="flex items-center gap-3 text-xs font-black text-[var(--color-primary)] opacity-70">
                      <ShieldCheck size={16} className="text-[var(--color-secondary)]" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          3. R&D PARTNERSHIP (CTA)
      ========================================= */}
      <section className="py-24 bg-[var(--color-primary)] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-white max-w-xl">
              <h2 className="text-4xl font-black mb-6 tracking-tight">Technical Partnership</h2>
              <p className="text-white/70 text-lg font-medium leading-relaxed">
                Looking for exclusive formulation rights for your region? Animora LLP partners 
                with select distributors to create localized microbial solutions.
              </p>
            </div>
            <NavLink 
              to="/contact-sales" 
              className="bg-[var(--color-gold)] text-[var(--color-primary)] px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all shadow-2xl flex items-center gap-3"
            >
              Request Consultation <ArrowRight size={18} />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;