import React from 'react';
import { Send, ArrowRight, ShieldCheck, Heart, Sparkles, AlertCircle, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onExploreProducts: () => void;
  onJoinTelegram: () => void;
  heroImage: string;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onJoinTelegram,
  heroImage
}) => {
  const { language, t } = useLanguage();

  return (
    <section id="hero" className="relative bg-gradient-to-b from-cream-light via-cream-light/80 to-transparent py-12 lg:py-20 overflow-hidden">
      
      {/* Absolute Decorative Blobs to give a soft modern luxury aesthetic */}
      <div className="absolute top-10 right-[-10%] w-[30rem] h-[30rem] rounded-full bg-honey-gold/5 blur-3xl -z-10" />
      <div className="absolute bottom-20 left-[-10%] w-[25rem] h-[25rem] rounded-full bg-leaf-green/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy - Taking up 7 columns on large desktop */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Tagline / Sub-badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-honey-gold/10 border border-honey-gold/20 text-earth-brown text-xs font-semibold uppercase tracking-wider animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-honey-gold animate-spin-slow" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Primary H1 Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-earth-brown tracking-tight leading-[1.1]">
              {t('hero.title1')} <br className="hidden sm:inline" />
              <span className="text-honey-gold relative inline-block">
                {t('hero.title2')}
                <svg className="absolute left-0 bottom-[-8px] w-full h-2 text-leaf-green" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,9 100,5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </span>
            </h1>

            {/* Subtitle / Paragraph describing business proposition */}
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-earth-brown/80 leading-relaxed font-normal">
              {t('hero.subtitle')}
            </p>

            {/* Hero CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-earth-brown text-cream-light font-bold text-sm tracking-wide shadow-lg hover:bg-honey-gold hover:text-earth-brown hover:shadow-xl hover:translate-y-[-1px] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-explore-cta"
              >
                <span>{t('hero.btnShop')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://t.me/+FlEMOf9tuINkNzZk"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onJoinTelegram}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border-2 border-cream text-earth-brown font-bold text-sm tracking-wide shadow-sm hover:border-honey-gold hover:bg-cream-light/30 transition-all duration-300 flex items-center justify-center gap-2"
                id="hero-telegram-cta"
                referrerPolicy="no-referrer"
              >
                <Send className="w-4 h-4 text-[#229ED9] transform rotate-45 -translate-y-0.5" />
                <span>{t('hero.btnSupport')}</span>
              </a>
            </div>

            {/* Value Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 text-left max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-cream/50 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-honey-gold/15 flex items-center justify-center text-honey-gold flex-shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-earth-brown">{t('hero.val1Title')}</span>
                  <span className="text-[10px] text-earth-brown/65">{t('hero.val1Sub')}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-cream/50 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-leaf-green/15 flex items-center justify-center text-leaf-green flex-shrink-0">
                  <Heart className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-earth-brown">{t('hero.val2Title')}</span>
                  <span className="text-[10px] text-earth-brown/65">{t('hero.val2Sub')}</span>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 p-3 rounded-xl bg-white/50 border border-cream/50 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-honey-gold/15 flex items-center justify-center text-honey-gold flex-shrink-0">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-earth-brown">{t('hero.val3Title')}</span>
                  <span className="text-[10px] text-earth-brown/65">{t('hero.val3Sub')}</span>
                </div>
              </div>
            </div>

            {/* Temporary Important Banner for Local Applet Testing */}
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-earth-brown rounded-xl text-xs flex gap-2 items-start max-w-xl mx-auto lg:mx-0">
              <AlertCircle className="w-4 h-4 text-honey-gold flex-shrink-0 mt-0.5" />
              <p className="text-left leading-normal font-normal">
                {t('hero.betaBanner')}
              </p>
            </div>

          </div>

          {/* Hero Premium Visual Showcase - 5 columns on desktop mockups */}
          <div className="lg:col-span-5 relative" id="hero-showcase-container">
            {/* Soft decorative background glow */}
            <div className="absolute inset-0 bg-radial-gradient from-honey-gold/10 to-transparent blur-2xl -z-10 rounded-full scale-110" />
            
            <div className="relative mx-auto max-w-[400px] lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.01] transition-all duration-500">
              <img
                src={heroImage}
                alt="Tishal Butter and Honey High End Culinary Products"
                className="w-full h-full object-cover aspect-[4/3] sm:aspect-square lg:aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlapping Floating Banner overlay in bottom section */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-6 text-white flex flex-col justify-end h-1/2">
                <span className="font-serif text-lg font-bold text-honey-gold">{t('hero.overlayTitle')}</span>
                <p className="text-xs text-white/80 line-clamp-2 mt-1">
                  {t('hero.overlaySub')}
                </p>
              </div>
            </div>

            {/* Tiny Floating decorative badge */}
            <div className="absolute top-[-15px] right-[-10px] sm:right-[-20px] bg-white border border-cream shadow-xl py-2 px-4 rounded-xl rotate-6 flex items-center gap-1.5 animate-bounce">
              <span className="text-lg">🇪🇹</span>
              <span className="text-[10px] font-bold tracking-wider text-[#6B4423]">{t('hero.stamp')}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
