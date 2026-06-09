import React from 'react';
import { Leaf, Compass, Eye, ShieldCheck, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const HeritageProcess: React.FC = () => {
  const { language, t } = useLanguage();

  const steps = [
    {
      number: '01',
      title: t('heritage.step1.title'),
      desc: t('heritage.step1.desc'),
      icon: <Leaf className="w-5 h-5 text-leaf-green" />
    },
    {
      number: '02',
      title: t('heritage.step2.title'),
      desc: t('heritage.step2.desc'),
      icon: <Compass className="w-5 h-5 text-honey-gold" />
    },
    {
      number: '03',
      title: t('heritage.step3.title'),
      desc: t('heritage.step3.desc'),
      icon: <Eye className="w-5 h-5 text-amber-600" />
    },
    {
      number: '04',
      title: t('heritage.step4.title'),
      desc: t('heritage.step4.desc'),
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />
    },
    {
      number: '05',
      title: t('heritage.step5.title'),
      desc: t('heritage.step5.desc'),
      icon: <Zap className="w-5 h-5 text-honey-gold animate-bounce" />
    }
  ];

  return (
    <section id="heritage" className="py-16 bg-cream-light/40 relative overflow-hidden border-t border-b border-cream/30">
      
      {/* Decorative Traditional Border Accent Top & Bottom */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-honey-gold via-leaf-green to-honey-gold" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Caption */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="font-serif italic text-base font-semibold text-honey-gold block">
            {t('heritage.caption')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-earth-brown tracking-tight">
            {t('heritage.heading')}
          </h2>
          <div className="w-24 h-1 bg-honey-gold mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-earth-brown/75 leading-relaxed">
            {t('heritage.desc')}
          </p>
        </div>

        {/* Process Stepper Horizontal/Vertical layout */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative" id="process-steps-grid">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-2xl border border-cream/40 shadow-sm relative group hover:border-honey-gold hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              id={`step-${step.number}`}
            >
              {/* Stepper Linking lines on wide screens */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 right-[-15px] w-[30px] h-[2px] bg-gradient-to-r from-cream to-transparent z-10" />
              )}

              <div className="space-y-4">
                {/* Step Header info */}
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs font-black text-honey-gold/60 tracking-widest uppercase">
                    {language === 'am' ? 'ደረጃ' : 'STEP'} {step.number}
                  </span>
                  <div className="w-[34px] h-[34px] rounded-lg bg-cream-light flex items-center justify-center p-1.5 group-hover:bg-honey-gold/10 transition-colors">
                    {step.icon}
                  </div>
                </div>

                {/* Copys */}
                <div className="space-y-1.5">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-earth-brown tracking-tight leading-snug group-hover:text-honey-gold transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-earth-brown/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Small branding guarantee stamp */}
              <div className="mt-4 pt-3 border-t border-cream/30 text-[9px] uppercase tracking-wider font-extrabold text-[#6b4423]/50">
                {t('heritage.premium')}
              </div>

            </div>
          ))}
        </div>

        {/* Traditional Authenticity Statement banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-earth-brown text-cream-light grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="lg:col-span-8 space-y-2">
            <span className="text-xs uppercase tracking-widest font-black text-honey-gold">
              {language === 'am' ? 'የተረጋገጠ የተፈጥሮ ዋስትና' : 'Verified Sourcing Safeguard'}
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-bold">
              {language === 'am' ? 'በከተሞች ውስጥ ስለሚዘዋወረው የተበረዘ ማር ያሳስብዎታል?' : 'Worried about diluted honey circulating in cities?'}
            </h3>
            <p className="text-xs text-cream/80 leading-relaxed font-normal">
              {language === 'am' 
                ? 'የተበረዘ ስኳር ጤናዎን ያበላሻል። እኛ 100% ያልተበረዘ ንፁህ ማር እናረጋግጣለን። ጥርጣሬ ካለዎት ባች ቁጥሩን በመጥቀስ ሙሉ ገንዘብዎን መመለስ ይችላሉ።'
                : 'Diluted sugars degrade your health. We operate an absolute zero-dilution trace-back supply. If you suspect any synthetic thickening, contact us immediately with your batch number for full monetary reimbursement. We stand fully behind our harvest.'}
            </p>
          </div>
          <div className="lg:col-span-4 text-center lg:text-right">
            <a 
              href="tel:0913005347"
              className="inline-block px-6 py-3 bg-honey-gold hover:bg-honey-gold/80 text-earth-brown font-bold text-xs rounded-xl shadow transition-colors"
            >
              {language === 'am' ? 'የማር ሳይንስ ይረዱ' : 'Learn Pure Honey Science'}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
