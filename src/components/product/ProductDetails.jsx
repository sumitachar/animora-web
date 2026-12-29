import React, { useState } from 'react';
import { useApp } from "../../context/AppContext"; // Import Context
import { 
  ShoppingCart, 
  Zap, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CheckCircle2,
  ChevronRight,
  PlayCircle,
  Maximize2,
  Plus,
  Minus
} from 'lucide-react';

const ProductDetails = () => {
  // 1. Context Integration
  const { addToCart, addToInquiry } = useApp();
  const handleOrderAction = addToCart || addToInquiry;

  const [selectedQty, setSelectedQty] = useState(1);
  
  // Media State
  const [activeMedia, setActiveMedia] = useState({
    type: 'image',
    url: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800"
  });

  const product = {
    id: 1,
    name: "Aqua-Pro Gut: High-CFU Intestinal Colonizer",
    type: "Probiotic", // Added type to match cart schema
    brand: "Fishery Solutions Elite",
    rating: 4.8,
    reviews: 1240,
    price: 4500,
    mrp: 5999,
    discount: "25% off",
    unit: "25kg Drum", // Added unit to match cart schema
    inStock: true,
    media: [
      { type: 'image', url: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800" },
      { type: 'image', url: "https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?auto=format&fit=crop&q=80&w=800" },
      { type: 'video', url: "https://www.w3schools.com/html/mov_bbb.mp4", thumbnail: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&q=80&w=400" },
    ],
    offers: [
      "Bank Offer: 10% off on SBI Credit Cards, up to ₹1,500.",
      "Bulk Discount: Buy 10+ units and get an additional 5% off.",
      "Partner Offer: Free Water Testing Kit with your first purchase."
    ],
    specs: [
      { label: "Composition", value: "Bacillus subtilis, B. licheniformis (10^10 CFU/g)" },
      { label: "Form", value: "Concentrated Powder" },
      { label: "Storage", value: "Store in a cool, dry place away from sunlight" },
      { label: "Shelf Life", value: "24 Months from manufacturing" },
      { label: "Application", value: "Top-dressing on feed with binder" }
    ]
  };

  // 2. Action Handlers
  const onAddToCart = () => {
    if (typeof handleOrderAction === "function") {
      handleOrderAction({ ...product, quantity: selectedQty });
    } else {
      alert(`${product.name} (Qty: ${selectedQty}) added to inquiry.`);
    }
  };

  const onBuyNow = () => {
    onAddToCart();
    // Optional: Add navigation to cart/checkout page here
    // navigate('/cart');
  };

  const handleMouseMove = (e) => {
    if (activeMedia.type !== 'image') return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    e.currentTarget.style.backgroundPosition = `${x}% ${y}%`;
  };

  return (
    <div className="bg-[#f1f3f6] min-h-screen pt-28 pb-12">
      <div className="container mx-auto max-w-7xl bg-white shadow-sm rounded-sm">
        <div className="flex flex-col lg:flex-row">
          
          {/* LEFT COLUMN: Media Section */}
          <div className="lg:w-[45%] p-4 lg:sticky lg:top-28 h-fit flex flex-row gap-4">
            {/* Thumbnails Sidebar */}
            <div className="flex flex-col gap-3 w-20">
              {product.media.map((item, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveMedia(item)}
                  className={`border-2 cursor-pointer rounded-sm overflow-hidden h-16 transition-all ${activeMedia.url === item.url ? 'border-blue-500' : 'border-slate-200'}`}
                >
                  {item.type === 'image' ? (
                    <img src={item.url} className="w-full h-full object-cover" alt="thumb" />
                  ) : (
                    <div className="relative w-full h-full bg-slate-100 flex items-center justify-center">
                      <img src={item.thumbnail} className="w-full h-full object-cover opacity-50" alt="video thumb" />
                      <PlayCircle className="absolute text-slate-700" size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Main Display Box */}
            <div className="flex-1">
              <div className="relative border border-slate-200 rounded-sm mb-4 h-[450px] flex items-center justify-center overflow-hidden bg-white group">
                {activeMedia.type === 'image' ? (
                  <div 
                    onMouseMove={handleMouseMove}
                    className="w-full h-full bg-no-repeat transition-all duration-100 cursor-crosshair"
                    style={{ 
                      backgroundImage: `url(${activeMedia.url})`,
                      backgroundSize: '100%', 
                      backgroundPosition: 'center'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundSize = '200%'}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundSize = '100%';
                        e.currentTarget.style.backgroundPosition = 'center';
                    }}
                  >
                    <img 
                      src={activeMedia.url} 
                      className="w-full h-full object-contain opacity-0"
                      alt="Main display" 
                    />
                    <div className="absolute top-2 right-2 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 size={18} className="text-slate-500" />
                    </div>
                  </div>
                ) : (
                  <video 
                    src={activeMedia.url} 
                    controls 
                    autoPlay 
                    className="w-full h-full bg-black object-contain"
                  />
                )}
              </div>
              
              {/* Sticky-style Buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={onAddToCart}
                  className="flex-1 bg-[#ff9f00] text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-[#f39700] transition-colors shadow-md active:scale-95"
                >
                  <ShoppingCart size={20} fill="white" /> ADD TO CART
                </button>
                <button 
                  onClick={onBuyNow}
                  className="flex-1 bg-[#fb641b] text-white py-4 rounded-sm font-bold flex items-center justify-center gap-2 hover:bg-[#f45100] transition-colors shadow-md active:scale-95"
                >
                  <Zap size={20} fill="white" /> BUY NOW
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Details */}
          <div className="lg:w-[55%] p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2">
              <span>Fishery</span> <ChevronRight size={12} />
              <span>Probiotics</span> <ChevronRight size={12} />
              <span className="text-slate-900">{product.name}</span>
            </div>

            <div>
              <h1 className="text-xl font-medium text-slate-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                  {product.rating} <Star size={12} fill="white" />
                </div>
                <span className="text-slate-400 font-bold text-sm">{product.reviews.toLocaleString()} Ratings & Reviews</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-emerald-600 font-bold text-sm">Special Price</span>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="text-slate-400 line-through text-lg">₹{product.mrp.toLocaleString('en-IN')}</span>
                <span className="text-emerald-600 font-bold text-lg">{product.discount}</span>
              </div>
            </div>

            {/* Quantity Selector - Integrated from Reference */}
            <div className="flex items-center gap-4 py-2">
              <span className="text-sm font-bold text-slate-900">Quantity</span>
              <div className="flex items-center bg-slate-100 border border-slate-200 rounded-lg p-1">
                <button 
                  onClick={() => setSelectedQty(Math.max(1, selectedQty - 1))}
                  className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-500"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 font-black text-slate-700 text-sm min-w-[3ch] text-center">
                  {selectedQty}
                </span>
                <button 
                  onClick={() => setSelectedQty(selectedQty + 1)}
                  className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-500"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="text-xs text-slate-400 font-medium">({product.unit})</span>
            </div>

            <div className="py-4">
              <h3 className="font-bold text-slate-900 mb-3">Available Offers</h3>
              <div className="space-y-2">
                {product.offers.map((offer, index) => (
                  <div key={index} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <p><span className="font-bold">Special Price</span> {offer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6 border-y border-slate-100">
              <div className="flex items-center gap-4 text-sm font-medium">
                <Truck className="text-slate-400" />
                <span>Delivery by tomorrow, 11 AM</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <RotateCcw className="text-slate-400" />
                <span>7 Days Replacement Policy</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium">
                <ShieldCheck className="text-slate-400" />
                <span>Certified Pure Microbial Strain</span>
              </div>
            </div>

            <div className="py-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Specifications</h3>
              <div className="space-y-4">
                <h4 className="font-bold text-slate-400 uppercase text-xs tracking-wider">General</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="flex text-sm">
                      <span className="w-1/3 text-slate-400 font-medium">{spec.label}</span>
                      <span className="w-2/3 text-slate-900 font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;