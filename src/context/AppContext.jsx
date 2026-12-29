import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [inquiries, setInquiries] = useState([]); // Store actual items here
  const [currentCulture, setCurrentCulture] = useState('fishery');

  // 1. ADD TO CART (For standard purchases)
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id 
          ? { ...item, quantity: item.quantity + (product.quantity || 1) } 
          : item
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  // 2. ADD TO INQUIRY (For bulk/wholesale requests)
  // This replaces your old counter with a real data storer
  const addToInquiry = (product) => {
    setInquiries(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev; // Don't double add to inquiry
      return [...prev, product];
    });
  };

  // Helper counts for Navbar badges
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const inquiryCount = inquiries.length;

  return (
    <AppContext.Provider value={{ 
      cart, 
      cartCount, 
      addToCart, 
      inquiries, 
      inquiryCount, 
      addToInquiry, // It's back!
      currentCulture, 
      setCurrentCulture 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);