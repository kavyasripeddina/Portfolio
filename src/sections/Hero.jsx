import React, { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const titles = [
  "Data Analyst",
  "Full Stack Developer",
  "Java Developer",
  "AI Enthusiast",
  "Problem Solver"
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && currentText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? currentTitle.substring(0, currentText.length - 1)
            : currentTitle.substring(0, currentText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const socialLinks = [
    { icon: <FiGithub className="w-5 h-5" />, href: "https://github.com/kavyasripeddina", label: "GitHub" },
    { icon: <FiLinkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/kavyasripeddina", label: "LinkedIn" },
    { icon: <SiLeetcode className="w-5 h-5" />, href: "https://leetcode.com/u/Kavya_Sri_05/", label: "LeetCode" },
    { icon: <FiMail className="w-5 h-5" />, href: "https://mail.google.com/mail/?view=cm&fs=1&to=kavyasripeddina@gmail.com", label: "Email" },
  ];

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col lg:flex-row relative">
      {/* LEFT SIDE - Deep Violet Background (#4C1D95) */}
      <div className="w-full lg:w-1/2 bg-[#4C1D95] text-white flex flex-col justify-center px-8 md:px-16 lg:px-24 py-24 lg:py-16 relative overflow-hidden">
        {/* Soft background light */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-sans text-xs md:text-sm tracking-[0.3em] text-[#F3E8FF] uppercase mb-4">
              Welcome to my portfolio
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-wide leading-tight mb-6"
          >
            Peddina <br className="hidden md:block" />
            <span className="font-normal text-[#F3E8FF]">Kavya Sri</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="h-10 flex items-center mb-6"
          >
            <p className="font-sans text-lg md:text-xl text-white/95 font-light">
              I am a <span className="text-[#B284BE] font-medium typing-cursor">{currentText}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans text-sm md:text-base text-white/70 leading-relaxed font-light mb-10 max-w-lg"
          >
            Computer Science (Data Science) Student &amp; Aspiring Data Analyst. Passionate about building elegant web solutions, resolving algorithms, and extracting meaningful patterns from data.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              variant="primary"
              href="/resume.pdf"
              download="Kavya_Sri_Resume.pdf"
            >
              Resume
            </Button>
            <Button
              variant="secondary"
              onClick={() => handleScrollTo('projects')}
            >
              Projects
            </Button>
            <Button
              variant="outlineWhite"
              onClick={() => handleScrollTo('contact')}
            >
              Contact
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center space-x-5"
          >
            <span className="text-white/30 font-sans text-xs tracking-widest uppercase">Follow Me</span>
            <div className="h-[1px] w-8 bg-white/20" />
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#B284BE] transition-colors duration-300"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE - African Violet Background (#B284BE) */}
      <div className="w-full lg:w-1/2 bg-[#B284BE] flex items-center justify-center px-8 md:px-16 py-20 lg:py-0 relative overflow-hidden">
        {/* Soft circle highlights */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#4C1D95]/5 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="relative w-full max-w-md aspect-[3/4] rounded-[24px] overflow-hidden shadow-2xl p-6 md:p-8 flex flex-col justify-between border border-white/10 bg-[#4C1D95]"
        >
          {/* User profile photo */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/kavya.jpg" 
              alt="Peddina Kavya Sri" 
              className="w-full h-full object-cover object-center" 
            />
            {/* Luxury gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#4C1D95]/80 via-[#4C1D95]/10 to-transparent" />
          </div>

          {/* Grid lines simulating a magazine cover grid */}
          <div className="absolute inset-6 border border-white/10 pointer-events-none rounded-[16px] z-10" />

          {/* Issue Header */}
          <div className="relative z-10 flex justify-between text-[9px] font-sans tracking-[0.3em] uppercase text-white/50">
            <span>Issue 01 // Portfolio</span>
            <span>Est. 2026</span>
          </div>

          {/* Bottom typography */}
          <div className="relative z-10 mt-auto text-left">
            <h3 className="font-serif text-3xl font-light text-white tracking-wide mb-1 leading-none uppercase">
              KAVYA SRI
            </h3>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#B284BE] font-medium">
              Data Science // Full Stack
            </p>
            <div className="mt-4 flex items-center space-x-3 text-[9px] tracking-wider font-sans text-white/40">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B284BE]" />
              <span>Available for projects</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elegant scroll progress bubble at bottom middle of screen */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center z-20 cursor-pointer pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Scroll</span>
        <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-4 bg-[#B284BE]"
            animate={{
              y: [0, 24, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
