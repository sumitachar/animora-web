import React, { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { routes } from './routes';

/* =========================================
   ANIMORA BRANDED LOADER
   Visible during page transitions
========================================= */
const PageLoader = () => (
  <div className="h-screen w-full flex flex-col items-center justify-center bg-white">
    <div className="relative flex items-center justify-center">
      {/* Outer spinning ring - Bio Green */}
      <div className="w-16 h-16 border-4 border-slate-100 border-t-[#22c55e] rounded-full animate-spin"></div>
      {/* Inner pulsing dot - Deep Forest Green */}
      <div className="absolute w-4 h-4 bg-[#0a4d3c] rounded-full animate-pulse"></div>
    </div>
    <p className="mt-6 text-sm font-bold tracking-[0.3em] text-[#0a4d3c] uppercase animate-pulse">
      Animora Research Lab
    </p>
  </div>
);

function App() {
  // useRoutes is the modern way to handle your routes array
  const element = useRoutes(routes);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* NAVBAR: Constant across all pages. 
          Will use Context to show the "Inquiry Count".
      */}
      <Navbar />

      {/* SUSPENSE: Necessary for lazy loading. 
          The fallback shows while the JS for a page is being fetched.
      */}
      <Suspense fallback={<PageLoader />}>
        <main className="flex-grow pt-20 lg:pt-0">
          {element}
        </main>
      </Suspense>

      {/* FOOTER: High-end corporate footer with contact 
          and "Coming Soon" sections for Trees/Nursery.
      */}
      <Footer />
    </div>
  );
}

export default App;