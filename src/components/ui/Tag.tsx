import React from 'react';
import { cn } from '../../utils/cn';

interface TagProps {
  className?: string;
  children: React.ReactNode;
}

export const Tag: React.FC<TagProps> = ({ className, children }) => (
  <span className={cn(
    'inline-block px-3 py-1 bg-white/5 border border-white/10 text-white/80 text-[10px] font-mono rounded-full font-bold uppercase tracking-widest backdrop-blur-sm group-hover:border-primary/50 group-hover:text-primary transition-colors duration-300',
    className
  )}>
    {children}
  </span>
);
