import React from 'react';
import { motion } from 'framer-motion';
import {
  Layout, Smartphone, Server, Layers, Cloud, Code, Brackets, Database
} from 'lucide-react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Card } from '../ui/Card';
import { SERVICES } from '../../constants/data';
import type { Service } from '../../types';

const ICONS: Record<string, React.ElementType> = {
  Layout, Smartphone, Server, Layers, Cloud, Code, Brackets, Database
};

const fadeUp: any = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.08 }
  }),
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const Icon = ICONS[service.iconName] ?? Code;
  return (
    <motion.div variants={fadeUp} custom={index}>
      <Card hoverLift className="p-8 md:p-10 h-full flex flex-col group border-white/5">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-linear-to-br from-primary/20 to-accent-blue/20 border border-white/10 flex items-center justify-center mb-6 md:mb-8
                        group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-primary/30">
          <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-xl md:text-2xl font-black text-white mb-3 md:mb-4 group-hover:text-accent-blue transition-colors leading-tight">{service.title}</h3>
        <p className="text-brand-charcoal text-sm md:text-base leading-relaxed flex-grow">{service.description}</p>
        
        <div className="mt-8 md:mt-10 flex items-center text-[9px] md:text-[10px] font-black text-primary group-hover:text-accent-blue gap-2 transition-all md:opacity-0 md:group-hover:opacity-100 uppercase tracking-widest">
          Build Your Solution
          <Brackets className="w-4 h-4" />
        </div>
      </Card>
    </motion.div>
  );
};

export const Services: React.FC = () => (
  <SectionWrapper id="services" className="bg-brand-bg relative py-20 md:py-32 px-4 md:px-0">
    <div className="max-w-4xl mx-auto text-center mb-16 md:mb-24">
      <motion.p variants={fadeUp} custom={0} className="text-accent-blue font-black text-xs mb-4 tracking-[0.4em] uppercase">
        — Technology Experts
      </motion.p>
      <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-6xl font-black text-white mb-6 md:mb-8 leading-tight">
        Layanan <span className="text-gradient">Terbaik</span> Untuk Bisnis Anda
      </motion.h2>
      <motion.p variants={fadeUp} custom={2} className="text-base md:text-xl text-brand-charcoal leading-relaxed max-w-2xl mx-auto">
        Menghadirkan arsitektur digital yang andal dan antarmuka yang memukau untuk masa depan bisnis Anda.
      </motion.p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {SERVICES.map((service, i) => (
        <ServiceCard key={service.id} service={service} index={i + 3} />
      ))}
    </div>
  </SectionWrapper>
);
