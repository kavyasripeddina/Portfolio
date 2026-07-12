import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiSearch, FiLayers, FiX } from 'react-icons/fi';

const projectsData = [
  {
    id: 1,
    title: "AI Resume Analyzer & ATS Optimizer",
    category: "Web Development",
    tags: ["MERN Stack", "OpenAI API", "Tailwind CSS", "Data Science"],
    desc: "Resume analysis, ATS scoring, keyword optimization, and resume builder. Provides AI-based feedback, readability insights, and skill recommendations.",
    detailDesc: "An advanced application designed to help job seekers bypass Automated Tracking Systems (ATS). Users upload or build resumes, and the OpenAI API parses the text, matching it against targeted job descriptions to calculate alignment scores, identify missing keywords, offer vocabulary enhancements, and provide readability scores.",
    github: "https://github.com/kavyasripeddina",
    live: "https://ai-resume-analyzer-ats-optimizer-seven.vercel.app/dashboard",
    color: "mist", // Deep Violet
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full text-white/20">
        <rect x="25" y="15" width="50" height="70" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="35" y1="30" x2="65" y2="30" stroke="currentColor" strokeWidth="1.5" />
        <line x1="35" y1="40" x2="55" y2="40" stroke="currentColor" strokeWidth="1.5" />
        <line x1="35" y1="50" x2="65" y2="50" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="70" r="8" fill="none" stroke="#B284BE" strokeWidth="1.5" />
        <path d="M 47 70 L 49 72 L 53 68" fill="none" stroke="#B284BE" strokeWidth="1.5" />
        <path d="M 15 25 L 20 20 L 25 25" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Community Crowdfunding Platform",
    category: "Web Development",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "OpenAI API"],
    desc: "A MERN stack donation platform enabling CRUD modules for creation, donation records, progress updates, and admin verification to support financially vulnerable families.",
    detailDesc: "A social crowdfunding solution featuring robust authentication, secure payment/donation logging, and OpenAI-assisted campaign drafting to help vulnerable families articulate their stories. Features include administrative verification flows and automated progress updates.",
    github: "https://github.com/kavyasripeddina",
    live: "https://community-source-crowd-funding-plat.vercel.app/",
    color: "coral", // African Violet
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full text-white/20">
        <circle cx="50" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 30 75 C 30 60, 40 55, 50 55 C 60 55, 70 60, 70 75" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 50 25 C 42 15, 58 15, 50 25 Z" fill="#4C1D95" />
        <rect x="42" y="70" width="16" height="20" rx="2" fill="none" stroke="#4C1D95" strokeWidth="1.5" />
        <line x1="50" y1="75" x2="50" y2="85" stroke="#4C1D95" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Student Management System",
    category: "Data Science",
    tags: ["MySQL", "Database Design", "BCNF normalization"],
    desc: "Designed and implemented a BCNF-compliant database structure using MySQL. Created complex query operations, joins, and database views for academic profiling.",
    detailDesc: "An academic information database structured in Boyce-Codd Normal Form (BCNF) to eliminate anomalies. The system models student enrollment, grade distribution, curriculum paths, and instructor profiles, implementing optimized triggers, views, and complex outer joins for reporting metrics.",
    github: null, // Removed GitHub link
    live: null,
    color: "mist",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full text-white/20">
        <rect x="25" y="15" width="50" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="25" y="40" width="50" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="25" y="65" width="50" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="35" y1="25" x2="65" y2="25" stroke="#B284BE" strokeWidth="1" />
        <line x1="35" y1="50" x2="65" y2="50" stroke="#B284BE" strokeWidth="1" />
        <line x1="35" y1="75" x2="65" y2="75" stroke="#B284BE" strokeWidth="1" />
        <circle cx="15" cy="25" r="3" fill="currentColor" />
        <circle cx="15" cy="50" r="3" fill="currentColor" />
        <circle cx="15" cy="75" r="3" fill="currentColor" />
      </svg>
    )
  }
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(project => {
    const matchesFilter = filter === "All" || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Portfolio Work
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            Featured <span className="font-normal text-[#B284BE]">Projects</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 max-w-5xl mx-auto">
          {/* Filters */}
          <div className="flex space-x-2 md:space-x-3 overflow-x-auto pb-2 w-full md:w-auto">
            {["All", "Web Development", "Data Science"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-sans tracking-widest uppercase transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  filter === cat
                    ? 'bg-[#B284BE] text-[#4C1D95] font-semibold'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-gray-900 dark:text-slate-400 hover:text-[#4C1D95] dark:hover:text-white shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or technology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-sans text-gray-900 dark:text-slate-200 focus:outline-none focus:border-[#B284BE] shadow-sm transition-colors"
            />
          </div>
        </div>

        {/* Projects Alternating Layout */}
        <div className="space-y-16 max-w-5xl mx-auto">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const isMist = project.color === "mist";
            const panelBg = isMist ? "bg-[#4C1D95]" : "bg-[#B284BE]";
            const panelText = isMist ? "text-white" : "text-[#4C1D95]";
            const accentText = isMist ? "text-[#F3E8FF]" : "text-white";
            const badgeBg = isMist ? "bg-white/10 text-[#F3E8FF] border-white/10" : "bg-[#4C1D95]/10 text-[#4C1D95] border-[#4C1D95]/10";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8 }}
                whileHover={{ y: -6 }}
                className="flex flex-col lg:flex-row rounded-[24px] overflow-hidden shadow-md dark:shadow-2xl border border-slate-200/50 dark:border-slate-800/40 bg-white dark:bg-slate-900 transition-all duration-300"
              >
                {/* Image / Graphic Side */}
                <div className={`w-full lg:w-1/2 aspect-video lg:aspect-auto flex items-center justify-center p-12 bg-slate-100 dark:bg-slate-950/40 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="w-32 h-32 md:w-44 md:h-44 hover:scale-105 transition-transform duration-500">
                    {project.svg}
                  </div>
                </div>

                {/* Text Side */}
                <div className={`w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-between ${panelBg} ${panelText} ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    {/* Category */}
                    <span className={`text-[9px] font-sans tracking-[0.25em] uppercase font-semibold block mb-4 ${accentText}`}>
                      {project.category}
                    </span>

                    {/* Title */}
                    <h3 className="font-serif text-2xl md:text-3xl font-light mb-4 uppercase tracking-wide">
                      {project.title}
                    </h3>

                    {/* Short Desc */}
                    <p className="font-sans text-xs md:text-sm font-light leading-relaxed mb-6 opacity-90">
                      {project.desc}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-3 py-1 text-[10px] tracking-wider rounded-md border font-sans font-medium ${badgeBg}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className={`text-xs uppercase tracking-widest font-sans font-semibold border-b pb-1 hover:border-transparent transition-colors cursor-pointer ${
                        isMist ? 'border-white/50 text-[#F3E8FF] hover:text-white' : 'border-[#4C1D95]/50 text-[#4C1D95] hover:text-[#4C1D95]/80'
                      }`}
                    >
                      Details &amp; Tech
                    </button>

                    <div className="flex items-center space-x-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-full border transition-all duration-300 ${
                            isMist ? 'border-white/20 hover:bg-white/10 text-white' : 'border-[#4C1D95]/25 hover:bg-[#4C1D95]/10 text-[#4C1D95]'
                          }`}
                          aria-label="GitHub Repository"
                        >
                          <FiGithub className="w-4 h-4" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-2 rounded-full border transition-all duration-300 ${
                            isMist ? 'border-white/20 hover:bg-white/10 text-white' : 'border-[#4C1D95]/25 hover:bg-[#4C1D95]/10 text-[#4C1D95]'
                          }`}
                          aria-label="Live Demo"
                        >
                          <FiExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* POPUP DETAIL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
            {/* Modal Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[24px] p-6 md:p-10 shadow-2xl z-20 border border-slate-100 dark:border-slate-800 max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-6 top-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Title & Tag */}
              <span className="text-[9px] font-sans tracking-[0.25em] uppercase font-bold text-[#B284BE] block mb-2">
                {selectedProject.category}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#4C1D95] dark:text-white uppercase font-light tracking-wide mb-6">
                {selectedProject.title}
              </h3>

              {/* Large graphic */}
              <div className="w-full h-48 bg-slate-50 dark:bg-slate-950/45 rounded-2xl flex items-center justify-center mb-8 p-6">
                <div className="w-28 h-28">
                  {selectedProject.svg}
                </div>
              </div>

              {/* Detail desc */}
              <h4 className="font-serif text-lg font-normal text-[#4C1D95] dark:text-[#F3E8FF] mb-3">
                Overview &amp; Features
              </h4>
              <p className="font-sans text-sm text-gray-900 dark:text-slate-300 leading-relaxed font-light mb-8">
                {selectedProject.detailDesc}
              </p>

              {/* Tech Spec Grid */}
              <div className="border-t border-slate-100 dark:border-slate-800/60 pt-6 mb-8">
                <h4 className="font-serif text-sm tracking-wider font-semibold text-[#4C1D95] dark:text-[#F3E8FF] uppercase mb-4 flex items-center gap-2">
                  <FiLayers className="w-4 h-4 text-[#B284BE]" /> Technology Stack Specifications
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3.5 py-1.5 text-xs font-sans tracking-wide rounded-md bg-slate-100 dark:bg-slate-800/60 text-gray-900 dark:text-slate-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full text-xs font-sans tracking-widest uppercase font-semibold bg-[#4C1D95] hover:bg-[#4C1D95]/90 text-white flex items-center gap-2 shadow-sm transition-all"
                  >
                    <FiGithub className="w-4 h-4" /> Codebase Repository
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full text-xs font-sans tracking-widest uppercase font-semibold bg-transparent hover:bg-slate-100 dark:hover:bg-slate-850 text-[#B284BE] border border-[#B284BE] flex items-center gap-2 transition-all"
                  >
                    <FiExternalLink className="w-4 h-4" /> Live Demonstration
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
