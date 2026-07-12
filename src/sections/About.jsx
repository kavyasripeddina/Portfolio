import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { FiBookOpen, FiMapPin, FiGlobe, FiSmile } from 'react-icons/fi';

const About = () => {
  const education = [
    {
      course: "B.Tech, Computer Science and Engineering (Data Science)",
      institute: "Anil Neerukonda Institute of Technology and Sciences (ANITS)",
      score: "9.24 CGPA",
      year: "2023 - 2027"
    },
    {
      course: "Class XII (Intermediate)",
      institute: "Sri Chaitanya Junior College (BIEAP)",
      score: "97.3%",
      year: "2021 - 2023"
    },
    {
      course: "Class X (Secondary School)",
      institute: "Geetanjali School (BSEAP)",
      score: "99.0%",
      year: "2021"
    }
  ];

  const softSkills = [
    "Analytical & Problem Solving", "Time Management", "Professional Ethics",
    "Continuous Learning", "Collaborative Leadership", "Mathematical Aptitude",
    "Persistence & Resilience", "Emotional Stability", "Hard Work & Integrity"
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            Biography
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            About <span className="font-normal text-[#B284BE]">Me</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1 & 2: Professional Summary & Education */}
          <div className="lg:col-span-2 space-y-8">
            <Card hoverEffect={false} className="h-full flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl text-black dark:text-[#F3E8FF] font-normal mb-6 flex items-center gap-3">
                  <FiSmile className="text-[#7C3AED] w-5 h-5" /> Professional Summary
                </h3>
                <p className="font-sans text-sm md:text-base text-gray-900 dark:text-slate-300 leading-relaxed font-light mb-8">
                  I am a passionate Computer Science (Data Science) student who enjoys building web applications, analyzing data, solving coding problems, and creating AI-powered solutions. I love learning new technologies and turning ideas into impactful projects.
                </p>
                <p className="font-sans text-sm md:text-base text-gray-900 dark:text-slate-300 leading-relaxed font-light">
                  Currently in my third year of study, I am strengthening my fundamentals in Java, databases, machine learning, and full stack web development. I focus on structural integrity in coding, optimization in queries, and elegance in user interfaces.
                </p>
              </div>

              {/* Quick Academic Mini-Grid */}
              <div className="border-t border-slate-100 dark:border-slate-800/60 pt-8 mt-8">
                <h4 className="font-serif text-lg text-black dark:text-[#F3E8FF] font-normal mb-6 flex items-center gap-3">
                  <FiBookOpen className="text-[#7C3AED] w-5 h-5" /> Academic History
                </h4>
                <div className="space-y-6">
                  {education.map((edu, idx) => (
                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between text-sm py-2">
                      <div className="max-w-md">
                        <p className="font-sans font-semibold text-slate-900 dark:text-slate-200">{edu.course}</p>
                        <p className="font-sans text-xs text-gray-900 dark:text-slate-400 font-light mt-1">{edu.institute}</p>
                      </div>
                      <div className="mt-2 md:mt-0 flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-right">
                        <span className="text-[#B284BE]">{edu.score}</span>
                        <span className="text-slate-400 dark:text-slate-600">|</span>
                        <span className="text-gray-900 dark:text-slate-400 font-light">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Column 3: Stats, Traits, and Core Details */}
          <div className="space-y-8">
            {/* Quick Details Card */}
            <Card hoverEffect={true}>
              <h3 className="font-serif text-xl text-black dark:text-[#F3E8FF] font-normal mb-6 flex items-center gap-3">
                <FiMapPin className="text-[#7C3AED] w-5 h-5" /> Basic Information
              </h3>
              <ul className="space-y-4 text-sm font-sans font-light">
                <li className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-gray-900 dark:text-slate-400">Location:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">Visakhapatnam, India</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-gray-900 dark:text-slate-400">College:</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">ANITS (CSE - Data Science)</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800/40">
                  <span className="text-gray-900 dark:text-slate-400">CGPA:</span>
                  <span className="font-semibold text-[#B284BE]">9.24 / 10</span>
                </li>
                <li className="flex justify-between py-2">
                  <span className="text-gray-900 dark:text-slate-400">Email:</span>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kavyasripeddina@gmail.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 dark:text-slate-200 hover:text-[#B284BE] transition-colors break-all">kavyasripeddina@gmail.com</a>
                </li>
              </ul>
            </Card>

            {/* Languages Known Card */}
            <Card hoverEffect={true}>
              <h3 className="font-serif text-xl text-black dark:text-[#F3E8FF] font-normal mb-6 flex items-center gap-3">
                <FiGlobe className="text-[#7C3AED] w-5 h-5" /> Languages
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {["English (Professional)", "Telugu (Native)", "Hindi (Conversational)"].map((lang, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-xs tracking-wider rounded-full bg-[#4C1D95]/5 dark:bg-white/5 border border-[#4C1D95]/10 dark:border-white/10 font-sans font-semibold text-black dark:text-white/80"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </Card>

            {/* Traits & Soft Skills Card */}
            <Card hoverEffect={true}>
              <h3 className="font-serif text-xl text-black dark:text-[#F3E8FF] font-normal mb-6">
                Personal Traits
              </h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-xs rounded-lg bg-[#B284BE]/10 text-[#B284BE] dark:bg-[#B284BE]/5 font-sans font-medium hover:bg-[#B284BE] hover:text-[#4C1D95] dark:hover:text-[#4C1D95] transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
