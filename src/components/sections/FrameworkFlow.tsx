import React from 'react';
import { motion } from 'framer-motion';

const STACK_TREE = [
  {
    layer: 'Frontend',
    techs: [
      { name: 'React / Next.js', color: 'text-[#61DAFB]' },
      { name: 'Vue / Nuxt', color: 'text-[#42B883]' },
      { name: 'Tailwind CSS', color: 'text-[#06B6D4]' },
      { name: 'TypeScript', color: 'text-[#3178C6]' },
    ]
  },
  {
    layer: 'Backend Engineering',
    techs: [
      { name: 'Laravel', color: 'text-[#FF2D20]' },
      { name: 'Python', color: 'text-[#3776AB]' },
      { name: 'Node.js', color: 'text-[#339933]' },
    ]
  },
  {
    layer: 'Infrastructure & DB',
    techs: [
      { name: 'PostgreSQL / MySQL', color: 'text-[#4479A1]' },
      { name: 'Docker / CI/CD', color: 'text-[#2496ED]' },
      { name: 'AWS / Vercel Cloud', color: 'text-[#FFFFFF]' },
    ]
  }
];

export const FrameworkFlow: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto font-mono text-sm md:text-base text-brand-charcoal py-10">
      
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-3 mb-2"
      >
        <span className="text-primary font-bold">~</span>
        <span className="text-white font-bold tracking-tight">BangsaTech</span>
        <span className="text-white/40">/ core-stack</span>
      </motion.div>

      <div className="pl-3 md:pl-5 border-l border-white/10 ml-2 mt-4 space-y-6 md:space-y-8 relative">
        {STACK_TREE.map((section, sIdx) => {
          const isLastSection = sIdx === STACK_TREE.length - 1;
          
          return (
            <div key={section.layer} className="relative">
              {/* Category Branch connector */}
              <div className="absolute -left-[13px] md:-left-[21px] top-3 w-4 md:w-6 h-[1px] bg-white/10" />
              
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: sIdx * 0.1 }}
                className="flex items-center gap-3 mb-3 relative"
              >
                <div className="font-bold text-white/80 tracking-widest uppercase text-[10px] md:text-xs bg-brand-bg pr-4">
                  ./{section.layer.toLowerCase().replace(' ', '-')}
                </div>
              </motion.div>

              <div className="pl-6 md:pl-8 space-y-2.5">
                {section.techs.map((tech, tIdx) => {
                  const isLastTech = tIdx === section.techs.length - 1;
                  return (
                    <motion.div 
                      key={tech.name}
                      initial={{ opacity: 0, x: -5 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (sIdx * 0.1) + (tIdx * 0.05) }}
                      className="flex items-center gap-3 group cursor-default"
                    >
                      <span className="text-white/20 select-none">
                        {isLastTech ? '└──' : '├──'}
                      </span>
                      <span className={`transition-colors duration-300 md:opacity-70 md:group-hover:opacity-100 ${tech.color}`}>
                        {tech.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      
    </div>
  );
};
