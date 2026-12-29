import React from 'react';
import { useApp } from "../../context/AppContext";
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck,
  Truck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cart, addToCart, removeFromCart, cartCount } = useApp();
  const navigate = useNavigate();

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const estimatedTax = subtotal * 0.18; // 18% GST typical for industrial products
  const total = subtotal; // Assuming price is inclusive, or change to subtotal + estimatedTax

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-24 text-center min-h-[80vh] flex flex-col items-center justify-center">
        <div className="bg-slate-50 p-10 rounded-full mb-6">
          <ShoppingBag size={64} className="text-slate-300" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">Your Cart is Empty</h2>
        <p className="text-slate-500 mb-8 max-w-xs mx-auto">
          Your aquaculture health journey starts here. Add some probiotics to get started!
        </p>
        <Link 
          to="/products" 
          className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
        >
          Explore Solutions
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC] min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              Your <span className="text-emerald-600">Cart</span>
            </h1>
            <p className="text-slate-500 font-bold mt-2">You have {cartCount} items ready for dispatch</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-1.5"><Truck size={16} className="text-emerald-500"/> Fast Delivery</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-emerald-500"/> Quality Assured</span>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-10">
          
          {/* PRODUCT LIST */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map(item => (
              <div 
                key={item.id} 
                className="bg-white p-5 md:p-6 rounded-[2rem] border border-slate-200 flex flex-col sm:flex-row items-center gap-6 transition-hover hover:shadow-md"
              >
                {/* Image */}
                <div className="w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img 
                    src={item.image || (item.media && item.media[0].url)} 
                    alt={item.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>

                {/* Info */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{item.type || 'Probiotic'}</span>
                  <h3 className="font-bold text-lg text-slate-900 leading-tight mb-1">{item.name}</h3>
                  <p className="text-slate-400 text-xs font-bold mb-4 uppercase tracking-tighter">Packaging: {item.unit || 'Standard'}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl p-1">
                      <button 
                        onClick={() => addToCart({...item, quantity: -1})} 
                        className="p-1.5 hover:bg-white hover:text-emerald-600 rounded-lg transition-all"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14}/>
                      </button>
                      <span className="px-4 font-black text-slate-700">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart({...item, quantity: 1})} 
                        className="p-1.5 hover:bg-white hover:text-emerald-600 rounded-lg transition-all"
                      >
                        <Plus size={14}/>
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      className="text-slate-300 hover:text-red-500 p-2 transition-colors"
                    >
                      <Trash2 size={18}/>
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0 w-full sm:w-auto">
                  <p className="text-2xl font-black text-slate-900">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    ₹{item.price.toLocaleString()} / Unit
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] sticky top-32 shadow-2xl">
              <h3 className="text-xl font-bold mb-8 border-b border-white/10 pb-4 tracking-tight">Order Summary</h3>
              
              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-sm text-slate-400">
                  <span className="font-medium">Items Subtotal</span>
                  <span className="font-bold text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span className="font-medium">Estimated GST (18%)</span>
                  <span className="font-bold text-white">₹{estimatedTax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span className="font-medium">Shipping Charge</span>
                  <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px]">Free</span>
                </div>
                
                <div className="pt-4 mt-4 border-t border-white/10 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Payable</p>
                    <p className="text-4xl font-black text-emerald-400 tracking-tighter">
                      ₹{total.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-emerald-500 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-[0.98]"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
                <div className="flex items-center gap-3 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                  <ShieldCheck size={16} className="text-emerald-500" /> Secure Industrial Checkout
                </div>
                <p className="text-[9px] text-white/40 leading-relaxed font-medium">
                  By proceeding, you agree to Animora's Terms of Service and Logistics Policy for high-volume probiotic transport.
                </p>
              </div>
            </div>

            {/* Support Box */}
            <div className="mt-6 p-6 bg-white rounded-3xl border border-slate-200">
              <p className="text-xs font-bold text-slate-900 mb-2">Need help with your order?</p>
              <Link to="/contact-sales" className="text-emerald-600 text-xs font-black uppercase tracking-widest hover:underline">
                Talk to an Expert →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;