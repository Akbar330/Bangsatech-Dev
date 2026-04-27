import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Button } from '../ui/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import type { ContactFormData } from '../../types';

const fadeUp: any = {
  hidden:  { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.1 }
  }),
};

const inputClass =
  'w-full px-5 md:px-6 py-3.5 md:py-4 rounded-xl border border-white/5 bg-white/5 text-white text-sm ' +
  'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder-white/10';

export const Contact: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>();

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    await new Promise<void>(res => setTimeout(res, 1500));
    console.log('Form data:', data);
    reset();
    alert('Pesan terkirim! Tim kami akan segera menghubungi Anda.');
  };

  return (
    <SectionWrapper id="contact" className="bg-brand-bg relative pb-24 md:pb-40 px-4 md:px-0">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl aspect-video bg-primary/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">

        {/* ── Left Column ── */}
        <div className="text-center lg:text-left">
          <motion.p variants={fadeUp} custom={0} className="text-accent-blue font-black text-xs mb-4 tracking-[0.4em] uppercase">
            — Connect with Us
          </motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-4xl md:text-7xl font-black text-white leading-tight mb-8 tracking-tighter">
            Let's Build Our <br /><span className="text-gradient">Next Product.</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-brand-charcoal mb-10 md:mb-12 max-w-md mx-auto lg:mx-0">
            Siap untuk memulai transformasi digital Anda bersama Bangsa Tech Dev? Hubungi tim ahli kami sekarang.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {[
              { icon: Mail, label: 'Email', val: 'hello@bangsatech.dev' },
              { icon: Phone, label: 'Telepon', val: '+62 821 1234 5678' },
              { icon: MapPin, label: 'Lokasi', val: 'Jakarta, Indonesia' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.label} variants={fadeUp} custom={i + 3}
                  className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-sm group hover:border-primary/40 transition-all text-left">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 md:mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon size={20} className="md:size-6" />
                  </div>
                  <p className="text-[8px] md:text-[10px] font-black uppercase text-accent-blue tracking-[0.2em] mb-1 md:mb-2">{item.label}</p>
                  <p className="text-white font-bold text-xs md:text-sm truncate">{item.val}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Right Column — Premium Form ── */}
        <motion.div variants={fadeUp} custom={6}
          className="bg-brand-card/30 border border-white/5 rounded-[2.5rem] md:rounded-[40px] backdrop-blur-3xl p-8 md:p-16 shadow-2xl relative group overflow-hidden">
          
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative z-10">
            <div className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2 md:space-y-3">
                  <label htmlFor="name" className="block text-[8px] md:text-[10px] font-black uppercase text-white/50 tracking-[0.3em] ml-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    {...register('name', { required: 'Nama wajib diisi' })}
                    className={inputClass}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="mt-1 text-[9px] font-bold text-red-500 uppercase tracking-widest">{errors.name.message}</p>}
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label htmlFor="email" className="block text-[8px] md:text-[10px] font-black uppercase text-white/50 tracking-[0.3em] ml-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email wajib diisi',
                      pattern: { value: /\S+@\S+\.\S+/, message: 'Format email salah' }
                    })}
                    className={inputClass}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="mt-1 text-[9px] font-bold text-red-500 uppercase tracking-widest">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <label htmlFor="company" className="block text-[8px] md:text-[10px] font-black uppercase text-white/50 tracking-[0.3em] ml-1">
                  Company Name
                </label>
                <input
                  id="company"
                  {...register('company')}
                  className={inputClass}
                  placeholder="Optional"
                />
              </div>

              <div className="space-y-2 md:space-y-3">
                <label htmlFor="message" className="block text-[8px] md:text-[10px] font-black uppercase text-white/50 tracking-[0.3em] ml-1">
                  How can we help?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register('message', {
                    required: 'Pesan wajib diisi',
                    minLength: { value: 10, message: 'Minimal 10 karakter' }
                  })}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your project vision..."
                />
                {errors.message && <p className="mt-1 text-[9px] font-bold text-red-500 uppercase tracking-widest">{errors.message.message}</p>}
              </div>

              <Button type="submit" className="w-full h-14 md:h-16 group" variant="glow" disabled={isSubmitting}>
                <span className="flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </span>
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
