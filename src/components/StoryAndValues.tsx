import React from 'react';
import { Leaf, Award, Shield, UserCheck, Flame, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const StoryAndValues: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: <Shield className="w-6 h-6 text-honey-gold" />,
      title: t('pillar.1.title'),
      description: t('pillar.1.desc')
    },
    {
      icon: <Award className="w-6 h-6 text-leaf-green" />,
      title: t('pillar.2.title'),
      description: t('pillar.2.desc')
    },
    {
      icon: <Flame className="w-6 h-6 text-amber-600" />,
      title: t('pillar.3.title'),
      description: t('pillar.3.desc')
    },
    {
      icon: <UserCheck className="w-6 h-6 text-honey-gold" />,
      title: t('pillar.4.title'),
      description: t('pillar.4.desc')
    },
    {
      icon: <Leaf className="w-6 h-6 text-leaf-green" />,
      title: t('pillar.5.title'),
      description: t('pillar.5.desc')
    },
    {
      icon: <Heart className="w-6 h-6 text-red-500" />,
      title: t('pillar.6.title'),
      description: t('pillar.6.desc')
    }
  ];

  return (
    <section id="why-us" className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid - Story on Left, Values on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Company Promise Paragraph Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-leaf-green">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('story.promise')}</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-earth-brown leading-tight">
              {t('story.title')}
            </h2>
            
            <p className="text-earth-brown/85 text-sm sm:text-base leading-relaxed">
              {t('story.body1')}
            </p>

            <blockquote className="p-4 border-l-4 border-honey-gold bg-cream-light/40 rounded-r-xl">
              <p className="text-sm font-serif italic font-medium text-earth-brown/90 leading-relaxed">
                "{t('story.quote')}"
              </p>
              <footer className="mt-2 text-xs font-semibold uppercase tracking-wider text-honey-gold">{t('story.quoteAuthor')}</footer>
            </blockquote>

            <div className="p-4 rounded-xl bg-leaf-green/5 border border-leaf-green/10 flex gap-3.5 items-start">
              <span className="text-2xl mt-0.5">🌱</span>
              <div>
                <h4 className="text-xs font-bold text-earth-brown">{t('story.preserveTitle')}</h4>
                <p className="text-xs text-earth-brown/70 leading-normal mt-1">
                  {t('story.preserveBody')}
                </p>
              </div>
            </div>
          </div>

          {/* Grid of 6 Values cards (7 cols) */}
          <div className="lg:col-span-7" id="values-grid-showcase">
            <h3 className="text-xs uppercase tracking-widest font-extrabold text-[#6b4423]/70 mb-6 text-center lg:text-left">
              {t('story.pillarsHeader')}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, idx) => (
                <div 
                  key={idx} 
                  className="p-5 rounded-2xl bg-cream-light/30 border border-cream/50 hover:bg-white hover:border-honey-gold/30 hover:shadow-md transition-all duration-300 flex flex-col gap-3"
                  id={`value-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    {v.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-base font-bold text-earth-brown">{v.title}</h4>
                    <p className="text-xs text-earth-brown/75 leading-relaxed">{v.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
