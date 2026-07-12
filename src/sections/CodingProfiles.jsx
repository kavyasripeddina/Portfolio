import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

const CodingProfiles = () => {
  const profiles = [
    {
      name: "LeetCode",
      icon: <SiLeetcode className="w-6 h-6 text-[#FFA116]" />,
      link: "https://leetcode.com/u/Kavya_Sri_05/",
      stats: [
        { label: "Problems Solved", val: "400+" },
        { label: "Current Streak", val: "45 Days" },
        { label: "Global Ranking", val: "Top 12%" },
        { label: "Badges Earned", val: "2025 Annual" }
      ],
      desc: "Primarily solve core data structure and algorithm coding challenges in Java and Python."
    },
    {
      name: "GitHub",
      icon: <FiGithub className="w-6 h-6 text-gray-900 dark:text-white" />,
      link: "https://github.com/kavyasripeddina",
      stats: [
        { label: "Contributions", val: "280+ Year" },
        { label: "Repositories", val: "14 Active" },
        { label: "Followers", val: "24" },
        { label: "Streak", val: "18 Days" }
      ],
      desc: "Hosting my MERN Stack projects, SQL schema designs, and ML analytical models.",
      hasGraph: true
    },
    {
      name: "CodeChef",
      icon: <SiCodechef className="w-6 h-6 text-[#5B4636]" />,
      link: "https://www.codechef.com/users/kavyapeddina",
      stats: [
        { label: "Star Rating", val: "2-Star Chef" },
        { label: "Global Rating", val: "1452" },
        { label: "Contests Played", val: "12" },
        { label: "Solutions", val: "68 Solved" }
      ],
      desc: "Competing in short, timed algorithmic contests to sharpen high-pressure logic optimization."
    }
  ];

  const renderSimulatedGraph = () => {
    const columns = 24;
    const rows = 5;
    const grid = [];
    
    for (let c = 0; c < columns; c++) {
      const colCells = [];
      for (let r = 0; r < rows; r++) {
        const rand = Math.random();
        let bgClass = "bg-slate-100 dark:bg-slate-800";
        if (rand > 0.8) bgClass = "bg-[#B284BE]";
        else if (rand > 0.6) bgClass = "bg-[#B284BE]/70";
        else if (rand > 0.4) bgClass = "bg-[#B284BE]/40";
        else if (rand > 0.2) bgClass = "bg-[#B284BE]/20";

        colCells.push(
          <div key={`${c}-${r}`} className={`w-1.5 h-1.5 rounded-sm ${bgClass}`} />
        );
      }
      grid.push(
        <div key={c} className="flex flex-col gap-1">
          {colCells}
        </div>
      );
    }
    return (
      <div className="mt-6 border-t border-slate-100 dark:border-slate-800/40 pt-5">
        <span className="text-[8px] uppercase tracking-wider text-slate-400 block mb-3 font-semibold">Simulated Activity Heatmap</span>
        <div className="flex gap-1 overflow-x-auto pb-1 max-w-full">
          {grid}
        </div>
      </div>
    );
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#E57F84] uppercase block mb-3">
            Competitive Coding
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-[#2F5061] dark:text-white uppercase tracking-wider">
            Coding <span className="font-normal text-[#E57F84]">Profiles</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#E57F84] mx-auto mt-4" />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {profiles.map((profile, index) => (
            <Card key={index} hoverEffect={true} className="flex flex-col justify-between border-slate-200/50 dark:border-slate-800/40">
              
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {profile.icon}
                    <h3 className="font-serif text-xl font-normal text-[#2F5061] dark:text-white">
                      {profile.name}
                    </h3>
                  </div>
                  <a
                    href={profile.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-slate-100 dark:bg-slate-850 hover:bg-[#E57F84]/15 hover:text-[#E57F84] text-gray-900 dark:text-slate-450 transition-all duration-300"
                    aria-label={`Visit ${profile.name}`}
                  >
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <p className="font-sans text-xs text-gray-900 dark:text-slate-400 font-light mb-6">
                  {profile.desc}
                </p>

                {/* Mini Stats Grid */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-2 border-t border-slate-100 dark:border-slate-800/40 pt-5 text-sm font-sans">
                  {profile.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex flex-col">
                      <span className="text-[10px] tracking-wider text-slate-400 dark:text-slate-500">{stat.label}</span>
                      <span className="font-medium text-[#2F5061] dark:text-[#FFD6D9] mt-0.5">{stat.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {profile.hasGraph && renderSimulatedGraph()}

            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CodingProfiles;
