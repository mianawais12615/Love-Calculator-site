import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[#FFF5F7]" />
      
      {/* Glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-rose-200/50 rounded-full blur-[140px] animate-pulse-slow" />
      <div className="absolute bottom-[-150px] right-[-100px] w-[60%] h-[60%] bg-purple-200/40 rounded-full blur-[150px] animate-pulse-slow" />
      
      {/* Subtle lines or patterns if needed, but keeping it clean for Artistic Flair */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} 
      />

      {/* Floating Hearts */}
      <FloatingHearts count={15} />
    </div>
  );
};

const FloatingHearts = ({ count }: { count: number }) => {
  const hearts = Array.from({ length: count });
  
  return (
    <>
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: '110vh',
            scale: Math.random() * 0.5 + 0.5,
            opacity: 0
          }}
          animate={{ 
            y: '-10vh',
            opacity: [0, 0.3, 0.3, 0],
            rotate: Math.random() * 360
          }}
          transition={{ 
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-primary/20"
        >
          <Heart fill="currentColor" size={Math.random() * 40 + 20} />
        </motion.div>
      ))}
    </>
  );
};
