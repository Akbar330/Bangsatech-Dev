import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Card } from '../ui/Card';
import { ABOUT_CARDS, COMPANY_STORY, STATS } from '../../constants/data';
import { ShieldCheck, Clock, Award, Star } from 'lucide-react';

const fadeUp: any = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 }
  }),
};

const ICONS = [ShieldCheck, Clock, Award, Star];

export const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-brand-bg relative pb-24 md:pb-40 px-4 md:px-0">
      {/* Floating blob */}
      <div className="glow-blob w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-primary-dark top-1/2 left-0 opacity-[0.05]" />

      <div className="relative z-10">
        
        {/* Intro Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 mb-16 md:mb-20 border-b border-white/5 pb-12 text-center md:text-left">
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 text-accent-blue text-[10px] font-bold uppercase tracking-widest mb-6">
              <Star size={10} fill="currentColor" />
              Keunggulan Kami
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-black text-white leading-tight">
              Mengapa Harus <span className="text-primary">Bangsa?</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} custom={2} className="max-w-md text-brand-charcoal md:text-right text-sm">
            <p className="mb-2 font-bold text-white text-lg tracking-tight">Pencapaian Kami</p>
            <p>Berkomitmen untuk menghadirkan kualitas terbaik dalam setiap ekosistem teknologi yang kami bangun.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          
          {/* Left - Core Description & Story */}
          <motion.div variants={fadeUp} custom={3} className="space-y-8">
            <p className="text-lg md:text-xl text-white font-medium leading-relaxed">
              {COMPANY_STORY}
            </p>
            <div className="space-y-6">
              {ABOUT_CARDS.map((card, i) => {
                const Icon = ICONS[i] || Star;
                return (
                  <div key={card.id} className="flex flex-col sm:flex-row gap-6 group text-center sm:text-left items-center sm:items-start">
                    <div className="shrink-0 w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all shadow-lg group-hover:shadow-primary/30">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2">{card.title}</h4>
                      <p className="text-sm text-brand-charcoal leading-relaxed">{card.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6">
            {STATS.map((stat, i) => (
              <motion.div key={stat.id} variants={fadeUp} custom={i + 4}>
                <Card className="p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 md:gap-8 group">
                  <div className="w-16 h-16 rounded-2xl bg-glow-blue flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                    <Award size={32} />
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-3xl md:text-4xl font-black text-white mb-1">
                      {stat.value}{stat.suffix}
                    </div>
                    <p className="text-[10px] font-black text-accent-blue uppercase tracking-[0.25em]">{stat.label}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
};
