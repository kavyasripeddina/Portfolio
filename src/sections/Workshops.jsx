import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCompass, FiX, FiImage } from 'react-icons/fi';
import Card from '../components/Card';

const workshops = [
  {
    title: "RPA Workshop",
    provider: "ANITS",
    period: "Feb 2025",
    desc: "Organized by ANITS (Feb 2025). Strengthened technical knowledge and practical understanding of automation.",
    certImage: "/anits_rpa.jpg"
  },
  {
    title: "Gen AI & Prompt Engineering",
    provider: "Naipunyam",
    period: "Apr 2026",
    desc: "Organized by Naipunyam (Apr 2026). Learned LLMs, Generative AI and prompt engineering techniques.",
    certImage: "/apssdc_generative_ai.png"
  }
];

const Workshops = () => {
  const [activeWorkshop, setActiveWorkshop] = useState(null);

  return (
    <section id="workshops" className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Practical Training
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            Technical <span className="font-normal text-[#B284BE]">Workshops</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Workshops Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {workshops.map((workshop, idx) => (
            <Card key={idx} hoverEffect={true} className="flex flex-col justify-between border-slate-200/50 dark:border-slate-800/40">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-sans tracking-[0.2em] font-semibold text-[#B284BE] bg-[#B284BE]/10 dark:bg-[#B284BE]/5 px-3 py-1 rounded-full uppercase">
                    Workshop
                  </span>
                  <span className="text-xs font-sans text-gray-900 dark:text-slate-400 font-medium">
                    {workshop.period}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-normal text-black dark:text-white mb-1">
                  {workshop.title}
                </h3>
                <h4 className="font-sans text-xs tracking-wider text-gray-900 dark:text-slate-400 font-semibold mb-4 uppercase">
                  Organized by {workshop.provider}
                </h4>
                <p className="font-sans text-xs md:text-sm text-gray-900 dark:text-slate-300 leading-relaxed font-normal mb-6">
                  {workshop.desc}
                </p>
              </div>

              <button
                onClick={() => setActiveWorkshop(workshop)}
                className="text-xs font-sans font-semibold text-[#B284BE] hover:text-[#4C1D95] dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer hover:underline uppercase tracking-wider text-left w-fit mt-auto"
              >
                <FiImage className="w-3.5 h-3.5" /> View Workshop Proof
              </button>
            </Card>
          ))}
        </div>

      </div>

      {/* MODAL VIEW */}
      <AnimatePresence>
        {activeWorkshop && (
          <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveWorkshop(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[24px] p-6 md:p-8 shadow-2xl z-20 border-4 border-[#4C1D95]/10 dark:border-white/10 overflow-y-auto max-h-[90vh]"
            >
              <button
                onClick={() => setActiveWorkshop(null)}
                className="absolute right-6 top-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="text-[9px] font-sans tracking-[0.25em] text-[#B284BE] uppercase font-bold mb-2">
                  Workshops // Verification
                </span>
                <h3 className="font-serif text-lg md:text-xl text-[#4C1D95] dark:text-white mb-6">
                  {activeWorkshop.title} - Credentials
                </h3>

                {/* Screenshot view */}
                <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 mb-6 flex items-center justify-center overflow-hidden">
                  <img 
                    src={activeWorkshop.certImage} 
                    alt={`${activeWorkshop.title} proof`} 
                    className="w-full h-auto object-contain scale-100"
                  />
                </div>

                <button
                  onClick={() => setActiveWorkshop(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase font-semibold bg-[#4C1D95] text-white hover:bg-[#4C1D95]/90 shadow-sm transition-all cursor-pointer"
                >
                  Close Document
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Workshops;
