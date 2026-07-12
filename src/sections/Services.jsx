import React from 'react';
import Card from '../components/Card';
import { FiCode, FiBarChart2, FiPieChart, FiCpu, FiServer } from 'react-icons/fi';

const servicesData = [
  {
    num: "01",
    title: "Web Development",
    desc: "Building clean, high-performance, and responsive single-page web applications. Crafting fluid user interfaces with React, Vite, and modern style libraries.",
    icon: <FiCode className="w-6 h-6" />
  },
  {
    num: "02",
    title: "Data Analytics",
    desc: "Preprocessing unstructured data models, running exploratory data analyses (EDA) to trace key metrics, and training predictive regression or classification engines.",
    icon: <FiBarChart2 className="w-6 h-6" />
  },
  {
    num: "03",
    title: "Dashboard Design",
    desc: "Designing operational reporting layers with MS Excel and Power BI. Mapping complex database schemas into actionable charts and graphs.",
    icon: <FiPieChart className="w-6 h-6" />
  },
  {
    num: "04",
    title: "AI Solutions",
    desc: "Leveraging Large Language Models (LLMs) and OpenAI API frameworks. Optimizing prompts and designing intelligent resume parses or planner scripts.",
    icon: <FiCpu className="w-6 h-6" />
  },
  {
    num: "05",
    title: "Backend Development",
    desc: "Architecting structured database schemas (MySQL, MongoDB) and coding clean API routers (Node.js, Express.js) with BCNF alignment models.",
    icon: <FiServer className="w-6 h-6" />
  }
];

const Services = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50 dark:bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#B284BE] uppercase block mb-3">
            What I Deliver
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-black dark:text-white uppercase tracking-wider">
            Professional <span className="font-normal text-[#B284BE]">Services</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <Card
              key={idx}
              hoverEffect={true}
              className="flex flex-col justify-between border-slate-205 dark:border-slate-800/40 relative group"
            >
              {/* Order Num */}
              <div className="absolute top-6 right-8 font-serif text-4xl text-[#B284BE]/15 group-hover:text-[#B284BE]/30 transition-colors pointer-events-none select-none font-semibold">
                {service.num}
              </div>

              <div>
                {/* Icon box */}
                <div className="p-3.5 w-fit rounded-xl bg-[#4C1D95]/5 dark:bg-white/5 text-[#B284BE] mb-8 group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Service Name */}
                <h3 className="font-serif text-xl font-normal text-black dark:text-white mb-4 group-hover:text-[#7C3AED] transition-colors leading-snug">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs md:text-sm text-gray-900 dark:text-slate-400 font-normal leading-relaxed">
                  {service.desc}
                </p>
              </div>

              {/* Bottom decorative line */}
              <div className="w-0 h-[1.5px] bg-[#B284BE] mt-8 group-hover:w-full transition-all duration-500" />
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
