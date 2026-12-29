import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../../context/AppContext';
import { 
  Mail, Phone, MapPin, MessageSquare, 
  Clock, Globe, ArrowRight, Send, CheckCircle,
  ShieldCheck, Zap
} from 'lucide-react';

const ContactPage = () => {
  const { currentCulture } = useApp();
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white overflow-hidden">
      {/* =========================================
          1. HEADER (Corporate Layout)
      ========================================= */}
      <section className="pt-40 pb-24 bg-[var(--color-primary-light)] relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <Globe size={1000} className="absolute -right-20 -top-20" />
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[var(--color-primary)]/10 mb-6 shadow-sm">
              <Zap size={14} className="text-[var(--color-gold)]" />
              <span className="text-[var(--color-primary)] font-black text-[10px] uppercase tracking-widest">Global Partnerships</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-[var(--color-primary)] mb-8 tracking-tighter">
              Connect with <span className="text-gradient-green">Animora.</span>
            </h1>
            <p className="text-xl text-[var(--color-neutral-700)] max-w-2xl mx-auto leading-relaxed">
              Whether you are an industrial fishery owner or a nursery distributor, 
              our technical formulation team is ready to assist your growth.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            
            {/* =========================================
                2. CONTACT INFO (Biotech Styling)
            ========================================= */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h3 className="text-3xl font-black text-[var(--color-primary)] tracking-tight">Corporate Headquarters</h3>
                  <div className="w-16 h-1 bg-[var(--color-secondary)] rounded-full" />
                </div>
                
                <div className="space-y-8">
                  {[
                    { icon: <MapPin />, title: "Location", detail: "Animora Probiotic & Supplement Formulation LLP\nBiotech Innovation Hub, Sector 14\nIndustrial Area, India" },
                    { icon: <Mail />, title: "Digital Enquiries", detail: "sales@animora.in\npartnerships@animora.in" },
                    { icon: <Clock />, title: "Operational Hours", detail: "Monday – Saturday: 09:00 – 18:00 IST" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-8 group">
                      <div className="w-14 h-14 bg-white border border-[var(--border-soft)] shadow-md rounded-2xl flex items-center justify-center text-[var(--color-secondary)] shrink-0 group-hover:bg-[var(--color-secondary)] group-hover:text-white transition-all duration-500">
                        {item.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-black text-[var(--color-primary)] uppercase text-xs tracking-widest">{item.title}</h4>
                        <p className="text-[var(--color-neutral-700)] text-base whitespace-pre-line leading-relaxed font-medium">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WHATSAPP CTA (Executive Gradient) */}
              <div className="p-10 bg-[var(--color-primary)] rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-700">
                  <MessageSquare size={220} />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-[var(--color-secondary)] rounded-xl flex items-center justify-center mb-6">
                    <MessageSquare size={24} className="text-white" />
                  </div>
                  <h4 className="text-2xl font-black mb-3">Instant Technical Help</h4>
                  <p className="text-white/70 text-base mb-8 font-medium">Chat directly with our probiotic specialists for dosage and application guidance.</p>
                  <button className="bg-white text-[var(--color-primary)] px-8 py-4 rounded-full font-black text-sm flex items-center gap-3 hover:bg-[var(--color-gold)] hover:text-white transition-all shadow-xl active:scale-95">
                    START CONSULTATION <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* =========================================
                3. INQUIRY FORM (Professional Card)
            ========================================= */}
            <div className="lg:col-span-7">
              <div className="card-professional p-8 md:p-14 bg-white rounded-[3rem] border border-[var(--border-soft)] shadow-[0_40px_80px_-20px_rgba(11,61,46,0.1)]">
                {!formSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">Full Name</label>
                        <input type="text" placeholder="e.g. Alexander Thorne" className="w-full bg-[var(--color-primary-light)] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold transition-all" required />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">Contact Number</label>
                        <input type="tel" placeholder="+91 ..." className="w-full bg-[var(--color-primary-light)] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold transition-all" required />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">Interest Vertical</label>
                      <select className="w-full bg-[var(--color-primary-light)] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold appearance-none cursor-pointer transition-all">
                        <option>Fishery Probiotics (Active)</option>
                        <option>Tree Nursery (Phase II)</option>
                        <option>Hatchery Systems (Phase III)</option>
                        <option>Custom OEM Formulation</option>
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-black text-[var(--color-primary)] uppercase tracking-widest">Requirement Details</label>
                      <textarea rows="5" placeholder="Please specify your pond capacity or distribution interest..." className="w-full bg-[var(--color-primary-light)] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-[var(--color-secondary)]/30 font-bold resize-none transition-all"></textarea>
                    </div>

                    <button type="submit" className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-4 group">
                      SUBMIT ENQUIRY 
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                    
                    <p className="text-center text-[10px] text-[var(--color-neutral-500)] font-bold uppercase tracking-widest">
                      <ShieldCheck className="inline mr-1 text-[var(--color-secondary)]" size={12} /> Data protected under Animora privacy protocols
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-24 space-y-8 animate-in fade-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] rounded-full flex items-center justify-center mx-auto ring-8 ring-[var(--color-secondary)]/5">
                      <CheckCircle size={56} />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-4xl font-black text-[var(--color-primary)] tracking-tight">Transmission Successful</h3>
                      <p className="text-[var(--color-neutral-700)] text-lg font-medium">Our technical specialists will contact you within 24 business hours.</p>
                    </div>
                    <button 
                      onClick={() => setFormSubmitted(false)} 
                      className="text-[var(--color-secondary)] font-black text-sm uppercase tracking-widest hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. DEALER LOCATOR (MNC Style)
      ========================================= */}
      <section className="py-32 bg-[var(--color-primary-light)] mb-3.5 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
            <Globe size={1000} className="absolute -right-40 -top-40 text-secondary" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-secondary mb-10 tracking-tight">
                Global Distribution <span className="text-[var(--color-gold)]">Network</span>
            </h2>
            <p className="text-secondary/70 max-w-2xl mx-auto mb-16 text-lg font-medium leading-relaxed">
                Animora high-CFU formulations are distributed through 500+ authorized dealers across the region. 
                Enter your area code to find the nearest certified distribution hub.
            </p>
            <div className="flex flex-col sm:flex-row max-w-lg mx-auto bg-white/10 backdrop-blur-md p-3 rounded-[2.5rem] border border-white/20 shadow-2xl">
                <input 
                  type="text" 
                  placeholder="Enter Pincode / Postal Code" 
                  className="flex-grow px-8 py-4 outline-none text-secondary placeholder:text-secondary/40 font-bold border-none !bg-transparent text-lg" 
                />
                <button className="bg-[var(--color-gold)] text-secondary px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-white transition-all active:scale-95">
                  Search
                </button>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;