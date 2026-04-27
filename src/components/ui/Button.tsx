import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'outline' | 'ghost' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, type = 'button', ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled}
        whileHover={disabled ? {} : { y: -3, scale: 1.02 }}
        whileTap={disabled ? {} : { scale: 0.97 }}
        className={cn(
          'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 cursor-pointer overflow-hidden relative group',
          
          variant === 'primary' && 'bg-glow-blue text-white',
          variant === 'glow'    && 'bg-glow-blue text-white shadow-[0_0_20px_rgba(29,118,255,0.5)] hover:shadow-[0_0_35px_rgba(29,118,255,0.7)]',
          variant === 'outline'  && 'bg-transparent border-2 border-primary/50 text-white hover:border-primary hover:bg-primary/10',
          variant === 'ghost'    && 'bg-brand-card text-brand-charcoal hover:text-white hover:bg-brand-card/80',
          
          size === 'sm' && 'px-4 py-2 text-sm',
          size === 'md' && 'px-7 py-3.5 text-base',
          size === 'lg' && 'px-10 py-5 text-lg',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        {...props}
      >
        <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);
Button.displayName = 'Button';
