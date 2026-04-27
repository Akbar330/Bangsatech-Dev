import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  className?: string;
  children: React.ReactNode;
  withTopAccent?: boolean;
  hoverLift?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, children, withTopAccent = false, hoverLift = false }) => (
  <div 
    className={cn(
      'bg-brand-card/40 backdrop-blur-xl border border-white/5 rounded-2xl transition-all duration-300 relative group overflow-hidden',
      withTopAccent && 'before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-linear-to-r before:from-primary before:to-accent-blue before:rounded-t-2xl',
      hoverLift && 'hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/5 hover:border-white/10 hover:bg-brand-card/60 cursor-pointer',
      className
    )}
  >
    <div className="relative z-10">{children}</div>
  </div>
);
