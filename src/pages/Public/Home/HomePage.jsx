import React, { useCallback, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  Dna,
  Microscope,
  Database,
  Activity,
  ArrowUpRight,
  Play,
  Beaker,
  ShieldCheck,
  Zap,
  Globe,
  ChevronRight,
  Binary,
  Fish,
  Sprout,
  Award,
  FlaskConical,
  ChevronLeft,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const HomePage = () => {
  const { addToInquiry } = useApp();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(null);

  // Carousel Data – using free Mixkit videos
  const slides = [
    {
      video:
        "https://assets.mixkit.co/videos/preview/mixkit-microscopic-view-of-cells-and-bacteria-12502-large.mp4",
      title: "METAGENOMIC",
      subtitle: "RE-ENGINEERING AQUATIC HEALTH",
      accent: "var(--color-secondary)", // Bio Green
    },
    {
      video:
        "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubbles-and-particles-under-a-microscope-40114-large.mp4",
      title: "PRECISION",
      subtitle: "MICROBIAL SYNERGY SYSTEMS",
      accent: "var(--color-gold)", // Executive Gold
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 }, [
    Autoplay({ delay: 8000, stopOnInteraction: false }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
  const handleEsc = (e) => {
    if (e.key === "Escape") {
      setIsVideoOpen(null);
    }
  };

  if (isVideoOpen) {
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
  }

  return () => {
    document.body.style.overflow = "auto";
    window.removeEventListener("keydown", handleEsc);
  };
}, [isVideoOpen]);

  return (
    <div className="bg-white overflow-hidden">
      {/* =========================================================
          1. IMMERSIVE KINETIC HERO (Full Visibility Update)
      ========================================================= */}
      <section className="relative h-screen w-full bg-[var(--color-primary)] overflow-hidden text-on-dark">
        <div className="h-full w-full" ref={emblaRef}>
          <div className="flex h-full">
            {slides.map((slide, index) => (
              <div
                key={index}
                className="relative flex-[0_0_100%] min-w-0 h-full overflow-hidden"
              >
                <motion.div
                  initial={{ scale: 1.15 }}
                  animate={
                    selectedIndex === index ? { scale: 1 } : { scale: 1.15 }
                  }
                  transition={{ duration: 12, ease: "linear" }}
                  className="absolute inset-0 z-0"
                >
                  {/* Heavy Gradient for Text Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-primary)]/80 to-transparent z-10" />
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-50"
                  >
                    <source src={slide.video} type="video/mp4" />
                  </video>
                </motion.div>

                <div className="container mx-auto px-6 h-full flex items-center relative z-20">
                  <div className="max-w-5xl">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={
                        selectedIndex === index ? { opacity: 1, y: 0 } : {}
                      }
                      transition={{ delay: 0.5 }}
                      className="flex items-center gap-4 mb-6"
                    >
                      <span className="w-12 h-[2px] bg-[var(--color-secondary)]" />
                      <span className="text-white font-black tracking-[0.35em] text-sm uppercase">
                        {slide.subtitle}
                      </span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, x: -60 }}
                      animate={
                        selectedIndex === index ? { opacity: 1, x: 0 } : {}
                      }
                      transition={{ duration: 0.9, delay: 0.4 }}
                      className="text-6xl md:text-[9rem] font-black text-white leading-[0.82] tracking-tighter mb-10"
                    >
                      {slide.title} <br />
                      <span style={{ color: slide.accent }}>SCIENCE</span>
                    </motion.h1>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={selectedIndex === index ? { opacity: 1 } : {}}
                      transition={{ delay: 1.1 }}
                    >
                      <button
                        onClick={() => addToInquiry({ type: slide.title })}
                        className="btn-primary text-lg px-12 py-6 flex items-center gap-3 group"
                      >
                        EXPLORE TECHNOLOGY
                        <ArrowUpRight className="group-hover:rotate-45 transition-transform" />
                      </button>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Navigation */}
        <div className="absolute bottom-16 right-12 z-30 flex gap-5">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="p-5 border border-white/40 rounded-full text-white hover:bg-white/20 transition-all backdrop-blur-md"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="p-5 border border-white/40 rounded-full text-white hover:bg-white/20 transition-all backdrop-blur-md"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </section>

      {/* =========================================================
          2. BENTO RESEARCH GRID
      ========================================================= */}
      <section className="py-32 px-6 bg-[var(--section-soft-green)]">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            <motion.div
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 lg:row-span-2 bg-white rounded-[3rem] p-14 border border-[var(--border-soft)] shadow-2xl flex flex-col justify-between relative overflow-hidden group"
            >
              <div className="relative z-10">
                <Dna className="text-[var(--color-secondary)] mb-8" size={64} />
                <h2 className="text-5xl md:text-6xl font-black text-[var(--color-primary)] mb-8 tracking-tight">
                  Genomic Precision Strains
                </h2>
                <p className="text-xl text-[var(--color-neutral-700)] leading-relaxed max-w-lg">
                  We isolate high-performance bacilli using METAGENOMIC
                  sequencing — engineered for superior survival in intensive
                  saline aquaculture systems.
                </p>
              </div>
              <div className="absolute -bottom-24 -right-24 text-[var(--color-primary)] opacity-5 group-hover:opacity-10 transition-opacity duration-700 rotate-12">
                <Microscope size={480} />
              </div>
            </motion.div>

            <div className="bg-[var(--color-primary)] rounded-[3rem] p-12 text-white flex flex-col justify-center items-center text-center shadow-xl">
              <span className="text-[var(--color-gold)] text-7xl font-black mb-3">
                10⁹
              </span>
              <p className="font-bold uppercase tracking-widest text-sm text-white/90">
                CFU/g Guaranteed Concentration
              </p>
            </div>

            <div className="bg-[var(--color-secondary)] rounded-[3rem] p-12 text-white relative overflow-hidden group shadow-xl">
              <Binary
                className="absolute -right-8 -top-8 text-white opacity-20 group-hover:rotate-90 transition-transform duration-1000"
                size={180}
              />
              <h3 className="text-4xl font-black mb-5 relative z-10 leading-tight text-white">
                Zero <br /> Antibiotics
              </h3>
              <p className="text-white font-medium relative z-10 text-lg">
                Fully bio-secure — compliant with export standards.
              </p>
            </div>

            <div className="lg:col-span-2 bg-white rounded-[3rem] p-12 flex items-center justify-between group border-2 border-[var(--color-gold-light)] shadow-lg hover:border-[var(--color-gold)] transition-colors">
              <div>
                <h3 className="text-4xl font-black text-[var(--color-primary)] mb-3">
                  Lab Verification
                </h3>
                <p className="text-[var(--color-neutral-500)] font-bold uppercase text-sm tracking-widest">
                  ISO 9001:2015 • GMP Certified Facility
                </p>
              </div>
              <div className="w-24 h-24 bg-[var(--color-gold)] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-lg">
                <ShieldCheck size={48} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. FARMING CHALLENGES (Text Visibility Fix)
      ========================================================= */}
      <section className="py-32 bg-[var(--color-primary)] text-on-dark">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black tracking-tight text-white">
            AQUACULTURE{" "}
            <span className="text-[var(--color-secondary)]">CHALLENGES</span>
          </h2>
          <p className="mt-8 text-white/80 max-w-3xl mx-auto text-xl leading-relaxed">
            Disease pressure, ammonia toxicity, and poor feed efficiency are the
            leading barriers to sustainable and export-viable production.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 container mx-auto px-6">
          {[
            "High Ammonia & Toxic Gases",
            "Recurrent Gut Infections",
            "Sub-optimal FCR",
            "Antibiotic Residue Rejections",
          ].map((problem, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] text-center border border-white/20 shadow-xl"
            >
              <h4 className="text-2xl font-black text-white">{problem}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          4. PRODUCT PORTFOLIO
      ========================================================= */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black text-[var(--color-primary)] tracking-tight">
            PROBIOTIC SOLUTIONS
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 container mx-auto px-6">
          {[
            {
              title: "Shrimp Gut Booster",
              desc: "Optimizes digestion, boosts immunity & survival rates.",
            },
            {
              title: "Water Bio-Remediator",
              desc: "Rapid ammonia & nitrite control — cleaner pond environment.",
            },
            {
              title: "Pond Soil Activator",
              desc: "Restores benthic microbial balance — healthier pond bottom.",
            },
          ].map((product, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -12 }}
              className="p-14 border border-[var(--border-soft)] rounded-[3rem] text-center bg-white shadow-xl card-professional"
            >
              <FlaskConical
                size={56}
                className="mx-auto mb-8 text-[var(--color-secondary)]"
              />
              <h4 className="text-3xl font-black mb-5 text-[var(--color-primary)]">
                {product.title}
              </h4>
              <p className="text-[var(--color-neutral-600)] mb-8 text-lg">
                {product.desc}
              </p>
              <button
                onClick={() => addToInquiry(product.title)}
                className="btn-primary w-full py-5 text-lg"
              >
                INQUIRE NOW
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =========================================================
          5. FIELD RESULTS
      ========================================================= */}
      <section className="py-32 bg-[var(--color-primary)] text-center text-on-dark">
        <h2 className="text-6xl md:text-7xl font-black mb-20 tracking-tight text-white">
          PROVEN FIELD RESULTS
        </h2>

        <div className="grid md:grid-cols-4 gap-12 container mx-auto px-6">
          {[
            { value: "30%", label: "Mortality Reduction" },
            { value: "25%", label: "Improved FCR" },
            { value: "40%", label: "Ammonia Reduction" },
            { value: "100%", label: "Antibiotic-Free" },
          ].map((stat, i) => (
            <div key={i}>
              <h3 className="text-6xl font-black text-[var(--color-gold)] mb-4">
                {stat.value}
              </h3>
              <p className="text-xl font-bold text-white/90 uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          6. MANUFACTURING & QUALITY
      ========================================================= */}
      <section className="py-32 bg-[var(--section-soft-green)]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-[var(--color-primary)] mb-10 tracking-tight">
              QUALITY & CERTIFICATION
            </h2>
            <p className="text-xl text-[var(--color-neutral-700)] mb-8 leading-relaxed">
              Produced in ISO-certified facilities with state-of-the-art
              fermentation and stabilization — delivering consistently high
              viable CFU counts.
            </p>

            <ul className="space-y-5 text-lg font-bold">
              <li className="flex items-center gap-4 text-[var(--color-primary)]">
                <ShieldCheck className="text-[var(--color-secondary)]" /> ISO
                9001:2015 Certified
              </li>
              <li className="flex items-center gap-4 text-[var(--color-primary)]">
                <ShieldCheck className="text-[var(--color-secondary)]" />{" "}
                GMP-Compliant Manufacturing
              </li>
              <li className="flex items-center gap-4 text-[var(--color-primary)]">
                <ShieldCheck className="text-[var(--color-secondary)]" /> Full
                Batch Traceability
              </li>
            </ul>
          </div>

          <div className="bg-[var(--color-primary)] text-white p-14 rounded-[3rem] text-center shadow-2xl">
            <Award
              size={72}
              className="mx-auto mb-8 text-[var(--color-gold)]"
            />
            <h3 className="text-3xl font-black leading-tight text-white">
              Trusted by Leading Commercial Shrimp Farms Across India
            </h3>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. SECTORS (Contrast Fix)
      ========================================================= */}
      <section className="py-32 bg-[var(--color-primary)] relative">
        <div className="container mx-auto px-6 text-on-dark">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tight">
              CORE <br />
              <span className="text-[var(--color-secondary)]">SECTORS</span>
            </h2>
            <div className="h-px flex-grow bg-white/20 hidden md:block" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Fish size={56} />,
                title: "AQUACULTURE",
                desc: "Shrimp & Finfish Probiotics",
                bg: "bg-white/10",
              },
              {
                icon: <Sprout size={56} />,
                title: "AGRI-TECH",
                desc: "Soil Microbial Restorers",
                bg: "bg-white/10",
              },
              {
                icon: <Globe size={56} />,
                title: "GLOBAL SUPPLY",
                desc: "Bulk Microbial Partnerships",
                bg: "bg-[var(--color-secondary)]",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -16 }}
                className={`${item.bg} rounded-[3rem] p-14 border border-white/10 flex flex-col items-center text-center group transition-all duration-500 shadow-xl`}
              >
                <div className="mb-10 text-white group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-4xl font-black mb-5 tracking-tight text-white">
                  {item.title}
                </h4>
                <p className="text-white/80 mb-10 text-lg">{item.desc}</p>
                <button
                  onClick={() => addToInquiry({ sector: item.title })}
                  className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center text-white hover:bg-white hover:text-[var(--color-primary)] transition-all"
                >
                  <ArrowUpRight size={28} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. INTERACTIVE VIDEO SECTION – MULTI VIDEO
      ========================================================= */}
      <section className="py-32 bg-[var(--section-soft-green)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="uppercase tracking-[0.3em] text-sm font-bold text-[var(--color-secondary)]">
              Innovation In Motion
            </span>
            <h2 className="text-6xl md:text-7xl font-black text-[var(--color-primary)] mt-6 tracking-tight">
              See Our Science In Action
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* MAIN FEATURE VIDEO */}
            <div
              onClick={() =>
                setIsVideoOpen(
                  "https://assets.mixkit.co/videos/preview/mixkit-laboratory-worker-looking-through-microscope-32928-large.mp4",
                )
              }
              className="md:col-span-2 relative rounded-[3rem] overflow-hidden cursor-pointer group shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1581091870627-3b5de1c8b3e6"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Main Video"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-[var(--color-gold)] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play size={40} className="text-white ml-1" />
                </div>
              </div>
            </div>

            {/* SIDE VIDEOS */}
            <div className="flex flex-col gap-12">
              <div
                onClick={() =>
                  setIsVideoOpen(
                    "https://assets.mixkit.co/videos/preview/mixkit-scientist-testing-samples-in-a-laboratory-32930-large.mp4",
                  )
                }
                className="relative rounded-[2rem] overflow-hidden cursor-pointer group shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                  className="w-full h-[210px] object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Video 2"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play size={32} className="text-white" />
                </div>
              </div>

              <div
                onClick={() =>
                  setIsVideoOpen(
                    "https://assets.mixkit.co/videos/preview/mixkit-microscopic-view-of-cells-and-bacteria-12502-large.mp4",
                  )
                }
                className="relative rounded-[2rem] overflow-hidden cursor-pointer group shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69"
                  className="w-full h-[210px] object-cover group-hover:scale-105 transition-transform duration-700"
                  alt="Video 3"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play size={32} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MODAL ================= */}
     <AnimatePresence>
  {isVideoOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => setIsVideoOpen(null)}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl bg-black rounded-3xl overflow-hidden shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsVideoOpen(null)}
          className="absolute top-5 right-6 text-white text-4xl z-50 hover:scale-110 transition-transform"
        >
          ✕
        </button>

        {/* Video */}
        <video
          key={isVideoOpen}
          controls
          autoPlay
          playsInline
          className="w-full max-h-[80vh]"
        >
          <source src={isVideoOpen} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

      {/* =========================================================
          8. MODERN CTA
      ========================================================= */}
      <section className="py-40 px-6 flex justify-center items-center">
        <div className="relative w-full max-w-6xl bg-[var(--color-primary)] rounded-[4rem] py-32 px-12 md:px-20 text-center overflow-hidden shadow-2xl">
          <div className="absolute -top-1/2 -left-1/3 w-[140%] h-[140%] bg-[var(--color-secondary)] opacity-10 blur-3xl rounded-full" />

          <h2 className="text-7xl md:text-9xl font-black text-white tracking-tighter mb-14 leading-none relative z-10">
            STAY <br />
            <span className="text-[var(--color-gold)]">BIOTIC</span>
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-8 relative z-10">
            <button
              onClick={() => addToInquiry({ type: "Sales Contact" })}
              className="btn-gold px-12 py-6 text-xl"
            >
              CONTACT SALES
            </button>

            <button
              onClick={() => addToInquiry({ type: "Download Catalog" })}
              className="bg-white text-[var(--color-primary)] px-12 py-6 rounded-full font-black text-xl hover:bg-[var(--color-gold-light)] transition-all"
            >
              DOWNLOAD CATALOG
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          9. TESTIMONIAL
      ========================================================= */}
      <section className="py-32 bg-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-black text-[var(--color-primary)] mb-16 tracking-tight uppercase">
            Farmer Voices
          </h2>
          <div className="text-2xl md:text-3xl text-[var(--color-neutral-700)] italic leading-relaxed">
            “After adopting Animora probiotics, we saw 28% better survival in a
            single crop cycle — and cleaner water throughout.”
          </div>
          <div className="mt-10 font-black text-[var(--color-secondary)] not-italic text-2xl">
            — Commercial Shrimp Farmer, Andhra Pradesh
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
