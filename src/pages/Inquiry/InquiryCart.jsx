import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShoppingBag, 
  Send, 
  Trash2, 
  FileText, 
  ShieldCheck, 
  ArrowLeft,
  ClipboardList
} from 'lucide-react';
import { Link } from 'react-router-dom';

const InquiryCart = () => {
  const { inquiryCount } = useApp();

  return (
    <div className="pt-44 pb-32 bg-[var(--color-primary-light)] min-h-screen relative overflow-hidden">
      {/* Decorative Branding */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-[var(--color-secondary)]/5 rounded-bl-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        {/* Navigation Breadcrumb */}
        <Link to="/products" className="inline-flex items-center gap-2 text-[var(--color-primary)] font-black text-xs uppercase tracking-widest mb-8 hover:text-[var(--color-secondary)] transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Formulation Catalog
        </Link>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          
          {/* =========================================
              1. INQUIRY LIST (Main Section)
          ========================================= */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-professional p-10 bg-white rounded-[3rem] border border-[var(--border-soft)] shadow-[0_30px_60px_-15px_rgba(11,61,46,0.08)]">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-[var(--color-primary)] text-white rounded-2xl shadow-lg shadow-[var(--color-primary)]/20">
                    <ClipboardList size={24} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-[var(--color-primary)] tracking-tighter">Inquiry List</h2>
                    <p className="text-[10px] font-bold text-[var(--color-secondary)] uppercase tracking-[0.2em]">Procurement Pipeline</p>
                  </div>
                </div>
                {inquiryCount > 0 && (
                   <span className="text-[var(--color-neutral-400)] text-xs font-bold uppercase tracking-widest">
                    {inquiryCount} Item(s) Selected
                   </span>
                )}
              </div>

              {inquiryCount > 0 ? (
                <div className="space-y-8">
                  {/* Summary Box */}
                  <div className="p-8 bg-[var(--color-primary-light)] rounded-[2rem] border border-[var(--color-primary)]/5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--color-secondary)] shrink-0 border border-[var(--color-primary)]/10">
                        <FileText size={20} />
                      </div>
                      <div>
                        <h4 className="font-black text-[var(--color-primary)] text-lg mb-1 tracking-tight">Technical Request Summary</h4>
                        <p className="text-sm text-[var(--color-neutral-500)] leading-relaxed">
                          Your inquiry includes requests for <span className="text-[var(--color-primary)] font-bold">Commercial Quotes</span>, 
                          <span className="text-[var(--color-primary)] font-bold"> Certificate of Analysis (COA)</span>, 
                          and batch-specific <span className="text-[var(--color-primary)] font-bold">CFU Validation reports.</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Note on Bulk Orders */}
                  <div className="flex items-center gap-3 p-4 bg-white border border-[var(--border-soft)] rounded-2xl">
                    <ShieldCheck className="text-[var(--color-secondary)]" size={18} />
                    <p className="text-[11px] font-black text-[var(--color-primary)] uppercase tracking-widest opacity-60">
                      All orders are processed under Animora LLP Standard Compliance
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 space-y-6">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag size={40} className="text-slate-200" />
                  </div>
                  <p className="text-[var(--color-neutral-500)] font-medium text-lg italic">Your procurement list is currently empty.</p>
                  <Link 
                    to="/products" 
                    className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-[var(--color-secondary)] transition-all active:scale-95 shadow-xl"
                  >
                    View Products
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* =========================================
              2. SUBMISSION SIDEBAR
          ========================================= */}
          {inquiryCount > 0 && (
            <div className="lg:col-span-1">
              <div className="sticky top-32 p-10 bg-[var(--color-primary)] rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-secondary)] opacity-10 blur-[60px] rounded-full -mr-16 -mt-16" />
                
                <h3 className="text-2xl font-black mb-6 tracking-tight relative z-10">Next Steps</h3>
                
                <div className="space-y-6 relative z-10">
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-[var(--color-primary)] text-[10px] font-black">1</div>
                    <p className="text-sm text-white/70 leading-snug">Confirm your product list</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-[var(--color-primary)] text-[10px] font-black">2</div>
                    <p className="text-sm text-white/70 leading-snug">Provide facility details</p>
                  </div>
                  <div className="flex gap-4 pb-4">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-secondary)] flex items-center justify-center text-[var(--color-primary)] text-[10px] font-black">3</div>
                    <p className="text-sm text-white/70 leading-snug">Receive quote via email</p>
                  </div>

                  <button className="w-full bg-[var(--color-gold)] text-[var(--color-primary)] py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl hover:-translate-y-1 active:scale-95">
                    GENERATE REQUEST <Send size={18} />
                  </button>
                  
                  <p className="text-[9px] text-center text-white/40 font-bold uppercase tracking-widest mt-4">
                    Verified LLP Business Protocol
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default InquiryCart;