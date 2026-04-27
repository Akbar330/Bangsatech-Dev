import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Zap, ArrowRight, Code, Database } from 'lucide-react';
import { Button } from '../ui/Button';
import { FrameworkFlow } from './FrameworkFlow';

const fadeUp: any = {
  hidden:  { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }
  }),
};

const floatingIcon: any = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, -100]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col items-center bg-brand-bg overflow-hidden pt-24 md:pt-32 pb-16 md:pb-20">
      {/* ── Background Parallax Layers ── */}
      <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/20 blur-[100px] md:blur-[150px] rounded-full animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-accent-blue/20 blur-[100px] md:blur-[150px] rounded-full animate-blob [animation-delay:2s]" />
      </motion.div>
      
      <div className="absolute inset-0 bg-grid-pattern opacity-5 md:opacity-10 pointer-events-none" />

      {/* Floating Elements - Hidden on mobile for performance/clarity */}
      <motion.div variants={floatingIcon} animate="animate" className="absolute top-1/3 left-10 md:left-24 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hidden lg:block z-20">
        <Code className="text-primary w-8 h-8" />
      </motion.div>
      <motion.div variants={floatingIcon} animate="animate" style={{ transitionDelay: '1s' }} className="absolute bottom-1/4 right-10 md:right-32 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl hidden lg:block z-20">
        <Database className="text-accent-blue w-10 h-10" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10">
        <div className="flex flex-col items-center text-center">

          {/* Interactive Badge */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <div className="inline-flex items-center gap-3 px-3 py-2 pr-6 md:pr-8 rounded-full bg-linear-to-r from-brand-card/80 to-transparent border border-white/10 backdrop-blur-xl mb-6 md:mb-8 cursor-pointer shadow-2xl">
              <span className="flex items-center justify-center p-2 rounded-full bg-glow-blue text-white">
                <Zap size={14} fill="currentColor" />
              </span>
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-accent-blue font-mono">Precision Engine Online</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="max-w-6xl mb-6 md:mb-8">
            <h1 className="text-5xl sm:text-8xl lg:text-[110px] font-black leading-[0.9] md:leading-[0.85] tracking-tighter text-white px-2">
              <span className="block mb-2 md:mb-6">Architecting</span>
              <span className="text-gradient drop-shadow-[0_0_30px_rgba(29,118,255,0.4)]">Digital Rareness.</span>
            </h1>
          </motion.div>

          {/* 🚀 Framework Flow - Responsible Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.8, duration: 1 }}
            className="w-full max-w-5xl mb-10 md:mb-12 px-2"
          >
            <FrameworkFlow />
          </motion.div>

          {/* Subline */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} className="max-w-3xl px-4">
            <p className="text-base md:text-xl lg:text-2xl text-brand-charcoal leading-relaxed mb-10 md:mb-12 font-medium">
              We transcend conventional engineering to build ecosystems that breathe. From <span className="text-white">React</span> to <span className="text-white">Laravel</span>, our stack is as solid as our vision.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3} className="flex flex-col sm:flex-row gap-4 md:gap-8 mb-16 md:mb-20 items-center">
            <Button size="lg" variant="glow" onClick={() => scrollTo('portfolio')} className="w-full sm:w-auto h-16 md:h-20 px-8 md:px-12 text-base md:text-lg rounded-2xl md:rounded-[2.5rem]">
              Launch Explorer
              <ArrowRight className="ml-3 md:ml-4 w-5 h-5 md:w-6 md:h-6" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo('about')} className="w-full sm:w-auto h-16 md:h-20 px-8 md:px-12 text-base md:text-lg rounded-2xl md:rounded-[2.5rem]">
              Our Blueprint
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
