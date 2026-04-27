import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Button } from '../ui/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import type { ContactFormData } from '../../types';

const fadeUp: any = {
  hidden:  { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: i * 0.1 }
  }),
};

const inputClass =
  'w-full px-5 py-4 rounded-xl border border-white/10 bg-white/[0.02] text-white text-sm ' +
  'focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary focus:bg-white/[0.05] transition-all placeholder-white/20';

export const Contact: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>();

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    await new Promise<void>(res => setTimeout(res, 1500));
    console.log('Form data:', data);
    reset();
    alert('Pesan terkirim! Tim kami akan segera menghubungi Anda.');
  };

  return (
    <SectionWrapper id="contact" className="bg-brand-bg relative pb-24 md:pb-32 px-4 md:px-0 border-t border-white/5">
      <div className="max-w-7xl mx-auto pt-24 md:pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* ── Left Column: Clean Typography ── */}
          <div className="lg:pr-10">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-primary/20 bg-primary/5 text-accent-blue text-[10px] font-bold uppercase tracking-widest mb-6">
              Connect
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tighter">
              Let's Work <br /> Together.
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-base md:text-lg text-brand-charcoal mb-12">
              Ready to start your next project? Reach out to our specialized engineering team today. We build digital ecosystems tailored for scaling businesses.
            </motion.p>

            <div className="flex flex-col gap-6">
              {[
                { icon: Mail, label: 'Email', val: 'hello@bangsatech.dev' },
                { icon: Phone, label: 'Phone', val: '+62 821 1234 5678' },
                { icon: MapPin, label: 'Location', val: 'Jakarta, Indonesia' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.label} variants={fadeUp} custom={i + 3}
                    className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors border border-white/10 shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-brand-charcoal tracking-widest mb-1">{item.label}</p>
                      <p className="text-white font-medium text-sm md:text-base">{item.val}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ── Right Column: Flat Professional Form ── */}
          <motion.div variants={fadeUp} custom={6}
            className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-10 lg:p-12">
            <h3 className="text-xl font-bold text-white mb-8">Send us a message</h3>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs font-bold text-white/50">
                      Full Name
                    </label>
                    <input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      className={inputClass}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-1 text-[10px] text-red-500">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold text-white/50">
                      Work Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
                      })}
                      className={inputClass}
                      placeholder="john@company.com"
                    />
                    {errors.email && <p className="mt-1 text-[10px] text-red-500">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="block text-xs font-bold text-white/50">
                    Company (Optional)
                  </label>
                  <input
                    id="company"
                    {...register('company')}
                    className={inputClass}
                    placeholder="Acme Corp"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-bold text-white/50">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Minimum 10 characters' }
                    })}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell us about your project goals and timeframe..."
                  />
                  {errors.message && <p className="mt-1 text-[10px] text-red-500">{errors.message.message}</p>}
                </div>

                <Button type="submit" className="w-full h-14 mt-4 bg-white text-black hover:bg-white/90 rounded-xl font-bold" variant="outline" disabled={isSubmitting}>
                  <span className="flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Request
                        <Send size={16} />
                      </>
                    )}
                  </span>
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};
