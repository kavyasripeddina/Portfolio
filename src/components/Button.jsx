import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href, 
  download,
  className = '', 
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 rounded-full font-sans text-sm tracking-widest uppercase transition-all duration-300 overflow-hidden font-medium cursor-pointer";
  
  const variants = {
    primary: "bg-[#B284BE] text-[#4C1D95] border border-transparent shadow-sm hover:shadow-md hover:bg-[#be97c9]",
    secondary: "bg-transparent text-[#B284BE] border border-[#B284BE] hover:bg-[#B284BE] hover:text-[#4C1D95]",
    outlineWhite: "bg-transparent text-white border border-white/30 hover:bg-white hover:text-[#4C1D95]"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    if (download) {
      return (
        <motion.a
          href={href}
          download={download}
          className={combinedClassName}
          whileHover={{ y: -3 }}
          whileTap={{ y: 0 }}
          {...props}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{ y: -3 }}
        whileTap={{ y: 0 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClassName}
      whileHover={{ y: -3 }}
      whileTap={{ y: 0 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
