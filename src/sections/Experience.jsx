import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBriefcase, FiX, FiImage, FiCalendar } from 'react-icons/fi';

const experiences = [
  {
    role: "AI-Driven Data Analytics Intern",
    company: "Datavalley India Pvt Ltd",
    period: "May 2025",
    type: "Internship",
    bullets: [
      "AQI prediction using ML models.",
      "Data preprocessing and EDA.",
      "Model evaluation and analysis."
    ],
    certImage: "/datavalley_cert.jpg"
  },
  {
    role: "Data Science Intern",
    company: "Cognifyz Technologies",
    period: "May 2025",
    type: "Internship",
    bullets: [
      "Worked with Python workflows.",
      "Performed exploratory data analysis.",
      "Improved dataset quality."
    ],
    certImage: "/cognifyz_cert.png"
  }
];

const Experience = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-white dark:bg-[#0F172A] relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Career Timeline
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-[#4C1D95] dark:text-white uppercase tracking-wider">
            Professional <span className="font-normal text-[#B284BE]">Experience</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Timeline body */}
        <div className="relative">
          {/* Vertical central bar */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-2 bottom-2 w-[1px] bg-slate-200 dark:bg-slate-800" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Outer circle dot on line */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 top-4 w-7 h-7 rounded-full bg-white dark:bg-[#0F172A] border border-[#B284BE] flex items-center justify-center z-10 shadow-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#B284BE]" />
                  </div>

                  {/* Empty Side (Desktop alignment block) */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Content Side */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-10 md:pr-10">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      whileHover={{ y: -4 }}
                      className="p-6 md:p-8 rounded-[24px] bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 hover:shadow-[0_15px_30px_-5px_rgba(76,29,149,0.05)] dark:hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.15)] transition-all duration-300 relative group"
                    >
                      {/* Sub-label banner */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="text-[9px] font-sans tracking-[0.2em] font-semibold text-[#B284BE] bg-[#B284BE]/10 dark:bg-[#B284BE]/5 px-3 py-1 rounded-full uppercase">
                          {exp.type}
                        </span>
                        <span className="text-xs font-sans text-gray-900 dark:text-slate-400 font-medium">
                          {exp.period}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-xl font-normal text-black dark:text-[#F3E8FF] mb-1">
                        {exp.role}
                      </h3>

                      {/* Entity */}
                      <h4 className="font-sans text-xs tracking-wider text-gray-900 dark:text-slate-400 font-semibold mb-4 uppercase">
                        {exp.company}
                      </h4>

                      {/* Description Bullet points */}
                      <ul className="list-disc pl-5 font-sans text-xs md:text-sm text-gray-900 dark:text-slate-300 leading-relaxed font-normal space-y-2 mb-6">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>

                      {/* View Cert option */}
                      <button
                        onClick={() => setActiveCert(exp)}
                        className="text-xs font-sans font-semibold text-[#B284BE] hover:text-[#4C1D95] dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer hover:underline uppercase tracking-wider"
                      >
                        <FiImage className="w-3.5 h-3.5" /> View Internship Proof
                      </button>

                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* MODAL WORKSPACE VIEW */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
            {/* Modal Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Certificate Display Case */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[24px] p-6 md:p-8 shadow-2xl z-20 border-4 border-[#4C1D95]/10 dark:border-white/10 overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute right-6 top-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="text-[9px] font-sans tracking-[0.25em] text-[#B284BE] uppercase font-bold mb-2">
                  Internships // Verification
                </span>
                <h3 className="font-serif text-lg md:text-xl text-[#4C1D95] dark:text-white mb-6">
                  {activeCert.role} - Credentials Proof
                </h3>

                {/* Screenshot view */}
                <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 mb-6 flex items-center justify-center overflow-hidden">
                  <img 
                    src={activeCert.certImage} 
                    alt={`${activeCert.company} certificate`} 
                    className="w-full h-auto object-contain scale-100"
                  />
                </div>

                <button
                  onClick={() => setActiveCert(null)}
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

export default Experience;
