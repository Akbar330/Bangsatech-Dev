import React, { useState } from 'react';
import { motion } from 'framer-motion';
import logoImg from '../../assets/logo_bangsatech.PNG';

const inputNodes = [
  { name: 'React', color: '#61DAFB', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'Vue', color: '#42B883', logo: 'https://cdn.simpleicons.org/vuedotjs/42B883' },
  { name: 'Svelte', color: '#FF3E00', logo: 'https://cdn.simpleicons.org/svelte/FF3E00' },
  { name: 'TypeScript', color: '#3178C6', logo: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Tailwind', color: '#06B6D4', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
];

const outputNodes = [
  { name: 'Laravel', color: '#FF2D20', logo: 'https://cdn.simpleicons.org/laravel/FF2D20' },
  { name: 'MySQL', color: '#4479A1', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
  { name: 'Python', color: '#3776AB', logo: 'https://cdn.simpleicons.org/python/3776AB' },
];

export const FrameworkFlow: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className="relative w-full h-[450px] md:h-[600px] flex items-center justify-center overflow-visible select-none bg-brand-bg/50 rounded-[2rem] md:rounded-[3rem] border border-white/5 shadow-inner">
      {/* ── SVG Background ── */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        viewBox="0 0 1000 600" 
        preserveAspectRatio="none"
      >
        <defs>
          <filter id="neonBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── Input Paths (Left to Center) ── */}
        {inputNodes.map((node, i) => {
          const yPos = 80 + i * 110;
          // Responsive x start: closer on mobile
          const path = `M 120 ${yPos} C 350 ${yPos} 420 300 500 300`;
          const isHighlighted = hoveredNode === node.name;
          
          return (
            <React.Fragment key={`in-${i}`}>
              <path d={path} stroke="white" strokeWidth="1" strokeOpacity={isHighlighted ? 0.2 : 0.05} fill="none" className="transition-all" />
              <motion.path
                d={path}
                stroke={node.color}
                strokeWidth={isHighlighted ? 3 : 2}
                fill="none"
                filter="url(#neonBlur)"
                initial={{ pathLength: 0, pathOffset: 0 }}
                animate={{ 
                  pathLength: isHighlighted ? [0, 0.4, 0] : [0, 0.15, 0],
                  pathOffset: [0, 1.1]
                }}
                transition={{
                  duration: isHighlighted ? 2 : 4 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.4
                }}
              />
            </React.Fragment>
          );
        })}

        {/* ── Output Paths (Center to Right) ── */}
        {outputNodes.map((node, i) => {
          const yPos = 150 + i * 150;
          const path = `M 500 300 C 580 300 650 ${yPos} 880 ${yPos}`;
          const isHighlighted = hoveredNode === node.name;
          
          return (
            <React.Fragment key={`out-${i}`}>
              <path d={path} stroke="white" strokeWidth="1" strokeOpacity={isHighlighted ? 0.2 : 0.05} fill="none" className="transition-all" />
              <motion.path
                d={path}
                stroke={node.color}
                strokeWidth={isHighlighted ? 3 : 2}
                fill="none"
                filter="url(#neonBlur)"
                initial={{ pathLength: 0, pathOffset: 0 }}
                animate={{ 
                  pathLength: isHighlighted ? [0, 0.4, 0] : [0, 0.15, 0],
                  pathOffset: [0, 1.1]
                }}
                transition={{
                  duration: isHighlighted ? 2.5 : 5 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.8
                }}
              />
            </React.Fragment>
          );
        })}
      </svg>

      <div className="relative w-full h-full z-10 flex items-center justify-center">
        
        {/* Left Side Nodes - Responsive scaled and adjusted */}
        <div className="absolute left-4 md:left-24 top-0 bottom-0 flex flex-col justify-around py-6 md:py-10">
          {inputNodes.map((node) => (
            <div key={node.name} className="flex items-center gap-2 md:gap-4 group">
               <span className="text-[7px] md:text-[9px] font-black uppercase tracking-widest text-brand-charcoal group-hover:text-white transition-colors hidden sm:block whitespace-nowrap">{node.name}</span>
               <motion.div
                 whileHover={{ y: -2 }}
                 onMouseEnter={() => setHoveredNode(node.name)}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-2xl bg-brand-card/90 border border-white/10 flex items-center justify-center shadow-2xl cursor-pointer group-hover:border-primary transition-all relative"
               >
                 <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundColor: node.color }} />
                 <img src={node.logo} alt={node.name} className="w-5 h-5 md:w-8 md:h-8 grayscale group-hover:grayscale-0 transition-opacity opacity-20 group-hover:opacity-100 relative z-10" />
               </motion.div>
            </div>
          ))}
        </div>

        {/* Center Main Node - Responsive sizes */}
        <div className="relative">
          <motion.div 
            animate={{ 
              boxShadow: [
                "0 0 30px rgba(29, 118, 255, 0.1)",
                "0 0 60px rgba(29, 118, 255, 0.3)",
                "0 0 30px rgba(29, 118, 255, 0.1)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-24 h-24 md:w-44 md:h-44 rounded-cl md:rounded-[3rem] bg-brand-card/80 border-2 border-primary/20 flex items-center justify-center relative overflow-hidden backdrop-blur-3xl shadow-2xl"
          >
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-accent-blue/5" />
            <img src={logoImg} alt="Bangsa Tech" className="w-12 h-12 md:w-24 md:h-24 object-contain relative z-10 scale-90 md:scale-100" />
          </motion.div>
          <div className="absolute -bottom-8 md:-bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[7px] md:text-[10px] font-black uppercase tracking-[0.4em] text-accent-blue/60">
            Tech Core
          </div>
        </div>

        {/* Right Side Nodes */}
        <div className="absolute right-4 md:right-32 top-0 bottom-0 flex flex-col justify-around py-16 md:py-20">
          {outputNodes.map((node) => (
            <div key={node.name} className="flex items-center gap-2 md:gap-4 group">
               <motion.div
                 whileHover={{ y: -2 }}
                 onMouseEnter={() => setHoveredNode(node.name)}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-2xl bg-brand-card/90 border border-white/10 flex items-center justify-center shadow-2xl cursor-pointer group-hover:border-primary transition-all relative order-1"
               >
                 <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundColor: node.color }} />
                 <img src={node.logo} alt={node.name} className="w-5 h-5 md:w-8 md:h-8 grayscale group-hover:grayscale-0 transition-opacity opacity-20 group-hover:opacity-100 relative z-10" />
               </motion.div>
               <span className="text-[7px] md:text-[9px] font-black uppercase tracking-widest text-brand-charcoal group-hover:text-white transition-colors hidden sm:block order-2 whitespace-nowrap">{node.name}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
