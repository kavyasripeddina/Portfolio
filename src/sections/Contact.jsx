import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCopy, FiCheck, FiLinkedin, FiGithub } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('kavyasripeddina@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactDetails = [
    {
      icon: <FiMail className="w-5 h-5 text-white" />,
      label: "Email Address",
      value: "kavyasripeddina@gmail.com",
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=kavyasripeddina@gmail.com",
      copyable: true
    },
    {
      icon: <FiPhone className="w-5 h-5 text-white" />,
      label: "Mobile Contact",
      value: "+91 81799 74712",
      link: "tel:+918179974712"
    },
    {
      icon: <FiMapPin className="w-5 h-5 text-white" />,
      label: "Location Details",
      value: "Visakhapatnam, Andhra Pradesh, India",
      link: "https://maps.google.com/?q=Visakhapatnam"
    },
    {
      icon: <FiLinkedin className="w-5 h-5 text-white" />,
      label: "LinkedIn Profile",
      value: "linkedin.com/in/kavyasripeddina",
      link: "https://www.linkedin.com/in/kavyasripeddina"
    },
    {
      icon: <FiGithub className="w-5 h-5 text-white" />,
      label: "GitHub Account",
      value: "github.com/kavyasripeddina",
      link: "https://github.com/kavyasripeddina"
    },
    {
      icon: <SiLeetcode className="w-5 h-5 text-white" />,
      label: "LeetCode Profile",
      value: "leetcode.com/u/Kavya_Sri_05/",
      link: "https://leetcode.com/u/Kavya_Sri_05/"
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-[#4C1D95] text-white relative overflow-hidden flex flex-col justify-center items-center min-h-[70vh]">
      {/* Soft background light */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#B284BE]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full relative z-10 text-center flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.3em] font-sans font-semibold text-[#F3E8FF] uppercase block mb-3">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-white uppercase tracking-wider">
            Contact <span className="font-normal text-[#F3E8FF]">Coordinates</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#B284BE] mx-auto mt-4" />
        </div>

        <p className="font-sans text-sm md:text-base text-white/70 leading-relaxed font-light mb-12 max-w-xl">
          Feel free to reach out directly through any of the channels below. I am always open to discussing new opportunities, data science projects, or full stack collaborations.
        </p>

        {/* Business Card Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[24px] border border-white/20 p-8 md:p-12 w-full max-w-2xl bg-white/10 backdrop-blur-sm shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {contactDetails.map((detail, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                <div className="p-3 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                  {detail.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[9px] font-sans text-white/70 uppercase tracking-widest font-semibold">{detail.label}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <a
                      href={detail.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm text-white hover:text-[#F3E8FF] transition-colors break-all leading-normal font-medium"
                    >
                      {detail.value}
                    </a>
                    {detail.copyable && (
                      <button
                        onClick={copyEmail}
                        className="p-1.5 rounded-md hover:bg-white/10 text-white/40 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                        title="Copy to clipboard"
                      >
                        {copied ? <FiCheck className="w-3.5 h-3.5 text-green-400" /> : <FiCopy className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
