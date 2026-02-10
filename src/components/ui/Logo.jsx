import React from 'react';
import { motion } from 'framer-motion';

export default function Logo({ size = 'md', animated = false }) {
  const sizes = {
    sm: { text: 'text-2xl', icon: 24 },
    md: { text: 'text-4xl', icon: 40 },
    lg: { text: 'text-6xl', icon: 60 },
    xl: { text: 'text-8xl', icon: 80 }
  };

  const Wrapper = animated ? motion.div : 'div';
  const animationProps = animated ? {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  } : {};

  return (
    <Wrapper {...animationProps} className="flex items-center gap-2">
      <div className="relative">
        <motion.div
          className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <span className="text-white font-bold text-xl">7</span>
        </motion.div>
      </div>
      <div className="flex flex-col">
        <span className={`${sizes[size].text} font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent tracking-tight`}>
          7views
        </span>
        <span className="text-xs text-orange-500 font-medium tracking-widest uppercase">
          Interior Design
        </span>
      </div>
    </Wrapper>
  );
}