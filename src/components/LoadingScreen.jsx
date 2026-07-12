import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#4C1D95]"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          <div className="relative flex flex-col items-center">
            {/* Elegant SVG tracing of monogram KS */}
            <svg
              className="w-24 h-24 stroke-current text-[#B284BE]"
              viewBox="0 0 100 100"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Letter K */}
              <motion.path
                d="M 32 25 L 32 75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <motion.path
                d="M 52 25 L 33 50 L 52 75"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 0.3 }}
              />
              {/* Letter S */}
              <motion.path
                d="M 72 30 C 67 22, 57 24, 57 32 C 57 42, 72 45, 72 58 C 72 68, 62 70, 56 64"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
              />
            </svg>

            {/* Typography */}
            <motion.h1
              className="mt-6 font-serif text-2xl tracking-[0.2em] text-[#F3E8FF] font-light uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              Kavya Sri
            </motion.h1>

            <motion.div
              className="mt-4 w-12 h-[1px] bg-[#B284BE]/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            />

            <motion.p
              className="mt-4 text-[10px] tracking-[0.4em] text-white/50 uppercase font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.6 }}
            >
              Creative Portfolio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
