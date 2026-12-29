import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  Share2, 
  Download, 
  BookOpen, 
  Microscope,
  Quote,
  ShieldCheck
} from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();

  // Utility to format slug for display
  const title = slug ? slug.replace(/-/g, ' ') : "Scientific Formulation Analysis";

  return (
    <div className="pt-44 pb-32 bg-white min-h-screen relative overflow-hidden">
      {/* Structural Backdrop */}
      <div className="absolute top-0 right-0 w-1/4 h-screen bg-[var(--color-primary-light)]/30 -z-10" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        
        {/* =========================================
            1. NAVIGATION & UTILITIES
        ========================================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <Link 
            to="/blog" 
            className="flex items-center gap-3 text-[var(--color-primary)] font-black text-xs uppercase tracking-[0.2em] group"
          >
            <div className="w-8 h-8 rounded-full border border-[var(--color-primary)]/10 flex items-center justify-center group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all">
              <ArrowLeft size={16} />
            </div>
            Back to Research Center
          </Link>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-soft)] text-xs font-bold text-[var(--color-neutral-500)] hover:bg-[var(--color-primary-light)] transition-all">
              <Share2 size={14} /> Share Article
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold hover:bg-[var(--color-secondary)] transition-all shadow-lg shadow-[var(--color-primary)]/20">
              <Download size={14} /> Download PDF
            </button>
          </div>
        </div>

        {/* =========================================
            2. ARTICLE HEADER
        ========================================= */}
        <header className="mb-16">
          <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-[var(--color-secondary)] mb-6">
            <span className="flex items-center gap-2 bg-[var(--color-secondary)]/10 px-3 py-1 rounded-md">
              <Microscope size={14} /> Research Paper
            </span>
            <span className="flex items-center gap-2 text-[var(--color-neutral-400)]">
              <Calendar size={14} /> Feb 18, 2026
            </span>
            <span className="flex items-center gap-2 text-[var(--color-neutral-400)]">
              <Clock size={14} /> 8 Min Technical Read
            </span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] text-[var(--color-primary)] tracking-tighter capitalize mb-8">
            The Role of <span className="text-gradient-green text-italic">Bacillus</span> in {title}
          </h1>

          <div className="flex items-center gap-4 p-6 bg-[var(--color-primary-light)] rounded-3xl border border-[var(--color-primary)]/5">
            <div className="w-12 h-12 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-[var(--color-gold)] font-black shadow-inner">
              A
            </div>
            <div>
              <p className="text-[var(--color-primary)] font-black text-sm">Animora R&D Division</p>
              <p className="text-[var(--color-neutral-500)] text-xs font-bold">Microbial Formulation LLP — India HQ</p>
            </div>
          </div>
        </header>

        {/* =========================================
            3. FEATURED IMAGE / ABSTRACT
        ========================================= */}
        <div className="relative mb-20 group">
          <div className="aspect-[21/9] bg-slate-100 rounded-[3.5rem] overflow-hidden border border-[var(--border-soft)]">
            <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] opacity-10 flex items-center justify-center italic text-[var(--color-primary)]/20 font-black text-3xl">
              MICROBIAL MAPPING VISUALIZATION
            </div>
          </div>
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90%] bg-white p-10 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(11,61,46,0.12)] border border-[var(--border-soft)]">
            <h4 className="flex items-center gap-2 font-black text-[var(--color-primary)] uppercase text-xs tracking-widest mb-4">
              <BookOpen size={16} className="text-[var(--color-secondary)]" /> Abstract
            </h4>
            <p className="text-[var(--color-neutral-700)] text-lg leading-relaxed italic font-medium">
              "This technical bulletin examines the enzymatic decomposition pathways of Bacillus strains in intensive aquaculture, specifically focusing on the competitive exclusion of Vibrio species."
            </p>
          </div>
        </div>

        {/* =========================================
            4. ARTICLE CONTENT
        ========================================= */}
        <article className="mt-28 space-y-12">
          <div className="flex flex-col md:flex-row gap-16">
            {/* Sidebar for highlights */}
            <aside className="md:w-1/3 space-y-10">
              <div className="p-8 border-l-4 border-[var(--color-gold)] bg-[var(--color-gold-light)]/30 rounded-r-3xl">
                <Quote size={32} className="text-[var(--color-gold)] mb-4" />
                <p className="text-[var(--color-primary)] font-bold italic leading-relaxed">
                  "Metagenomic stability is the primary indicator of pond health in high-salinity environments."
                </p>
              </div>
              <div className="space-y-4">
                <h5 className="font-black text-xs uppercase tracking-widest text-[var(--color-primary)]">Key Findings</h5>
                <ul className="space-y-3">
                  {['Ammonia Reduction: 68%', 'FCR Optimization: 12%', 'Pathogen Inhibition: 92%'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm font-bold text-[var(--color-neutral-700)]">
                      <div className="w-1.5 h-1.5 bg-[var(--color-secondary)] rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Main Text */}
            <div className="md:w-2/3 prose prose-lg prose-slate max-w-none text-[var(--color-neutral-700)] leading-loose">
              <p className="first-letter:text-6xl first-letter:font-black first-letter:text-[var(--color-primary)] first-letter:mr-3 first-letter:float-left">
                Probiotics are not merely additives; they are high-precision biological tools. 
                In the context of modern aquaculture, maintaining a resilient microbial community 
                serves as the critical buffer between sustainable profit and systemic biological failure.
              </p>
              
              <h3 className="text-3xl font-black text-[var(--color-primary)] tracking-tight mt-12 mb-6">
                1. Metagenomic Ammonia Neutralization
              </h3>
              <p>
                Our laboratory research into the 2026 batch of <strong>Aqua-Pro Gut</strong> demonstrates that specific 
                strains of <em>Bacillus subtilis</em> effectively compete with deleterious anaerobic bacteria. 
                By secreting extracellular enzymes, these microbes accelerate the nitrogen cycle without 
                triggering oxygen crashes.
              </p>

              

              <p className="mt-8">
                Furthermore, the implementation of a proprietary fermentation stabilization process 
                ensures that the colony forming units (CFU) remain viable even under extreme 
                temperature fluctuations common in coastal farming regions.
              </p>
            </div>
          </div>
        </article>

        {/* =========================================
            5. TECHNICAL FOOTER
        ========================================= */}
        <footer className="mt-24 pt-12 border-t border-[var(--border-soft)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] rounded-full flex items-center justify-center">
                  <ShieldCheck size={24} />
               </div>
               <p className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">
                 Validated by Animora Formulation Lab — Q1 2026
               </p>
            </div>
            <Link to="/contact-sales" className="btn-primary py-4 px-8 text-xs">
              REQUEST FULL TECHNICAL WHITE-PAPER
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default BlogDetail;