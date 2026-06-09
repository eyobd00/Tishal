import React, { useState } from 'react';
import { ShoppingCart, Phone, Send, Menu, X, Check, Heart, Leaf, Lock, ClipboardList, ArrowLeftRight, Sun, Moon, Globe } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenMyOrders: () => void;
  onOpenCompare: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cart,
  onOpenCart,
  activeSection,
  onNavigate,
  onOpenAdmin,
  wishlistCount,
  onOpenWishlist,
  onOpenMyOrders,
  onOpenCompare,
  isDarkMode,
  onToggleDarkMode
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { label: t('nav.products'), id: 'products' },
    { label: t('nav.whyUs'), id: 'why-us' },
    { label: t('nav.heritage'), id: 'heritage' },
    { label: t('nav.reviews'), id: 'reviews' },
    { label: t('nav.contact'), id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b shadow-sm backdrop-blur-md ${
        isDarkMode 
          ? 'bg-[#180E06]/95 border-[#3E2A1C]/50 text-[#FAF5EA]' 
          : 'bg-cream-light/95 border-cream/50 text-earth-brown'
      }`} 
      id="main-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo & Title */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo-container"
          >
            {/* Elegant Brand Icon - Honey Bee + Honeycomb inside pure SVG */}
            <div className={`relative w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 ${
              isDarkMode 
                ? 'bg-honey-gold/15 group-hover:bg-honey-gold/25' 
                : 'bg-honey-gold/10 group-hover:bg-honey-gold/20'
            }`}>
              <svg 
                viewBox="0 0 100 100" 
                className="w-10 h-10 transform group-hover:scale-105 transition-transform"
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                id="brand-logo-svg"
              >
                {/* Honeycomb Background grid */}
                <path d="M50 15 L67 25 L67 45 L50 55 L33 45 L33 25 Z" stroke="#D4A017" strokeWidth="1" fill={isDarkMode ? '#251811' : '#FAF5EA'} />
                <path d="M67 45 L84 55 L84 75 L67 85 L50 75 L50 55 Z" stroke="#D4A017" strokeWidth="1" fill={isDarkMode ? '#251811' : '#FAF5EA'} />
                <path d="M33 45 L50 55 L50 75 L33 85 L16 75 L16 55 Z" stroke="#D4A017" strokeWidth="1" />
                
                {/* Traditional Churn outline bottom */}
                <ellipse cx="50" cy="72" rx="10" ry="3" fill={isDarkMode ? '#FAF5EA' : '#6B4423'} />
                <path d="M42 72 L44 90 L56 90 L58 72 Z" fill={isDarkMode ? '#FAF5EA' : '#6B4423'} stroke={isDarkMode ? '#FAF5EA' : '#6B4423'} />

                {/* The Bee in Flight */}
                <circle cx="50" cy="38" r="6" fill={isDarkMode ? '#FAF5EA' : '#6B4423'} />
                {/* Bee body stripes */}
                <path d="M47 38 Q50 35 53 38" stroke="#D4A017" strokeWidth="2" />
                <path d="M48 41 Q50 39 52 41" stroke="#D4A017" strokeWidth="1.5" />
                {/* Bee wings */}
                <ellipse cx="42" cy="31" rx="8" ry="4" transform="rotate(-30 42 31)" fill="#BACCD9" stroke={isDarkMode ? '#FAF5EA' : '#6B4423'} fillOpacity="0.75" />
                <ellipse cx="58" cy="31" rx="8" ry="4" transform="rotate(30 58 31)" fill="#BACCD9" stroke={isDarkMode ? '#FAF5EA' : '#6B4423'} fillOpacity="0.75" />
                {/* Bee antennae */}
                <path d="M48 33 Q46 28 44 28" stroke={isDarkMode ? '#FAF5EA' : '#6B4423'} strokeWidth="1" />
                <path d="M52 33 Q54 28 56 28" stroke={isDarkMode ? '#FAF5EA' : '#6B4423'} strokeWidth="1" />
              </svg>
            </div>
            
            <div className="flex flex-col">
              <span className={`font-serif text-xl sm:text-2xl font-bold tracking-tight leading-tight transition-colors ${
                isDarkMode ? 'text-[#FAF5EA]' : 'text-earth-brown'
              }`}>
                TISHAL
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-honey-gold leading-none">
                Butter & Honey
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 hover:text-honey-gold relative py-1 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-honey-gold font-semibold' 
                    : isDarkMode 
                      ? 'text-[#FAF5EA]/85' 
                      : 'text-earth-brown/85'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-honey-gold rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Contact Fast Actions & Cart */}
          <div className="flex items-center gap-2 sm:gap-3" id="nav-actions-container">
            
            {/* Bilingual Selector Pill Toggle (Desktop) */}
            <div className={`p-0.5 sm:p-1 flex rounded-xl border ${isDarkMode ? 'bg-[#251811] border-[#3E2A1C]' : 'bg-cream border-earth-brown/10'}`} id="language-switcher-pill">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-[10px] sm:text-xs font-black tracking-wider uppercase rounded-lg transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-honey-gold text-earth-brown font-black shadow-xs'
                    : isDarkMode ? 'text-[#FAF5EA]/55 hover:text-honey-gold' : 'text-earth-brown/55 hover:text-[#6B4423]'
                }`}
                id="lang-toggle-en"
                title={t('nav.lang.en')}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('am')}
                className={`px-2 py-1 text-[10px] sm:text-xs font-black tracking-wider uppercase rounded-lg transition-all cursor-pointer ${
                  language === 'am'
                    ? 'bg-honey-gold text-earth-brown font-black shadow-xs'
                    : isDarkMode ? 'text-[#FAF5EA]/55 hover:text-honey-gold' : 'text-earth-brown/55 hover:text-[#6B4423]'
                }`}
                id="lang-toggle-am"
                title={t('nav.lang.am')}
              >
                አማርኛ
              </button>
            </div>

            {/* Hotline (Hidden/Abbreviated on mobile) */}
            <a 
              href="tel:0913005347" 
              className={`hidden lg:flex items-center gap-2 hover:text-honey-gold transition-colors text-sm font-semibold ${
                isDarkMode ? 'text-[#FAF5EA]' : 'text-earth-brown'
              }`}
              title="Call Tishal Hotline"
            >
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                isDarkMode ? 'bg-[#251811] border-[#3E2A1C]' : 'bg-cream border-earth-brown/10'
              }`}>
                <Phone className="w-4 h-4 text-honey-gold animate-pulse" />
              </div>
              <span className="font-mono text-xs text-honey-gold">0913005347</span>
            </a>

            {/* Telegram Channel Icon link */}
            <a 
              href="https://t.me/+FlEMOf9tuINkNzZk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center text-[#229ED9] transition-all duration-300 ${
                isDarkMode ? 'bg-[#229ED9]/15 border-[#229ED9]/30 hover:bg-[#229ED9]/25' : 'bg-[#229ED9]/10 border-[#229ED9]/20 hover:bg-[#229ED9]/20'
              }`}
              title="Join Tishal on Telegram"
              referrerPolicy="no-referrer"
            >
              <Send className="w-4 h-4 transform rotate-45 -translate-y-0.5" />
            </a>

            {/* Admin Portal Toggle Lock */}
            <button
              onClick={onOpenAdmin}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#3E2A1C] border-[#3E2A1C] text-[#FAF5EA] hover:text-honey-gold' 
                  : 'bg-cream hover:bg-[#D4A017]/10 border-cream/80 text-[#6B4423] hover:text-[#D4A017]'
              }`}
              title={t('nav.adminPortal')}
            >
              <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* My Orders Tracking Button */}
            <button
              id="navbar-my-orders-btn"
              onClick={onOpenMyOrders}
              className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#3E2A1C] border-[#3E2A1C] text-[#FAF5EA] hover:text-honey-gold' 
                  : 'bg-cream text-earth-brown hover:bg-honey-gold/15 hover:text-honey-gold border-cream/80'
              }`}
              title={t('nav.trackOrders')}
            >
              <ClipboardList className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform ${isDarkMode ? 'text-[#FAF5EA]/85' : 'text-[#6B4423]/75'}`} />
            </button>

            {/* Product specs comparator modal button */}
            <button
              id="navbar-compare-btn"
              onClick={onOpenCompare}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#3E2A1C] border-[#3E2A1C] text-[#FAF5EA] hover:text-honey-gold' 
                  : 'bg-cream text-earth-brown hover:bg-honey-gold/15 hover:text-honey-gold border-cream/80'
              }`}
              title={t('nav.compare')}
            >
              <ArrowLeftRight className="w-4 h-4 text-honey-gold hover:scale-110 transition-transform" />
            </button>

            {/* Global Dark Mode Toggle Button */}
            <button
              id="navbar-darkmode-toggle"
              onClick={onToggleDarkMode}
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#3E2A1C] border-[#3E2A1C] text-honey-gold' 
                  : 'bg-cream text-earth-brown hover:bg-honey-gold/15 hover:text-honey-gold border-cream/80'
              }`}
              title={isDarkMode ? 'Switch to Day-Browsing' : 'Switch to Evening-Browsing'}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-honey-gold animate-pulse" />
              ) : (
                <Moon className="w-4 h-4 text-earth-brown/80" />
              )}
            </button>

            {/* Bilingual Language Switcher Button */}
            <button
              id="navbar-language-toggle"
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className={`px-3 py-1.5 rounded-xl border flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs tracking-wider transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#3E2A1C] border-[#3E2A1C] text-[#FAF5EA] hover:text-honey-gold' 
                  : 'bg-cream text-earth-brown hover:bg-honey-gold/15 hover:text-honey-gold border-cream/80'
              }`}
              title={language === 'en' ? 'አማርኛ (Switch to Amharic)' : 'English (Switch to English)'}
            >
              <Globe className="w-3.5 h-3.5 text-honey-gold animate-spin-slow" />
              <span className="font-mono text-[9px] uppercase tracking-wider">{language === 'en' ? 'አማ' : 'EN'}</span>
            </button>

            {/* Wishlist Favorites Button */}
            <button
              id="navbar-wishlist-btn"
              onClick={onOpenWishlist}
              className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#251811] hover:bg-[#E33E33]/15 border-[#3E2A1C] text-[#FAF5EA]' 
                  : 'bg-cream text-earth-brown hover:bg-[#E33E33]/10 hover:text-[#E33E33] border-cream/80'
              }`}
              title={t('nav.wishlist')}
            >
              <Heart 
                className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-transform duration-300 ${
                  wishlistCount > 0 ? 'text-[#E33E33] fill-[#E33E33] scale-105' : isDarkMode ? 'text-[#FAF5EA]/70 hover:scale-110' : 'text-[#6B4423]/70 hover:scale-110'
                }`} 
              />
              {wishlistCount > 0 && (
                <span className={`absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#E33E33] text-[9px] font-bold text-white ring-2 ${isDarkMode ? 'ring-[#180E06]' : 'ring-cream-light'}`}>
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              id="navbar-cart-btn"
              onClick={onOpenCart}
              className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-honey-gold text-earth-brown hover:bg-[#FAF5EA] hover:text-earth-brown' 
                  : 'bg-earth-brown text-cream-light hover:bg-honey-gold hover:text-earth-brown'
              }`}
              title={t('nav.cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-leaf-green text-[10px] font-bold text-white ring-2 ${isDarkMode ? 'ring-[#180E06]' : 'ring-cream-light'} animate-bounce`}>
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${
                isDarkMode ? 'bg-[#251811] text-[#FAF5EA] hover:bg-[#3E2A1C]' : 'bg-cream text-earth-brown hover:bg-cream/80'
              }`}
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isOpen && (
        <div 
          className={`md:hidden border-b py-4 px-4 sm:px-6 absolute top-20 left-0 w-full shadow-lg z-30 transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#180E06]/98 border-[#3E2A1C]/60' 
              : 'bg-cream-light/98 border-cream'
          }`}
          id="mobile-nav-panel"
        >
          <nav className="flex flex-col gap-3">
            
            {/* Mobile Language Selector Row */}
            <div className={`p-1 flex rounded-xl border ${isDarkMode ? 'bg-[#251811] border-[#3E2A1C]/50' : 'bg-white border-cream/80'}`} id="mobile-lang-switcher">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`w-1/2 py-2 text-xs font-black text-center uppercase rounded-lg transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-honey-gold text-earth-brown shadow-xs'
                    : isDarkMode ? 'text-[#FAF5EA]/55 hover:text-honey-gold' : 'text-earth-brown/55 hover:text-[#6B4423]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('am')}
                className={`w-1/2 py-2 text-xs font-black text-center uppercase rounded-lg transition-all cursor-pointer ${
                  language === 'am'
                    ? 'bg-honey-gold text-earth-brown shadow-xs'
                    : isDarkMode ? 'text-[#FAF5EA]/55 hover:text-honey-gold' : 'text-earth-brown/55 hover:text-[#6B4423]'
                }`}
              >
                አማርኛ
              </button>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-all cursor-pointer ${
                  activeSection === item.id 
                    ? 'bg-honey-gold/15 text-honey-gold font-semibold' 
                    : isDarkMode 
                      ? 'text-[#FAF5EA] hover:bg-[#251811]' 
                      : 'text-earth-brown hover:bg-cream/40'
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => {
                onOpenMyOrders();
                setIsOpen(false);
              }}
              className={`text-left px-4 py-3 rounded-lg text-base font-bold flex items-center gap-2 cursor-pointer border transition-all ${
                isDarkMode 
                  ? 'bg-[#251811] text-[#FAF5EA] border-[#3E2A1C]/50 hover:bg-[#3E2A1C]' 
                  : 'bg-white text-earth-brown border-cream/80 hover:bg-cream/40'
              }`}
            >
              <ClipboardList className="w-4 h-4 text-honey-gold" />
              <span>{t('nav.trackOrders')}</span>
            </button>

            <button
              onClick={() => {
                onOpenCompare();
                setIsOpen(false);
              }}
              className={`text-left px-4 py-3 rounded-lg text-base font-bold flex items-center gap-2 cursor-pointer border transition-all ${
                isDarkMode 
                  ? 'bg-[#251811] text-[#FAF5EA] border-[#3E2A1C]/50 hover:bg-[#3E2A1C]' 
                  : 'bg-white text-earth-brown border-cream/80 hover:bg-cream/40'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4 text-honey-gold" />
              <span>{t('nav.compare')}</span>
            </button>

            {/* Mobile Mode Changer Button */}
            <button
              onClick={() => {
                onToggleDarkMode();
                setIsOpen(false);
              }}
              className={`text-left px-4 py-3 rounded-lg text-base font-bold flex items-center gap-2 cursor-pointer border transition-all ${
                isDarkMode 
                  ? 'bg-[#251811] text-honey-gold border-[#3E2A1C]/50 hover:bg-[#3E2A1C]' 
                  : 'bg-white text-earth-brown border-cream/80 hover:bg-cream/40'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-honey-gold" /> : <Moon className="w-4 h-4 text-honey-gold" />}
              <span>{isDarkMode ? t('nav.theme.day') : t('nav.theme.evening')}</span>
            </button>

            <button
              onClick={() => {
                window.location.hash = '#track-order';
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-lg text-base font-bold text-cream-light bg-[#6B4423] hover:bg-honey-gold hover:text-earth-brown transition-colors flex items-center gap-2 cursor-pointer border border-cream/50"
            >
              <ClipboardList className="w-4 h-4 text-honey-gold" />
              <span>{t('nav.trackOrders')} (Page)</span>
            </button>

            <button
              onClick={() => {
                onOpenAdmin();
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-lg text-base font-bold text-honey-gold hover:bg-cream/10 flex items-center gap-2 cursor-pointer border border-honey-gold/25"
            >
              <Lock className="w-4 h-4" />
              <span>{t('nav.adminPortal')}</span>
            </button>
            
            <div className="h-px bg-cream/30 my-2" />
            
            {/* Mobile support links */}
            <div className="grid grid-cols-2 gap-2 p-2">
              <a 
                href="tel:0913005347" 
                className={`flex items-center justify-center gap-2 px-3 py-3 rounded-lg text-xs font-semibold font-mono ${
                  isDarkMode ? 'bg-[#251811] text-[#FAF5EA]' : 'bg-cream/70 hover:bg-cream text-earth-brown'
                }`}
              >
                <Phone className="w-4 h-4 text-honey-gold" />
                0913005347
              </a>
              <a 
                href="https://t.me/+FlEMOf9tuINkNzZk" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-lg bg-[#229ED9]/10 hover:bg-[#229ED9]/25 text-[#229ED9] text-xs font-semibold"
                referrerPolicy="no-referrer"
              >
                <Send className="w-3.5 h-3.5 transform rotate-45" />
                Telegram
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
