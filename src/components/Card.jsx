import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, delay = 0, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay, ease: [0.215, 0.610, 0.355, 1.000] }}
      whileHover={hoverEffect ? { 
        y: -6, 
        transition: { duration: 0.3, ease: "easeOut" }
      } : {}}
      className={`glass-card rounded-[20px] md:rounded-[24px] p-6 md:p-8 shadow-sm transition-shadow duration-300 ${
        hoverEffect ? 'hover:shadow-[0_15px_35px_-5px_rgba(47,80,97,0.06)] dark:hover:shadow-[0_15px_35px_-5px_rgba(0,0,0,0.2)]' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
