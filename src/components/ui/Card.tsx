import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps {
  className?: string;
  children: React.ReactNode;
  withTopAccent?: boolean;
  hoverLift?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, children, withTopAccent = false, hoverLift = false }) => (
  <motion.div 
    whileHover={hoverLift ? { y: -8, scale: 1.01 } : {}}
    transition={{ type: "spring", stiffness: 400, damping: 30 }}
    className={cn(
      'glass-card rounded-[2.5rem] transition-all duration-500 relative group overflow-hidden',
      withTopAccent && 'before:absolute before:top-0 before:left-0 before:right-0 before:h-1.5 before:bg-linear-to-r before:from-primary before:to-accent-blue before:rounded-t-[2.5rem]',
      hoverLift && 'cursor-pointer hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] hover:border-white/20',
      className
    )}
  >
    {/* Animated Gradient Glow Follower (Pseudo-Magnetic) */}
    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-700 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(29,118,255,0.4)_0%,transparent_70%)]" />
    
    <div className="relative z-10">{children}</div>
  </motion.div>
);
