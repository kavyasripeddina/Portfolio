import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MouseFollower = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springX = useSpring(cursorX, { damping: 40, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 40, stiffness: 300 });

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Ambient background glow tracking cursor */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#B284BE]/5 blur-[100px] pointer-events-none z-10 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          x: springX,
          y: springY,
        }}
      />
      {/* Minimal precision tracker */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border border-[#B284BE]/30 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          x: springX,
          y: springY,
        }}
      />
    </>
  );
};

export default MouseFollower;
