import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward, FiX, FiImage, FiCalendar } from 'react-icons/fi';
import Card from '../components/Card';

const certificationsData = [
  { id: 1, title: "Python Essentials 1", authority: "Cisco", category: "Cisco", pdfPath: "/cisco_python_essentials_1.pdf" },
  { id: 2, title: "Python Essentials 2", authority: "Cisco", category: "Cisco", pdfPath: "/cisco_python_essentials_2.pdf" },
  { id: 3, title: "Introduction to Data Science", authority: "Cisco", category: "Cisco", pdfPath: "/cisco_intro_ds.pdf" },
  { id: 4, title: "Introduction to Modern AI", authority: "Cisco", category: "Cisco", pdfPath: "/cisco_modern_ai.pdf" },
  { id: 5, title: "Apply AI: Analyze Customer Reviews", authority: "Cisco", category: "Cisco", pdfPath: "/cisco_apply_ai.pdf" },
  { id: 6, title: "Competitive Programming", authority: "Codetantra", category: "Codetantra" },
  { id: 7, title: "Introduction To Internet Of Things", authority: "NPTEL", category: "NPTEL", pdfPath: "/nptel_iot.pdf" },
  { id: 8, title: "Fundamentals Of OOPS", authority: "NPTEL", category: "NPTEL", pdfPath: "/nptel_oops.pdf" },
  { id: 9, title: "Problem Solving Through Programming in C", authority: "NPTEL", category: "NPTEL", pdfPath: "/nptel_c_programming.pdf" },
  { id: 10, title: "Software Product Developer", authority: "Skill India", category: "Skill India", imgPath: "/skill_india_software_developer.png" },
  { id: 11, title: "Cloud Infrastructure Analyst", authority: "Skill India", category: "Skill India", imgPath: "/skill_india_cloud_analyst.png" },
  { id: 12, title: "Network Addressing and Basic Troubleshooting", authority: "Cisco", category: "Cisco", imgPath: "/cisco_networking_troubleshooting.png" },
  { id: 13, title: "Generative AI & Prompt Engineering", authority: "APSSDC / Naipunyam", category: "Skill AP", imgPath: "/apssdc_generative_ai.png" },
  { id: 14, title: "Azure Fundamentals: Cloud Computing", authority: "Infosys", category: "Infosys", pdfPath: "/infosys_azure_fundamentals.pdf" },
  { id: 15, title: "Cloud Technologies", authority: "Infosys", category: "Infosys", pdfPath: "/infosys_cloud_technologies.pdf" },
  { id: 16, title: "Adobe Experience Cloud - Suite", authority: "Infosys", category: "Infosys", pdfPath: "/infosys_adobe_experience.pdf" },
  { id: 17, title: "ChatGPT for Data Science and Machine Learning", authority: "Udemy", category: "Udemy", pdfPath: "/udemy_chatgpt_data_science.pdf" },
  { id: 18, title: "Statistics for Data Science", authority: "Infosys", category: "Infosys", pdfPath: "/infosys_statistics_data_science.pdf" },
  { id: 19, title: "Intro to Claude 3 & 3.5 Sonnet: Business Applications & API", authority: "Udemy", category: "Udemy", pdfPath: "/udemy_claude_ai.pdf" }
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 bg-white dark:bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Credentials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            Academic <span className="font-normal text-[#B284BE]">Certifications</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert) => (
            <div key={cert.id} onClick={() => setSelectedCert(cert)} className="cursor-pointer">
              <Card hoverEffect={true} className="h-full flex flex-col justify-between border-slate-100 dark:border-slate-800/40 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#B284BE]/5 rounded-bl-full pointer-events-none group-hover:bg-[#B284BE]/10 transition-colors" />
                
                <div>
                  <span className="text-[9px] font-sans tracking-[0.2em] font-semibold text-[#B284BE] bg-[#B284BE]/10 dark:bg-[#B284BE]/5 px-3 py-1 rounded-full uppercase mb-4 inline-block">
                    {cert.category}
                  </span>

                  <h3 className="font-serif text-base md:text-lg font-normal text-black dark:text-white mb-2 group-hover:text-[#7C3AED] transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <p className="font-sans text-xs tracking-wider text-gray-900 dark:text-slate-400 font-semibold mb-4 uppercase">
                    {cert.authority}
                  </p>
                </div>

                <div className="flex items-center justify-end border-t border-slate-200 dark:border-slate-800/40 pt-4 mt-4 text-xs font-sans text-gray-900 dark:text-slate-400">
                  <span className="text-[#B284BE] font-semibold tracking-widest uppercase text-[10px] group-hover:underline flex items-center gap-1">
                    <FiImage className="w-3 h-3" /> View Certificate
                  </span>
                </div>
              </Card>
            </div>
          ))}
        </div>

      </div>

      {/* ZOOM MODAL VIEW */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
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
                onClick={() => setSelectedCert(null)}
                className="absolute right-6 top-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close credentials"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="text-[9px] font-sans tracking-[0.25em] text-[#B284BE] uppercase font-bold mb-2">
                  {selectedCert.category} // Verification
                </span>
                <h3 className="font-serif text-lg md:text-xl text-[#4C1D95] dark:text-white mb-6">
                  {selectedCert.title}
                </h3>
                
                {/* Embedded Certifications Proof */}
                <div className="w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 mb-6 flex items-center justify-center">
                  {selectedCert.pdfPath ? (
                    <iframe
                      src={selectedCert.pdfPath}
                      className="w-full h-[65vh] border-0"
                      title={selectedCert.title}
                    />
                  ) : selectedCert.imgPath ? (
                    <img 
                      src={selectedCert.imgPath} 
                      alt={selectedCert.title} 
                      className="w-full h-auto object-contain scale-100"
                    />
                  ) : (
                    <img 
                      src="/certifications.png" 
                      alt="Cisco, NPTEL, Skill India Certificates list" 
                      className="w-full object-contain object-center scale-105 max-h-[50vh]"
                    />
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs font-sans text-gray-900 dark:text-slate-400 mb-6">
                  <FiAward className="w-4 h-4 text-[#B284BE]" />
                  <span>Verified by {selectedCert.authority}</span>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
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

export default Certifications;
