import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Experience', target: 'experience' },
  { label: 'Workshops', target: 'workshops' },
  { label: 'Projects', target: 'projects' },
  { label: 'Certificates', target: 'certifications' },
  { label: 'Contact', target: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 100;
      for (const item of menuItems) {
        const el = document.getElementById(item.target);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.target);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-[990] transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md shadow-sm border-b border-slate-200/10'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Branding */}
          <button
            onClick={() => scrollToSection('home')}
            className={`font-serif text-xl tracking-[0.15em] font-medium uppercase transition-colors ${isScrolled ? 'text-[#2F5061] dark:text-white' : 'text-white'}`}
          >
            Kavya<span className="text-[#E57F84]">.</span>Sri
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-10">
            <ul className="flex space-x-8">
              {menuItems.map((item) => (
                <li key={item.target} className="relative">
                  <button
                    onClick={() => scrollToSection(item.target)}
                    className={`font-sans text-xs tracking-widest uppercase transition-colors duration-300 font-semibold ${
                      activeSection === item.target
                        ? 'text-[#B284BE]'
                        : isScrolled ? 'text-slate-900 dark:text-slate-300 hover:text-[#4C1D95] dark:hover:text-white' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                  {activeSection === item.target && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#B284BE] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Navigation Trigger buttons */}
          <div className="flex items-center space-x-4 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#4C1D95] dark:text-slate-300 hover:text-[#B284BE] dark:hover:text-[#B284BE] transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 w-full bg-white dark:bg-[#0F172A] z-[980] border-b border-slate-100 dark:border-slate-800/40 shadow-lg px-6 py-8 flex flex-col space-y-6 lg:hidden"
          >
            <ul className="flex flex-col space-y-5">
              {menuItems.map((item) => (
                <li key={item.target}>
                  <button
                    onClick={() => scrollToSection(item.target)}
                    className={`w-full text-left font-sans text-sm tracking-widest uppercase transition-colors font-semibold ${
                      activeSection === item.target
                        ? 'text-[#B284BE]'
                        : 'text-gray-900 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
