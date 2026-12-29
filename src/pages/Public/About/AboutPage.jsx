import React from 'react';
import { motion } from 'framer-motion';
import { 
  History, 
  Target, 
  Users, 
  Microscope, 
  Globe2, 
  Award, 
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-white overflow-hidden">
      {/* =========================================
          1. VISIONARY HEADER (Corporate Biotech)
      ========================================= */}
      <section className="relative py-32 bg-[var(--color-primary-light)] overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-secondary)]/5 rounded-l-full blur-[120px] -mr-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-gold)]/10 rounded-full blur-[80px] -ml-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-1 bg-[var(--color-secondary)] rounded-full" />
              <span className="text-[var(--color-primary)] font-black uppercase tracking-[0.3em] text-sm">Our Identity</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-[var(--color-primary)] mb-8 leading-[1.1] tracking-tighter">
              Engineering the <br />
              <span className="text-gradient-green">Future of Biosystems.</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--color-neutral-700)] leading-relaxed font-medium">
              Animora Probiotic & Supplement Formulation LLP is more than a manufacturer. 
              We are a research-first collective dedicated to solving complex 
              biological challenges through metagenomic precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          2. THE LLP ADVANTAGE (High-End Corporate)
      ========================================= */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative z-10 overflow-hidden rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(11,61,46,0.2)]">
              <img 
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop" 
                alt="Scientific Research" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Executive Gold Accent Circle */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[var(--color-gold-light)] rounded-full z-0 flex items-center justify-center border border-[var(--color-gold)]/20">
               <div className="w-32 h-32 bg-[var(--color-gold)]/10 rounded-full animate-pulse" />
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary)] tracking-tight">
              The Animora Legacy
            </h2>
            <div className="w-20 h-2 bg-[var(--color-secondary)] rounded-full" />
            
            <p className="text-[var(--color-neutral-700)] text-lg leading-relaxed">
              Operating as a **Limited Liability Partnership (LLP)**, we bridge the gap between 
              academic research and commercial application. Our formulations are the gold standard in 
              high-density fishery cultures where biosecurity is paramount.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                "Metagenomic Strain Selection",
                "Industrial Grade CFU Potency",
                "Zero-Antibiotic Methodology",
                "Custom OEM Capabilities"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--color-primary-light)] border border-[var(--color-primary)]/5 hover:border-[var(--color-secondary)]/30 transition-colors">
                  <ShieldCheck className="text-[var(--color-secondary)] shrink-0" size={24} />
                  <span className="text-[var(--color-primary)] font-bold text-sm leading-tight">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          3. STRATEGIC PILLARS (Dark Executive Bar)
      ========================================= */}
      <section className="py-24 bg-[var(--color-primary)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { val: "98%", label: "Survival Rate Success" },
              { val: "15+", label: "Exclusive Strains" },
              { val: "500+", label: "Verified Dealers" },
              { val: "2026", label: "Global Footprint" }
            ].map((stat, i) => (
              <div key={i} className="space-y-3 group">
                <div className="text-5xl md:text-6xl font-black text-[var(--color-gold)] group-hover:scale-110 transition-transform duration-300">
                  {stat.val}
                </div>
                <div className="text-xs uppercase tracking-[0.3em] text-white/50 font-black">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          4. GROWTH ROADMAP (Professional timeline)
      ========================================= */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-black text-[var(--color-primary)] tracking-tight mb-6">Growth Roadmap</h2>
              <p className="text-xl text-[var(--color-neutral-500)]">Strategically expanding our biological footprint across sectors.</p>
            </div>
            <div className="hidden md:block w-32 h-px bg-[var(--color-neutral-200)] mb-6" />
          </div>

          <div className="max-w-5xl mx-auto space-y-10">
            {/* Active Phase */}
            <div className="flex flex-col md:flex-row gap-10 items-stretch">
              <div className="md:w-1/4 flex flex-col justify-center">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[var(--color-secondary)] rounded-full animate-ping" />
                  <span className="text-[var(--color-secondary)] font-black text-2xl tracking-tighter uppercase">Current</span>
                </div>
              </div>
              <div className="md:w-3/4 p-10 card-professional border-l-[12px] border-[var(--color-secondary)] bg-[var(--color-primary-light)]/30">
                <h3 className="text-2xl font-black text-[var(--color-primary)] mb-4">Aquaculture Dominance</h3>
                <p className="text-[var(--color-neutral-700)] text-lg leading-relaxed">
                  Leading the fishery market with metagenomic gut-probiotics and bio-remediators engineered for high-salinity intensive farming.
                </p>
              </div>
            </div>

            {/* Future Phases */}
            {[
              { phase: "Phase II", title: "Terrestrial Cultures", desc: "Developing microbial soil inoculants and endophytic growth promoters for high-value nurseries and forestry restoration.", color: "var(--color-gold)" },
              { phase: "Phase III", title: "Hatchery Genetics", desc: "Implementing advanced bio-security formulations for sensitive broodstock management and hatchery larval health.", color: "var(--color-neutral-200)" }
            ].map((p, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-10 items-stretch opacity-60 hover:opacity-100 transition-opacity">
                <div className="md:w-1/4 flex flex-col justify-center">
                  <span className="text-[var(--color-neutral-500)] font-black text-2xl tracking-tighter uppercase">{p.phase}</span>
                </div>
                <div className="md:w-3/4 p-10 card-professional border-l-[12px] border-slate-200">
                  <h3 className="text-2xl font-black text-[var(--color-primary)] mb-4">{p.title}</h3>
                  <p className="text-[var(--color-neutral-700)] text-lg leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          5. SCIENTIFIC INTEGRITY (R&D Emphasis)
      ========================================= */}
      <section className="py-32 bg-[var(--section-soft-green)]">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto mb-20">
            <Zap className="text-[var(--color-gold)] mx-auto mb-6" size={48} />
            <h2 className="text-5xl font-black text-[var(--color-primary)] mb-8 tracking-tight">Scientific Integrity</h2>
            <p className="text-2xl text-[var(--color-neutral-700)] italic font-medium leading-relaxed">
              "We don't just formulate; we validate. Every Animora strain undergoes rigorous genomic stability testing before field deployment."
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: <Microscope size={44} />, title: "In-House R&D", desc: "Continuous batch-to-batch fermentation stability analysis." },
              { icon: <Globe2 size={44} />, title: "Base Purity", desc: "Importing pharmaceutical-grade active ingredients for maximum potency." },
              { icon: <Award size={44} />, title: "Corporate Governance", desc: "Transparency-first LLP model ensuring high accountability." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-transparent hover:border-[var(--color-secondary)] transition-all duration-300 group hover:-translate-y-2">
                <div className="text-[var(--color-secondary)] mb-6 flex justify-center group-hover:scale-110 transition-transform duration-500">{feature.icon}</div>
                <h4 className="text-xl font-black text-[var(--color-primary)] mb-4 uppercase tracking-wider">{feature.title}</h4>
                <div className="w-10 h-1 bg-[var(--color-gold)] mx-auto mb-4" />
                <p className="text-[var(--color-neutral-500)] font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;