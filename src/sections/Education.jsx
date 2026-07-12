import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiBookmark } from 'react-icons/fi';

const educationData = [
  {
    institution: "Anil Neerukonda Institute of Technology and Sciences",
    degree: "B.Tech, Computer Science & Engineering (Data Science)",
    period: "2023 - 2027",
    score: "9.24 CGPA",
    desc: "Focusing on Database Management Systems, Data Structures & Algorithms, Machine Learning, Operating Systems, and Software Engineering. Active Project Team Lead for web projects.",
    icon: <FiBook className="w-5 h-5" />
  },
  {
    institution: "Sri Chaitanya Junior College",
    degree: "Class XII (Intermediate Education)",
    period: "2021 - 2023",
    score: "97.3%",
    desc: "Completed primary mathematics, physics, and chemistry under the Andhra Pradesh Board of Intermediate Education (BIEAP).",
    icon: <FiAward className="w-5 h-5" />
  },
  {
    institution: "Geetanjali School",
    degree: "Class X (Secondary Education)",
    period: "2021",
    score: "99.0%",
    desc: "Obtained general secondary education parameters with exceptional performance under the Andhra Pradesh Board of Secondary Education (BSEAP).",
    icon: <FiBookmark className="w-5 h-5" />
  }
];

const Education = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Academic Foundation
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            Education <span className="font-normal text-[#B284BE]">Path</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Timeline body */}
        <div className="relative">
          {/* Vertical line left-aligned */}
          <div className="absolute left-6 md:left-8 top-2 bottom-2 w-[1px] bg-slate-200 dark:bg-slate-800" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <div key={index} className="flex relative items-start">
                
                {/* Node bubble */}
                <div className="absolute left-6 md:left-8 transform -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-[#B284BE] flex items-center justify-center z-10 shadow-sm">
                  <div className="text-[#B284BE]">
                    {edu.icon}
                  </div>
                </div>

                {/* Content block */}
                <div className="pl-16 md:pl-20 w-full">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-6 md:p-8 rounded-[24px] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/40 shadow-sm"
                  >
                    {/* Header line */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-serif text-lg md:text-xl font-normal text-black dark:text-[#F3E8FF] leading-snug">
                          {edu.degree}
                        </h3>
                        <p className="font-sans text-xs tracking-wider text-gray-900 dark:text-slate-400 font-semibold uppercase mt-1">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-sans">
                        <span className="text-[#B284BE] font-semibold bg-[#B284BE]/10 dark:bg-[#B284BE]/5 px-3 py-1 rounded-full uppercase tracking-wider">
                          {edu.score}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500 font-light">{edu.period}</span>
                      </div>
                    </div>

                    {/* Desc */}
                    <p className="font-sans text-sm text-gray-900 dark:text-slate-300 leading-relaxed font-normal">
                      {edu.desc}
                    </p>

                  </motion.div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
