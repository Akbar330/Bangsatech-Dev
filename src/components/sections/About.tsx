import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../layout/SectionWrapper';
import { ABOUT_CARDS, COMPANY_STORY, STATS } from '../../constants/data';
import { ShieldCheck, Clock, Award, Star, CheckCircle2 } from 'lucide-react';

const fadeUp: any = {
  hidden:  { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.1 }
  }),
};

const ICONS = [ShieldCheck, Clock, Award, Star];

export const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-brand-bg relative pb-24 md:pb-32 px-4 md:px-0">
      
      {/* Container limit logic for structural elegance */}
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Header - Left Aligned Minimalist */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 justify-between items-start mb-16 md:mb-24">
          <div className="lg:w-1/2">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 text-accent-blue text-[10px] font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              Why Choose Us
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tighter mb-8">
              Engineered for <br className="hidden md:block" /> Scaling Business.
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-brand-charcoal leading-relaxed">
              {COMPANY_STORY}
            </motion.p>
          </div>

          <motion.div variants={fadeUp} custom={3} className="lg:w-5/12 bg-white/5 border border-white/5 p-8 md:p-10 rounded-[2rem] backdrop-blur-sm self-stretch flex flex-col justify-center">
            <h3 className="text-white font-bold text-xl mb-6">Our Track Record</h3>
            <div className="space-y-4">
               {[
                 "Vercel-level site performance optimizations",
                 "Micro-service backend architectures via AWS",
                 "Complex state management via React & Next.js"
               ].map((item, id) => (
                 <div key={id} className="flex items-start gap-4">
                   <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                   <p className="text-sm md:text-base text-brand-charcoal">{item}</p>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Inline Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-20 md:mb-32">
          {STATS.map((stat, i) => (
            <motion.div key={stat.id} variants={fadeUp} custom={i + 4} className="flex flex-col border-l border-white/10 pl-6 py-2 content-center justify-center">
               <span className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}{stat.suffix}</span>
               <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Focus Areas - Grid Outline style (like Stripe) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 border-t border-white/5 pt-16 md:pt-20">
          {ABOUT_CARDS.map((card, i) => {
            const Icon = ICONS[i] || Star;
            return (
              <motion.div key={card.id} variants={fadeUp} custom={i + 6} className="group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3 tracking-tight">{card.title}</h4>
                <p className="text-sm md:text-base text-brand-charcoal leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </SectionWrapper>
  );
};
