import React, { useState } from 'react';
import { Star, MessageSquareCode, Award, User, PenTool, Check } from 'lucide-react';
import { Testimonial } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CustomerReviewsProps {
  testimonials: Testimonial[];
  onAddTestimonial: (t: Testimonial) => void;
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({
  testimonials,
  onAddTestimonial
}) => {
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('Home Cook');
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState('');
  const { language, t, translateTestimonial } = useLanguage();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const newTestimonial: Testimonial = {
      id: 'test-new-' + Date.now(),
      author,
      role,
      rating,
      content,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    onAddTestimonial(newTestimonial);
    // Reset
    setAuthor('');
    setRole(language === 'am' ? 'የቤት እመቤት' : 'Home Cook');
    setRating(5);
    setContent('');
    setShowForm(false);
  };

  return (
    <section id="reviews" className="py-16 bg-white overflow-hidden border-b border-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Caption Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl text-left">
            <span className="font-serif italic text-sm font-semibold text-honey-gold">
              {language === 'am' ? 'የተረጋገጡ የቤት እመቤቶች ምስክርነት' : 'Verified Kitchen Testimonials'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-earth-brown">
              {language === 'am' ? 'ቤተሰቦች ስለ ቲሻል ምን ይላሉ?' : 'What Families Say About Tishal'}
            </h2>
            <p className="text-xs sm:text-sm text-earth-brown/70 leading-relaxed font-normal">
              {language === 'am'
                ? 'ንፁህ ማርና ቅቤ የኢትዮጵያውያን የባህል መሠረቶች ናቸው። ወርሃዊ አቅርቦታችንን የሚጠቀሙ ቤተሰቦችን ምስክርነት እዚህ ያንብቡ።'
                : 'Premium honey & butter are staples of Ethiopian family traditions. Read certified reports from real households enjoying our monthly supplies.'}
            </p>
          </div>
          
          <div>
            <button
              id="write-review-toggle-btn"
              onClick={() => setShowForm(!showForm)}
              className="px-5 py-3 rounded-xl border border-cream hover:border-honey-gold text-earth-brown text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm ml-auto bg-cream-light/35"
            >
              <PenTool className="w-4 h-4 text-honey-gold" />
              <span>
                {showForm 
                  ? (language === 'am' ? 'ይቅር' : 'Cancel Review') 
                  : (language === 'am' ? 'አስተያየት ይጻፉ' : 'Write a Review')}
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Add Review Form Panel */}
        {showForm && (
          <div className="mb-12 p-6 rounded-2xl bg-[#FAF5EA] border border-cream max-w-xl mx-auto shadow-md animate-fade-in" id="add-review-form-panel">
            <h3 className="font-serif text-sm font-black text-[#6b4423] pb-2 border-b border-cream/50 mb-4">
              {language === 'am' ? 'የኩሽና ተሞክሮዎን ያጋሩ' : 'Share Your Kitchen Experience'}
            </h3>
            
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-earth-brown uppercase">
                    {language === 'am' ? 'ስምዎ' : 'Your Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={language === 'am' ? 'ወይዘሮ አልማዝ፣ አቶ ሰለሞን...' : 'Wzo. Almaz, Ato Solomon...'}
                    className="px-3.5 py-2 rounded-xl border border-cream bg-white text-xs focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-earth-brown uppercase">
                    {language === 'am' ? 'የአገልግሎት ዘርፍዎ' : 'Your Profile/Role'}
                  </label>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder={language === 'am' ? 'ምሳሌ፡ የቤት እመቤት፣ ወላጅ፣ ሼፍ' : 'e.g. Traditional cook, Mother, Chef'}
                    className="px-3.5 py-2 rounded-xl border border-cream bg-white text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Stars selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-earth-brown uppercase">
                  {language === 'am' ? 'የኮከብ ደረጃ' : 'Quality Star Rating'}
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star 
                        className={`w-6 h-6 ${
                          star <= rating 
                            ? 'fill-honey-gold stroke-none text-honey-gold' 
                            : 'text-earth-brown/15 hover:text-honey-gold/60'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-earth-brown uppercase">
                  {language === 'am' ? 'የአስተያየቱ መግለጫ' : 'Review Text Description'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={language === 'am' ? 'ማራችንን ወይም ቅቤአችንን እንዴት ወደዱት?' : 'How did you enjoy our honey taste or butter clarity?'}
                  className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-xs focus:outline-none focus:border-honey-gold font-sans resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown font-bold text-xs rounded-xl tracking-wide transition-colors cursor-pointer"
              >
                {language === 'am' ? 'አስተያየቱን ያውጡ' : 'Publish Feedback Feed'}
              </button>
            </form>
          </div>
        )}

        {/* Testimonials Static Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-cards-grid">
          {testimonials.map((test) => {
            const lt = translateTestimonial(test);
            return (
              <div 
                key={test.id}
                className="bg-[#FAF5EA]/30 border border-cream/50 p-6 rounded-2xl relative shadow-xs flex flex-col justify-between"
                id={`test-card-${test.id}`}
              >
                {/* Stars display */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${
                            i < test.rating 
                              ? 'fill-honey-gold stroke-none text-honey-gold' 
                              : 'text-earth-brown/10'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-semibold text-earth-brown/40 font-mono italic">
                      {test.date}
                    </span>
                  </div>

                  {/* Review Text block */}
                  <p className="text-[11px] sm:text-xs text-earth-brown/85 font-normal italic leading-relaxed">
                    "{lt.content}"
                  </p>
                </div>

                {/* Review Author detail footer */}
                <div className="flex gap-3 items-center pt-5 border-t border-cream/20 mt-4">
                  <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-earth-brown/70 text-xs font-bold">
                    {test.author.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-earth-brown">{test.author}</span>
                    <span className="text-[9px] text-[#6E8B3D] font-bold tracking-wide uppercase">
                      {language === 'am' ? 'የተረጋገጠ ' : 'Verified '} {lt.role}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
