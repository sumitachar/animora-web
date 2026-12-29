import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-input)] px-6">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex p-6 bg-red-100 text-red-500 rounded-full mb-8">
            <AlertCircle size={64} />
          </div>
          
          <h1 className="text-9xl font-black text-[var(--color-primary)] mb-4">404</h1>
          <h2 className="text-3xl font-bold text-slate-800 mb-6 uppercase tracking-tight">
            Oops! Path Not Found.
          </h2>
          <p className="text-[var(--color-neutral)] max-w-md mx-auto mb-10 text-lg">
            The microbial culture or page you are looking for doesn't exist or has been relocated to another laboratory.
          </p>

          <Link 
            to="/" 
            className="btn-primary inline-flex items-center gap-3 shadow-xl shadow-[var(--color-primary)]/20"
          >
            <Home size={20} /> RETURN TO MISSION CONTROL
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFoundPage;