import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const NotFound = ({ onReturn }) => {
  return (
    <div className="min-h-screen bg-[#4C1D95] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative luxury shapes */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#B284BE]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 text-center max-w-md flex flex-col items-center">
        {/* SVG Icon decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#B284BE]">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <line x1="35" y1="35" x2="65" y2="65" stroke="currentColor" strokeWidth="1.5" />
            <line x1="65" y1="35" x2="35" y2="65" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </motion.div>

        {/* 404 Stat */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-8xl md:text-9xl font-light text-[#F3E8FF] tracking-widest leading-none mb-6"
        >
          404
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-xl md:text-2xl font-light tracking-widest uppercase mb-4 text-white"
        >
          PAGE NOT FOUND
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-sans text-xs md:text-sm text-white/60 leading-relaxed font-light mb-10"
        >
          The resource you are looking for has been archived, relocated, or does not exist in our directory coordinates.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button variant="primary" onClick={onReturn}>
            Return Home
          </Button>
        </motion.div>
      </div>

      {/* Magazine Footer tag */}
      <div className="absolute bottom-8 text-[9px] font-sans tracking-[0.25em] text-white/30 uppercase">
        KAVYA SRI // DIRECTORY EXCEPTION
      </div>
    </div>
  );
};

export default NotFound;
