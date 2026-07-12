import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiDatabase, FiAward, FiCode, FiZap, FiBriefcase } from 'react-icons/fi';

const StatCard = ({ icon, label, targetValue, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(targetValue, 10);
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = Math.ceil(end / totalSteps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [inView, targetValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center p-8 rounded-[24px] bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 hover:shadow-premium dark:hover:shadow-premium-dark transition-all duration-300 relative group"
    >
      {/* Icon frame */}
      <div className="p-4 rounded-full bg-[#B284BE]/10 dark:bg-[#B284BE]/5 text-[#B284BE] mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      {/* Number */}
      <span className="font-serif text-4xl md:text-5xl font-light text-[#4C1D95] dark:text-[#F3E8FF] mb-2">
        {count}{suffix}
      </span>

      {/* Label */}
      <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-semibold text-slate-400 text-center">
        {label}
      </span>
    </motion.div>
  );
};

const Achievements = () => {
  const stats = [
    {
      icon: <FiDatabase className="w-6 h-6" />,
      label: "Projects Completed",
      targetValue: "6"
    },
    {
      icon: <FiAward className="w-6 h-6" />,
      label: "Certificates Earned",
      targetValue: "6"
    },
    {
      icon: <FiCode className="w-6 h-6" />,
      label: "Coding Problems Solved",
      targetValue: "400",
      suffix: "+"
    },
    {
      icon: <FiZap className="w-6 h-6" />,
      label: "Hackathon Rounds",
      targetValue: "2"
    },
    {
      icon: <FiBriefcase className="w-6 h-6" />,
      label: "Internships Done",
      targetValue: "2"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-white dark:bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto">
        {/* Stat Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className={idx === 4 ? 'col-span-2 lg:col-span-1 mx-auto w-full max-w-[240px] lg:max-w-none' : ''}>
              <StatCard
                icon={stat.icon}
                label={stat.label}
                targetValue={stat.targetValue}
                suffix={stat.suffix}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
