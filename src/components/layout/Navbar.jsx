import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { Menu, X, ShoppingCart, FlaskConical, ClipboardList } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Get both counts from context
  const { inquiryCount, cartCount } = useApp();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav className={`fixed w-full z-[100] top-0 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-xl border-b py-3 shadow-lg" : "bg-white py-5"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="bg-slate-900 p-2 rounded-xl group-hover:bg-emerald-600 transition-all duration-500">
            <FlaskConical className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">ANIMORA</span>
            <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-[0.2em]">Probiotic Science</span>
          </div>
        </NavLink>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} className={({ isActive }) => `text-[13px] font-black uppercase tracking-widest transition-all ${isActive ? "text-emerald-600" : "text-slate-600 hover:text-slate-900"}`}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-2">
          
          {/* Inquiry List (Bulk) */}
          <NavLink to="/request-quote" className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors group">
            <ClipboardList size={22} />
            {inquiryCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-white">
                {inquiryCount}
              </span>
            )}
          </NavLink>

          {/* Shopping Cart (Retail) */}
          <NavLink to="/cart" className="relative p-2 text-slate-600 hover:bg-emerald-50 rounded-full transition-colors group">
            <ShoppingCart size={22} className="group-hover:text-emerald-600" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          <NavLink to="/contact-sales" className="hidden md:flex bg-slate-900 text-white px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-emerald-600 transition-all ml-2">
            Get a Quote
          </NavLink>

          <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;