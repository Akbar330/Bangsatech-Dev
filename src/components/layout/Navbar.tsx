import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/data';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import logoImg from '../../assets/logo_bangsatech.PNG';

export const Navbar: React.FC = () => {
  const isScrolled = useScrollAnimation(20);
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 w-[95%] max-w-7xl',
        isScrolled
          ? 'py-3 px-6 bg-brand-card/80 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5 rounded-2xl'
          : 'py-5 px-6 bg-transparent'
      )}>
        <div className="flex items-center justify-between">

          {/* New Image Logo Implementation */}
          <a href="#home" className="flex items-center gap-4 group" aria-label="Bangsa Tech Dev home">
            <div className="relative overflow-hidden rounded-xl">
              <motion.img 
                src={logoImg} 
                alt="Bangsa Tech Logo" 
                className="h-10 w-auto object-contain transform group-hover:scale-110 transition-transform duration-500"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              />
              {/* Subtle glow behind logo on hover */}
              <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl leading-none tracking-tighter text-white">BANGSA</span>
              <span className="text-[9px] font-bold text-accent-blue tracking-[0.3em] uppercase leading-none mt-1">Tech Dev</span>
            </div>
          </a>

          {/* Desktop Nav with staggered reveal */}
          <nav className="hidden md:flex items-center gap-1 bg-brand-bg/40 border border-white/5 p-1.5 rounded-2xl backdrop-blur-md">
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => scrollTo(link.href)}
                className="px-5 py-2.5 text-[10px] font-black uppercase tracking-widest text-brand-charcoal hover:text-white transition-all rounded-xl hover:bg-white/5 relative group"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-1/2 transition-all duration-300" />
              </motion.button>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button size="sm" variant="glow" onClick={() => scrollTo('#contact')} className="h-11 px-8 rounded-2xl">
              Get In Touch
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white hover:text-accent-blue transition-colors p-3 bg-brand-card/50 rounded-xl border border-white/5"
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-40 bg-brand-bg/95 flex flex-col pt-32 px-10"
          >
            <nav className="flex flex-col gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-5xl font-black text-brand-charcoal hover:text-white text-left transition-colors flex items-center group relative"
                >
                  <span className="text-stroke-sm text-transparent group-hover:text-primary transition-all mr-4">0{i+1}</span>
                  {link.label}
                </motion.button>
              ))}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Button className="w-full mt-12 py-6 text-lg" variant="glow" onClick={() => scrollTo('#contact')}>Start A Project</Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
