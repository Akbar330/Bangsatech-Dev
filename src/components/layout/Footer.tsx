import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SERVICES } from '../../constants/data';

export const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-bg relative pt-20 md:pt-32 pb-12 md:pb-16 overflow-hidden border-t border-white/5 px-4 md:px-0">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] md:[80%] h-40 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Large Brand CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 md:mb-32 group cursor-default text-center md:text-left">
           <h2 className="text-5xl md:text-[120px] font-black text-white group-hover:text-gradient transition-all duration-700 leading-none tracking-tighter mb-10 md:mb-0">
             BANGSA TECH.
           </h2>
           <div className="flex flex-col items-center md:items-end">
              <p className="text-brand-charcoal text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] mb-4 md:mb-6">Build the Future</p>
              <button 
                onClick={() => scrollTo('#contact')}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all duration-300"
              >
                <ArrowUpRight size={28} className="md:size-9" />
              </button>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24 text-center sm:text-left">

          {/* About Column */}
          <div className="space-y-6 md:space-y-8 flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-primary to-accent-blue rounded-xl flex items-center justify-center shadow-lg">
                 <div className="w-5 h-5 rounded-full bg-white/30 animate-pulse" />
              </div>
              <span className="font-black text-2xl text-white tracking-tighter">Bangsa Tech</span>
            </div>
            <p className="text-brand-charcoal text-sm md:text-base leading-relaxed max-w-xs">
              Architecting transformative digital ecosystems with precision engineering and boundary-pushing design.
            </p>
          </div>

          {/* Quick Links */}
          <div className="hidden sm:block">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-8 md:mb-10">Navigation</h4>
            <ul className="space-y-3 md:space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-brand-charcoal text-sm font-bold hover:text-white transition-colors flex items-center gap-2 group mx-auto sm:mx-0"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="hidden lg:block">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-10">Expertise</h4>
            <ul className="space-y-4">
              {SERVICES.slice(0, 4).map(s => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-brand-charcoal text-sm font-bold hover:text-white transition-colors text-left flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Presence */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.3em] mb-8 md:mb-10">Social Lab</h4>
            <div className="flex gap-4 mb-6 md:mb-8">
               {[
                 { src: 'https://cdn.simpleicons.org/github/ffffff', label: 'Github' },
                 { src: 'https://cdn.simpleicons.org/linkedin/ffffff', label: 'LinkedIn' },
                 { src: 'https://cdn.simpleicons.org/twitter/ffffff', label: 'Twitter' },
               ].map((item, i) => (
                 <a key={i} href="#" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white hover:border-primary hover:text-primary hover:bg-primary/10 transition-all duration-300">
                    <img src={item.src} alt={item.label} className="w-5 h-5 md:w-6 md:h-6" />
                 </a>
               ))}
            </div>
            <p className="text-brand-charcoal text-[10px] md:text-[11px] leading-relaxed font-medium max-w-[200px]">
              Connecting visionaries to world-class engineering teams. Jakarta, Indonesia.
            </p>
          </div>
        </div>

        {/* Legal & Version */}
        <div className="pt-10 md:pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-8 text-center sm:text-left">
          <p className="text-brand-charcoal text-[9px] md:text-[11px] font-bold uppercase tracking-[0.25em]">
            © {new Date().getFullYear()} Bangsa Tech — All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 md:gap-6">
             <span className="text-[9px] md:text-[11px] font-black text-accent-blue uppercase tracking-widest">v1.5.0 Production Stable</span>
             <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-accent-blue animate-pulse shadow-[0_0_15px_#00c2ff]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
