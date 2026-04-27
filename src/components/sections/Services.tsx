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
  hidden:  { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 }
  }),
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const Icon = ICONS[service.iconName] ?? Code;
  return (
    <motion.div variants={fadeUp} custom={index}>
      <Card hoverLift className="p-8 md:p-10 h-full flex flex-col group !border-white/5 !bg-white/[0.02]">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-colors group-hover:bg-primary group-hover:border-primary">
            <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors leading-tight">{service.title}</h3>
        </div>
        <p className="text-brand-charcoal text-sm md:text-base leading-relaxed flex-grow">{service.description}</p>
        
        <div className="mt-8 flex items-center text-[10px] font-bold text-brand-charcoal group-hover:text-primary gap-2 transition-colors uppercase tracking-widest">
          Explore Architecture
          <Brackets className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
        </div>
      </Card>
    </motion.div>
  );
};

export const Services: React.FC = () => (
  <SectionWrapper id="services" className="bg-brand-bg relative py-20 md:py-32 px-4 md:px-0">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl mb-16 md:mb-20">
        <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 text-accent-blue text-[10px] font-bold uppercase tracking-widest mb-6">
          Technology Partners
        </motion.div>
        <motion.h2 variants={fadeUp} custom={1} className="text-4xl md:text-6xl font-black text-white mb-6 md:mb-8 leading-tight tracking-tighter">
          Our Areas of <br className="hidden md:block"/> <span className="text-gradient">Expertise.</span>
        </motion.h2>
        <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-brand-charcoal leading-relaxed">
          Providing specialized engineering services for startups and enterprises. We deliver production-ready software solutions built on absolute technical rigor.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i + 3} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);
