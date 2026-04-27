import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, className, children }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id={id}
      ref={ref}
      className={cn('py-32 lg:py-48 relative overflow-hidden', className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10"
      >
        {children}
      </motion.div>
      
      {/* Dynamic Background Noise/Texture Reveal */}
      <motion.div 
        animate={isInView ? { opacity: 0.05 } : { opacity: 0 }}
        className="absolute inset-0 bg-grid-pattern pointer-events-none transition-opacity duration-1000" 
      />
    </section>
  );
};
