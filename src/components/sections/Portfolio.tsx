import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Star, Code2 } from 'lucide-react';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Tag } from '../ui/Tag';
import { useGithubRepos } from '../../hooks/useGithubRepos';
import { cn } from '../../utils/cn';

export const Portfolio: React.FC = () => {
  const { repos, isLoading } = useGithubRepos();
  const [filter, setFilter] = useState('All');

  const languages = ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];
  const filteredRepos = repos.filter(r => filter === 'All' || r.language === filter);

  return (
    <SectionWrapper id="portfolio" className="bg-brand-bg py-24 md:py-32">
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-16 md:mb-20">
        <div className="max-w-2xl px-4 md:px-0">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent-blue font-black text-xs mb-4 tracking-[0.4em] uppercase"
          >
            — Open Source
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter"
          >
            Engineering <br /><span className="text-gradient">Portfolio</span>
          </motion.h2>
        </div>
        
        <div className="w-full lg:w-auto overflow-x-auto pb-4 lg:pb-0 px-4 md:px-0 scrollbar-hide">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-nowrap lg:flex-wrap gap-2 p-1.5 bg-brand-card/50 border border-white/5 rounded-2xl backdrop-blur-md min-w-max"
          >
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setFilter(lang)}
                className={cn(
                  'px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300',
                  filter === lang
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'text-brand-charcoal hover:text-white hover:bg-white/5'
                )}
              >
                {lang}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 px-4 md:px-0">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="aspect-video bg-white/5 rounded-3xl animate-pulse" />
          ))
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredRepos.map((repo) => (
              <motion.article
                layout
                key={repo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                className="group relative flex flex-col h-full bg-brand-card/40 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary/40 transition-all duration-500"
              >
                <div className="relative aspect-video overflow-hidden bg-linear-to-br from-primary/10 to-brand-bg flex items-center justify-center p-8">
                  <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="relative z-10 w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-brand-card flex items-center justify-center border border-white/10 shadow-2xl"
                  >
                    <img src="https://cdn.simpleicons.org/github/1d76ff" alt="Github" className="w-10 h-10 md:w-12 md:h-12" />
                  </motion.div>
                  <div className="absolute top-6 right-6 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-[10px] font-black text-white">{repo.stargazers_count}</span>
                  </div>
                </div>

                <div className="p-8 md:p-10 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-xl md:text-2xl font-black text-white group-hover:text-primary transition-colors tracking-tighter leading-tight mb-2">
                        {repo.name}
                      </h3>
                      <div className="flex items-center gap-2 text-primary">
                        <Code2 size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{repo.language || 'Code'}</span>
                      </div>
                    </div>
                    <a 
                      href={repo.html_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:-rotate-45 transition-all shrink-0 shadow-lg"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                  
                  <p className="text-sm text-brand-charcoal mb-8 leading-relaxed line-clamp-3">
                    {repo.description || "Experimental repository building the future of digital ecosystems. Engineered with precision and absolute focus on performance."}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {(repo.topics?.length ? repo.topics : ['Production', 'Scale', 'Innovation']).slice(0, 3).map(topic => (
                      <Tag key={topic} className="px-4 py-1.5">{topic}</Tag>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        )}
      </div>

      {!isLoading && filteredRepos.length === 0 && (
        <div className="text-center py-20">
          <p className="text-brand-charcoal text-lg">No repositories found matching this language.</p>
        </div>
      )}
    </SectionWrapper>
  );
};
