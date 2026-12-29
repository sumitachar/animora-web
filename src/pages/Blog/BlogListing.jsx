import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  ArrowRight, 
  Search, 
  Microscope, 
  TrendingUp, 
  FileText 
} from 'lucide-react';

const BlogListing = () => {
  const blogs = [
    { 
      title: "Metagenomic Approaches to Ammonia Neutralization in Intensive Aquaculture", 
      date: "Feb 15, 2026", 
      slug: "ammonia-control", 
      category: "Technical Paper",
      excerpt: "Analyzing the enzymatic pathways of Bacillus strains in high-salinity summer pond environments.",
      readTime: "12 Min"
    },
    { 
      title: "Optimizing FCR: The Bio-Available Supplementation Advantage", 
      date: "Jan 28, 2026", 
      slug: "bacillus-benefits", 
      category: "Field Study",
      excerpt: "Comparative analysis of traditional feeding vs. probiotic-integrated supplementation in L. Vannamei.",
      readTime: "8 Min"
    },
    { 
      title: "Soil Remediation: Restoring Microbial Diversity in Depleted Nurseries", 
      date: "Jan 12, 2026", 
      slug: "soil-remediation", 
      category: "R&D Insight",
      excerpt: "How Phase II microbial inoculants are performing in high-value fruit nursery pilot programs.",
      readTime: "10 Min"
    }
  ];

  return (
    <div className="pt-44 pb-32 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* =========================================
            1. HUB HEADER & SEARCH
        ========================================= */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-1 bg-[var(--color-secondary)] rounded-full" />
              <span className="text-[var(--color-primary)] font-black uppercase tracking-[0.3em] text-xs">Knowledge Center</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-[var(--color-primary)] mb-6 tracking-tighter leading-tight">
              Biotech <span className="text-gradient-green">Intelligence.</span>
            </h1>
            <p className="text-xl text-[var(--color-neutral-700)] font-medium leading-relaxed max-w-2xl">
              Access the latest field studies, metagenomic analyses, and probiotic 
              formulation breakthroughs from the Animora R&D lab.
            </p>
          </div>

          {/* Search Filter Concept */}
          <div className="w-full lg:w-80 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-neutral-400)] group-focus-within:text-[var(--color-secondary)] transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search Research..." 
              className="w-full bg-[var(--color-primary-light)] border-none rounded-2xl pl-12 pr-6 py-4 outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold transition-all"
            />
          </div>
        </div>

        {/* =========================================
            2. FEATURED RESEARCH (Large Hero Card)
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24 group relative overflow-hidden rounded-[3.5rem] bg-[var(--color-primary)] p-8 md:p-16 text-white shadow-2xl"
        >
          <div className="absolute right-0 top-0 w-1/2 h-full bg-[var(--color-secondary)] opacity-10 blur-[120px] rounded-full translate-x-1/2" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-[var(--color-gold)] font-black text-xs uppercase tracking-widest border border-[var(--color-gold)]/30 px-4 py-1.5 rounded-full bg-[var(--color-gold)]/5">
                <TrendingUp size={14} /> Trending Research
              </span>
              <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
                2026 Metagenomic Stability Report: Aquatic Ecosystems
              </h2>
              <p className="text-white/70 text-lg font-medium leading-relaxed max-w-lg">
                An exhaustive look into how microbial diversity impacts pond resilience during extreme temperature fluctuations in the summer harvest.
              </p>
              <NavLink 
                to="/blog/stability-report-2026" 
                className="inline-flex items-center gap-4 bg-[var(--color-secondary)] text-white px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white hover:text-[var(--color-primary)] transition-all active:scale-95 shadow-xl shadow-black/20"
              >
                Read Full Paper <ArrowRight size={18} />
              </NavLink>
            </div>
            
            <div className="hidden lg:block">
              <div className="aspect-video bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-sm flex items-center justify-center">
                 <Microscope size={120} className="text-white/10 group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* =========================================
            3. ARTICLE FEED
        ========================================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogs.map((blog, i) => (
            <motion.div 
              key={blog.slug} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <NavLink to={`/blog/${blog.slug}`}>
                <div className="h-72 bg-[var(--color-primary-light)] rounded-[2.5rem] mb-8 relative overflow-hidden border border-[var(--border-soft)] group-hover:border-[var(--color-secondary)] transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center text-[var(--color-primary)] opacity-5 group-hover:scale-125 transition-transform duration-700">
                    <FileText size={100} />
                  </div>
                  
                  {/* Category Tag Overlay */}
                  <div className="absolute top-6 left-6">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-[var(--color-primary)] shadow-sm">
                      {blog.category}
                    </span>
                  </div>
                </div>
              </NavLink>

              <div className="px-4 space-y-4">
                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-[var(--color-neutral-400)]">
                  <span>{blog.date}</span>
                  <div className="w-1.5 h-1.5 bg-[var(--color-secondary)] rounded-full" />
                  <span>{blog.readTime} Read</span>
                </div>
                
                <NavLink to={`/blog/${blog.slug}`}>
                  <h3 className="text-2xl font-black text-[var(--color-primary)] leading-tight tracking-tight group-hover:text-[var(--color-secondary)] transition-colors">
                    {blog.title}
                  </h3>
                </NavLink>

                <p className="text-[var(--color-neutral-500)] font-medium text-sm leading-relaxed">
                  {blog.excerpt}
                </p>

                <NavLink 
                  to={`/blog/${blog.slug}`} 
                  className="inline-flex items-center gap-2 font-black text-[var(--color-primary)] text-xs uppercase tracking-widest pt-4 group-hover:gap-4 transition-all"
                >
                  Explore Study <ArrowRight size={16} className="text-[var(--color-secondary)]" />
                </NavLink>
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================================
            4. NEWSLETTER / SUBSCRIBE CTA
        ========================================= */}
        <div className="mt-32 p-12 bg-[var(--color-primary-light)] rounded-[3.5rem] border border-[var(--color-primary)]/5 text-center relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 opacity-5">
            <BookOpen size={240} className="text-[var(--color-primary)]" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl font-black text-[var(--color-primary)] mb-4 tracking-tighter">Stay Notified on Lab Releases.</h3>
            <p className="text-[var(--color-neutral-500)] font-medium mb-10 max-w-lg mx-auto leading-relaxed text-lg">
              Receive high-authority research papers and field trial updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input 
                type="email" 
                placeholder="Corporate Email Address" 
                className="flex-grow px-8 py-4 bg-white rounded-full border border-[var(--border-soft)] outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold"
              />
              <button className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[var(--color-secondary)] transition-all active:scale-95 shadow-lg shadow-[var(--color-primary)]/20">
                Subscribe
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogListing;