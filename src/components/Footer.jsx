import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { motion } from 'framer-motion';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    { icon: <FiGithub className="w-5 h-5" />, href: "https://github.com/kavyasripeddina", label: "GitHub" },
    { icon: <FiLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/kavyasripeddina", label: "LinkedIn" },
    { icon: <SiLeetcode className="w-5 h-5" />, href: "https://leetcode.com/u/Kavya_Sri_05/", label: "LeetCode" },
    { icon: <FiMail className="w-5 h-5" />, href: "https://mail.google.com/mail/?view=cm&fs=1&to=kavyasripeddina@gmail.com", label: "Email" },
  ];

  return (
    <footer className="bg-[#4C1D95] text-white py-16 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative luxury shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#B284BE]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Scroll To Top Button */}
        <motion.button
          onClick={scrollToTop}
          className="mb-8 p-3 rounded-full border border-white/20 text-[#B284BE] hover:bg-[#B284BE] hover:text-[#4C1D95] transition-all duration-300 shadow-md cursor-pointer hover:border-transparent flex items-center justify-center"
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          <FiArrowUp className="w-5 h-5" />
        </motion.button>

        {/* Logo Monogram */}
        <h2 className="font-serif text-3xl tracking-[0.2em] font-light uppercase mb-6">
          KAVYA<span className="text-[#B284BE]">.</span>SRI
        </h2>

        <p className="font-sans text-xs tracking-widest text-white/50 uppercase max-w-md text-center leading-relaxed mb-8">
          Computer Science Student & Aspiring Data Analyst. Turning ideas into data-driven experiences.
        </p>

        {/* Social Icons */}
        <div className="flex space-x-6 mb-12">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-[#B284BE] transition-all duration-300"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10 text-xs tracking-widest uppercase font-medium text-white/70">
          <button onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Home</button>
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">About</button>
          <button onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Skills</button>
          <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Experience</button>
          <button onClick={() => document.getElementById('workshops')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Workshops</button>
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Projects</button>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#B284BE] transition-colors">Contact</button>
        </div>

        {/* Divider */}
        <div className="w-full max-w-4xl h-[1px] bg-white/10 mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-4xl text-[10px] tracking-widest text-white/40 uppercase">
          <p>© {new Date().getFullYear()} Peddina Kavya Sri. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-light">Designed for elegance & high performance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
