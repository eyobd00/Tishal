import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Smile, ShieldCheck, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const WhatsappSupport: React.FC = () => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  // Show a gentle notification tooltip after a delay to grab user's attention
  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if user has already interacted with it
      const hasInteracted = localStorage.getItem('tishal_whatsapp_interacted');
      if (!hasInteracted) {
        setShowNotification(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = '251913005347'; // Tishal Addis Ababa customer service helpline
    const defaultText = "Hello Tishal Support! I am looking for information on your premium organic Gojjam Honey and spiced Sheno Butter.";
    const encodedText = encodeURIComponent(customMessage.trim() || defaultText);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    // Mark as interacted
    try {
      localStorage.setItem('tishal_whatsapp_interacted', 'true');
    } catch (err) {
      console.error(err);
    }
    
    setShowNotification(false);
    setIsOpen(false);
    
    toast('💬 Connecting to WhatsApp', 'Redirecting you to Tishal highland customer care representatives...', 'success');
    
    // Open in a new tab safely
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDirectClose = () => {
    setShowNotification(false);
    try {
      localStorage.setItem('tishal_whatsapp_interacted', 'true');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="whatsapp-support-node">
      
      {/* Animated Chat Window Box / Overlay Form */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 260 }}
            className="w-80 sm:w-88 bg-white rounded-3xl shadow-2xl border border-cream overflow-hidden mb-4 flex flex-col"
            id="whatsapp-chat-card"
          >
            {/* Header: WhatsApp Brand Styling */}
            <div className="bg-[#075E54] p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold font-serif shadow-xs">
                    T
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-[#075E54] rounded-full" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold leading-tight">Tishal Customer Support</h4>
                  <div className="flex items-center gap-1 text-[10px] text-white/85">
                    <Clock className="w-2.5 h-2.5 text-[#25D366]" />
                    <span>Typically replies in minutes</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
                title="Close chat card"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Middle Container: Agent Intro speech bubble */}
            <div className="bg-[#ECE5DD] p-4 flex-grow space-y-3 min-h-[140px] max-h-[220px] overflow-y-auto">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-xs text-xs text-earth-brown max-w-[85%] relative border border-black/5">
                <span className="text-[#075E54] font-bold block mb-1 text-[10px] tracking-wide uppercase">Representative</span>
                <p className="leading-relaxed">
                  አባይ ማር እና ቅቤ እንኳን ደህና መጡ! 🍯
                </p>
                <p className="leading-relaxed mt-1">
                  Welcome to Tishal Support! How can we assist you with our organic Gojjam Honey, Sheno butter, or tracking your order today?
                </p>
                <div className="flex items-center gap-1 justify-end text-[8px] text-earth-brown/40 pt-1 font-mono">
                  <ShieldCheck className="w-3 h-3 text-[#25D366]" />
                  <span>Verified Tishal Helpline</span>
                </div>
              </div>
            </div>

            {/* Footer Input Box */}
            <form onSubmit={handleStartChat} className="p-3 bg-white border-t border-cream flex gap-2 items-center">
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Type absolute query or message..."
                className="flex-1 bg-cream-light hover:border-cream/30 text-earth-brown placeholder:text-earth-brown/40 text-xs font-semibold py-2 px-3.5 rounded-xl border border-cream focus:outline-none focus:border-[#075E54]/50 focus:ring-1 focus:ring-[#075E54]/20 transition-all duration-300"
                id="whatsapp-payload-input"
              />
              <button
                type="submit"
                className="w-9 h-9 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl flex items-center justify-center transition-all shadow active:scale-90 shrink-0 cursor-pointer"
                title="Start WhatsApp Session"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Reminder Speech Teaser Bubble */}
      <AnimatePresence>
        {showNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            className="bg-white border border-cream shadow-xl rounded-2xl p-3 mb-3 max-w-[240px] text-xs text-earth-brown relative flex items-start gap-2.5 animate-bounce-subtle"
            id="whatsapp-teaser-bubble"
          >
            <div className="shrink-0 mt-0.5">
              <span className="text-sm">💬</span>
            </div>
            <div className="flex-1 space-y-0.5">
              <span className="font-bold text-[11px] text-[#075E54] block">Need assistance?</span>
              <p className="text-[10px] text-earth-brown/70 leading-normal">
                Chat directly on WhatsApp for custom gift-packs or direct highlands wholesale!
              </p>
            </div>
            <button
              onClick={handleDirectClose}
              className="p-0.5 text-earth-brown/30 hover:text-earth-brown/75 rounded hover:bg-cream-light shrink-0 transition-colors cursor-pointer"
              title="Close teaser"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-cream rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Circle Button */}
      <button
        id="floating-whatsapp-trigger-btn"
        onClick={() => {
          setIsOpen(!isOpen);
          setShowNotification(false);
        }}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-500 shadow-2xl ${
          isOpen ? 'bg-earth-brown hover:bg-honey-gold rotate-90' : 'bg-[#25D366] hover:bg-[#128C7E] hover:scale-110 active:scale-95'
        } cursor-pointer relative group`}
        title="Open WhatsApp Support Channel"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageCircle className="w-6 h-6 fill-current" />
            
            {/* Pulsing Outer Aura */}
            <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-35 group-hover:hidden" />
            
            {/* Small dynamic notification dot if teaser exists */}
            {showNotification && (
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border border-white rounded-full animate-pulse" />
            )}
          </>
        )}
      </button>

    </div>
  );
};
