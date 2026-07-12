import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CircularProgress = ({ percentage, label }) => {
  const radius = 30;
  const stroke = 3;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B284BE]/40 hover:bg-white/10 transition-all duration-300">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <svg className="absolute w-full h-full transform -rotate-90">
          <circle
            className="text-white/15"
            strokeWidth={stroke}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="32"
            cy="32"
          />
          <motion.circle
            className="text-[#B284BE]"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx="32"
            cy="32"
          />
        </svg>
        <span className="text-[11px] font-sans font-bold text-white tracking-wide">
          {percentage}%
        </span>
      </div>
      <span className="mt-3 text-[10px] tracking-widest uppercase font-sans text-[#F3E8FF] font-medium text-center">
        {label}
      </span>
    </div>
  );
};

const HorizontalBar = ({ percentage, label }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1 text-[11px] uppercase tracking-wider font-sans text-white/80">
        <span className="font-light">{label}</span>
        <span className="font-medium text-[#F3E8FF]">{percentage}%</span>
      </div>
      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#B284BE]"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("Programming");

  const categories = {
    "Programming": [
      { name: "Java", val: 90, type: "circle" },
      { name: "Python", val: 85, type: "circle" },
      { name: "SQL", val: 88, type: "circle" },
      { name: "C Programming", val: 75, type: "bar" }
    ],
    "Frontend": [
      { name: "HTML5", val: 95, type: "bar" },
      { name: "CSS3", val: 90, type: "bar" },
      { name: "JavaScript", val: 85, type: "circle" },
      { name: "React.js", val: 80, type: "circle" },
      { name: "Tailwind CSS", val: 90, type: "bar" }
    ],
    "Backend": [
      { name: "Node.js", val: 70, type: "circle" },
      { name: "Express.js", val: 75, type: "circle" },
      { name: "MySQL", val: 88, type: "circle" },
      { name: "MongoDB", val: 72, type: "circle" }
    ],
    "Data Science": [
      { name: "Machine Learning", val: 78, type: "circle" },
      { name: "PowerBI", val: 80, type: "circle" },
      { name: "Pandas & NumPy", val: 85, type: "circle" },
      { name: "Matplotlib & Seaborn", val: 82, type: "bar" },
      { name: "MS Excel", val: 90, type: "bar" }
    ],
    "AI & Cloud": [
      { name: "Prompt Engineering", val: 92, type: "circle" },
      { name: "OpenAI APIs", val: 80, type: "bar" },
      { name: "AWS Basics", val: 65, type: "bar" },
      { name: "Google Cloud Basics", val: 60, type: "bar" }
    ],
    "Tools": [
      { name: "Git & GitHub", val: 85, type: "bar" },
      { name: "VS Code", val: 95, type: "bar" },
      { name: "Postman", val: 78, type: "bar" },
      { name: "Figma", val: 70, type: "bar" }
    ]
  };

  const getSkillsByType = (category, type) => {
    return categories[category]?.filter(skill => skill.type === type) || [];
  };

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-[#4C1D95] text-white relative overflow-hidden">
      {/* Decorative gradient layout background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#B284BE]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#F3E8FF] uppercase block mb-3">
            Core Strengths
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-white uppercase tracking-wider">
            Technical <span className="font-normal text-[#B284BE]">Skills</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 max-w-3xl mx-auto">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#B284BE] text-[#4C1D95] font-semibold'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Skills Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Circular Skills (Key Focus) */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-xl tracking-wider mb-8 text-[#F3E8FF] font-light uppercase">
              Core Competencies
            </h3>
            {getSkillsByType(activeCategory, "circle").length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {getSkillsByType(activeCategory, "circle").map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <CircularProgress percentage={skill.val} label={skill.name} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center p-12 rounded-2xl bg-white/5 border border-white/5 text-white/50 text-xs tracking-wider uppercase font-sans">
                No circular progress items in this category
              </div>
            )}
          </div>

          {/* Horizontal Bar Skills (Secondary/Operational) */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="font-serif text-xl tracking-wider mb-8 text-[#F3E8FF] font-light uppercase">
              Skill Proficiency
            </h3>
            <div className="space-y-6">
              {categories[activeCategory].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <HorizontalBar percentage={skill.val} label={skill.name} />
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
