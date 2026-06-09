import React, { useState } from 'react';
import { Send, Phone, Clock, MapPin, Mail, Award, CheckCircle, Search, Loader2, Package, Truck, CheckCircle2, X, Receipt } from 'lucide-react';
import { TibebPattern } from './TibebPattern';
import { Order } from '../types';
import { PRODUCTS } from '../data/products';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  orders?: Order[];
  onOpenAdminSecret?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, orders = [], onOpenAdminSecret }) => {
  const { toast } = useToast();
  const { language, t } = useLanguage();
  const [lookupQuery, setLookupQuery] = useState('');
  const [checkedOrder, setCheckedOrder] = useState<Order | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Newsletter State & localStorage persistence backup
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribers, setSubscribers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_subscribers');
      return saved ? JSON.parse(saved) : ['eyobdaniel1@gmail.com', 'admin@tishal.et'];
    } catch {
      return ['eyobdaniel1@gmail.com', 'admin@tishal.et'];
    }
  });
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [showSubscribers, setShowSubscribers] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailStr = newsletterEmail.trim().toLowerCase();
    
    if (!emailStr) {
      toast(
        language === 'am' ? '⚠️ ኢሜይል ያስፈልጋል' : '⚠️ Email Required',
        language === 'am' ? 'ለዜና መፅሔት ዘመቻው ትክክለኛ የኢሜይል አድራሻ እባክዎ ያስገቡ።' : 'Please input a valid email address to join the newsletter campaign.',
        'warning'
      );
      return;
    }

    // Standard RFC 5322 Email regex validator
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailStr)) {
      toast(
        language === 'am' ? '❌ የተሳሳተ የኢሜይል ቅርጸት' : '❌ Invalid Email Format',
        language === 'am' ? 'የገቡት የኢሜይል ቅርጸት የተሳሳተ ነው። እባክዎን ስህተቶችን በድጋሚ ያረጋግጡ።' : 'The provided email is in an invalid format. Please double-check for spelling mistakes.',
        'error'
      );
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real database subscription request latency (800ms)
    setTimeout(() => {
      setIsSubmitting(false);

      // Check if already subscribed
      if (subscribers.includes(emailStr)) {
        toast(
          language === 'am' ? '🔔 አስቀድሞ የተመዘገበ' : '🔔 Already Registered',
          language === 'am' ? `"${emailStr}" አስቀድሞ በቲሻል የዜና መፅሔት የመረጃ ቋት ውስጥ ተመዝግቧል።` : `The address "${emailStr}" is already enrolled in the Tishal newsletter database.`,
          'info'
        );
        setNewsletterEmail('');
        setNewsletterSuccess(true);
        setTimeout(() => setNewsletterSuccess(false), 4500);
        return;
      }
      
      const updatedSubscribers = [...subscribers, emailStr];
      setSubscribers(updatedSubscribers);
      
      try {
        localStorage.setItem('tishal_subscribers', JSON.stringify(updatedSubscribers));
      } catch (err) {
        console.error('Failed to update newsletter campaign storage', err);
      }
      
      toast(
        language === 'am' ? '🎉 የዜና መፅሄት ምዝገባ' : '🎉 Newsletter Subscribed',
        language === 'am' ? `ይመዝገቡ በደስታ! "${emailStr}" አዲስ ምርቶችን እና ቅናሾችን ለመከታተል በተሳካ ሁኔታ ተመዝግቧል!` : `Successfully registered "${emailStr}" for Tishal crop updates & exclusive deals!`,
        'success'
      );
      setNewsletterEmail('');
      setNewsletterSuccess(true);
      setTimeout(() => setNewsletterSuccess(false), 4500);
    }, 800);
  };

  // Demo seed orders so users can instantly check if they have no placements yet
  const DEMO_ORDERS: Order[] = [
    {
      id: 'TSH-7701',
      fullName: 'Eyob Daniel',
      phone: '0911223344',
      deliveryAddress: 'Bole Medhanialem, House 405',
      city: 'Addis Ababa',
      paymentMethod: 'telebirr',
      items: [
        {
          product: PRODUCTS[0],
          quantity: 2
        }
      ],
      subtotal: 1900,
      deliveryFee: 150,
      totalAmount: 2050,
      status: 'pending',
      createdAt: '2026-06-08T14:30:00Z'
    },
    {
      id: 'TSH-8802',
      fullName: 'Marta Tesfaye',
      phone: '0911556677',
      deliveryAddress: 'Kazanchis, behind Intercontinental',
      city: 'Addis Ababa',
      paymentMethod: 'cbe-birr',
      items: [
        {
          product: PRODUCTS[1],
          quantity: 1
        }
      ],
      subtotal: 1400,
      deliveryFee: 150,
      totalAmount: 1550,
      status: 'confirmed',
      createdAt: '2026-06-08T09:15:00Z'
    },
    {
      id: 'TSH-9903',
      fullName: 'Abebe Kebede',
      phone: '0911889900',
      deliveryAddress: 'Sarbet, near AU Headquarters',
      city: 'Addis Ababa',
      paymentMethod: 'cash-on-delivery',
      items: [
        {
          product: PRODUCTS[2],
          quantity: 1
        }
      ],
      subtotal: 2999,
      deliveryFee: 150,
      totalAmount: 3149,
      status: 'delivered',
      createdAt: '2026-06-07T11:00:00Z'
    }
  ];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const query = lookupQuery.trim().toLowerCase();
    if (!query) {
      setSearchError('Please fill in a phone number or Order ID to query.');
      setCheckedOrder(null);
      return;
    }

    setIsSearching(true);
    setSearchError('');
    setCheckedOrder(null);

    // Simulated short realistic lookup animation time of 600ms
    setTimeout(() => {
      const combinedPool = [...orders, ...DEMO_ORDERS];
      
      const found = combinedPool.find(
        (o) =>
          o.id.toLowerCase() === query ||
          o.phone.replace(/[^0-9]/g, '').includes(query.replace(/[^0-9]/g, '')) ||
          (o.alternativePhone && o.alternativePhone.replace(/[^0-9]/g, '').includes(query.replace(/[^0-9]/g, '')))
      );

      setIsSearching(false);
      if (found) {
        setCheckedOrder(found);
      } else {
        setSearchError('Order not found. Check phone number, ID spelling or click a demo key.');
      }
    }, 600);
  };

  const handleQuickLookup = (id: string) => {
    setLookupQuery(id);
    setIsSearching(true);
    setSearchError('');
    setCheckedOrder(null);

    setTimeout(() => {
      const combinedPool = [...orders, ...DEMO_ORDERS];
      const found = combinedPool.find((o) => o.id === id);
      setIsSearching(false);
      if (found) {
        setCheckedOrder(found);
      } else {
        setSearchError('Demo order not found.');
      }
    }, 500);
  };

  const getStatusStep = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 1; // Processing
      case 'confirmed': return 2; // In Transit
      case 'delivered': return 3; // Delivered
      default: return 1;
    }
  };

  return (
    <footer id="contact" className="bg-[#21140A] text-cream-light relative overflow-hidden pt-12">
      
      {/* Repeating Traditional Geometric Border at the top of footer */}
      <TibebPattern height={24} patternColor="gold" className="absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Real-time Order Tracker Module */}
        <div className="border-b border-cream/10 pb-10 mb-10 text-left" id="order-lookup-module">
          <div className="bg-[#2C1A0D] border border-cream/15 rounded-3xl p-6 md:p-8 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4A017]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Form Input Columns (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1.5 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 rounded-full bg-[#D4A017] animate-pulse" />
                    <h3 className="font-serif text-lg font-bold text-white tracking-tight">
                      {language === 'am' ? 'የትዕዛዝ ሁኔታ መከታተያ' : 'Order Status Lookup'}
                    </h3>
                  </div>
                  <p className="text-xs text-cream/70 leading-relaxed font-normal">
                    {language === 'am'
                      ? 'የትዕዛዝዎን ሁኔታ በቅጽበት ለመከታተል በትዕዛዙ ጊዜ የተጠቀሙበትን ስልክ ቁጥር ወይም የትዕዛዝ መለያ (ምሳሌ፡ TSH-XXXX) ያስገቡ። ወይም የእኛን ራሱን የቻለ '
                      : 'Enter the phone number or custom Order ID (e.g. '}
                    {language === 'am' ? null : (
                      <span className="font-mono text-honey-gold font-semibold">TSH-XXXX</span>
                    )}
                    {language === 'am' ? null : ') used during checkout to track dispatch status in real time. Or view our standalone '}
                    <a href="#track-order" className="text-honey-gold hover:underline font-bold">
                      {language === 'am' ? 'የትዕዛዝ መከታተያ ገጽ እዚህ ይጎብኙ' : 'Highland Journey Tracker Page'} &rarr;
                    </a>
                  </p>
                </div>

                <form onSubmit={handleLookup} className="relative flex items-center bg-[#1C0E05] border border-cream/10 rounded-2xl p-1.5 focus-within:border-honey-gold/60 focus-within:ring-1 focus-within:ring-honey-gold/30 transition-all duration-300 font-sans">
                  <div className="pl-3 text-cream/40">
                    <Search className="w-4 h-4 text-honey-gold" />
                  </div>
                  <input
                    type="text"
                    value={lookupQuery}
                    onChange={(e) => setLookupQuery(e.target.value)}
                    placeholder={language === 'am' ? 'ስልክ ቁጥር ወይም የትዕዛዝ መለያ ያስገቡ...' : 'Enter phone or Order ID...'}
                    className="w-full bg-transparent text-white placeholder:text-cream/35 text-xs font-medium pl-2.5 pr-2 focus:outline-none"
                  />
                  {lookupQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setLookupQuery('');
                        setCheckedOrder(null);
                        setSearchError('');
                      }}
                      className="p-1 rounded-full text-cream/40 hover:text-white hover:bg-white/10 transition-colors mr-1 cursor-pointer"
                      title="Clear"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="bg-honey-gold hover:bg-white text-earth-brown hover:text-earth-brown text-xs font-bold px-4 py-2 rounded-xl transition-all shadow flex items-center gap-1 cursor-pointer disabled:opacity-50 space-x-1"
                  >
                    {isSearching ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{language === 'am' ? 'በመፈለግ ላይ...' : 'Finding...'}</span>
                      </>
                    ) : (
                      <span>{language === 'am' ? 'ፈልግ' : 'Search'}</span>
                    )}
                  </button>
                </form>

                {searchError && (
                  <p className="text-[11px] text-red-400 font-medium leading-relaxed font-sans">
                    ⚠️ {language === 'am' ? 'የትዕዛዝ መረጃ አልተገኘም። እባክዎ ስልክ ቁጥር ወይም መለያውን በድጋሚ ያረጋግጡ።' : searchError}
                  </p>
                )}

                {/* Clickable Quick demo tags for easy testing */}
                <div className="space-y-2 pt-2 font-sans">
                  <span className="text-[10px] uppercase font-extrabold text-[#D4A017] tracking-wider block">
                    {language === 'am' ? '⚡ የሙከራ ትዕዛዝ መከታተያ ቁልፎች' : '⚡ Try Demo Tracking Keys'}
                  </span>
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleQuickLookup('TSH-7701')}
                      className="px-2.5 py-1.5 rounded-lg bg-[#1D0F06] border border-cream/5 text-cream/75 hover:bg-cream/10 hover:text-white transition-all cursor-pointer font-mono"
                    >
                      🍯 TSH-7701 ({language === 'am' ? 'በዝግጅት ላይ' : 'Processing'})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickLookup('TSH-8802')}
                      className="px-2.5 py-1.5 rounded-lg bg-[#1D0F06] border border-cream/5 text-cream/75 hover:bg-cream/10 hover:text-white transition-all cursor-pointer font-mono"
                    >
                      🧈 TSH-8802 (In Transit)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickLookup('TSH-9903')}
                      className="px-2.5 py-1.5 rounded-lg bg-[#1D0F06] border border-cream/5 text-cream/75 hover:bg-cream/10 hover:text-white transition-all cursor-pointer font-mono"
                    >
                      🎁 TSH-9903 (Delivered)
                    </button>
                  </div>
                </div>
              </div>

              {/* Lookup results panel (7 cols) */}
              <div className="lg:col-span-7 h-full flex flex-col justify-center">
                {isSearching ? (
                  <div className="flex flex-col items-center justify-center py-10 text-cream/40 space-y-2">
                    <Loader2 className="w-8 h-8 text-honey-gold animate-spin" />
                    <span className="text-xs font-medium tracking-wide">Contacting highland warehouse log services...</span>
                  </div>
                ) : checkedOrder ? (
                  <div className="bg-[#1C0F06]/50 rounded-2xl p-4 sm:p-5 border border-cream/10 space-y-4 relative">
                    <button
                      type="button"
                      onClick={() => {
                        setCheckedOrder(null);
                        setLookupQuery('');
                      }}
                      className="absolute top-3 right-3 p-1 rounded-full text-cream/40 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      title="Close results"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Order header info */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/5 pb-3">
                      <div>
                        <span className="text-[10px] text-cream/40 uppercase tracking-widest block">ORDER ID</span>
                        <span className="font-mono text-xs font-bold text-white">{checkedOrder.id}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-cream/40 uppercase tracking-widest block">CURRENT STATUS</span>
                        <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-md ${
                          checkedOrder.status === 'delivered' ? 'bg-green-500/20 text-green-300' :
                          checkedOrder.status === 'confirmed' ? 'bg-blue-500/20 text-blue-300' :
                          checkedOrder.status === 'cancelled' ? 'bg-red-500/20 text-red-300' :
                          'bg-amber-500/20 text-honey-gold'
                        }`}>
                          {checkedOrder.status === 'pending' ? 'Processing' :
                           checkedOrder.status === 'confirmed' ? 'In Transit' :
                           checkedOrder.status === 'delivered' ? 'Delivered' : 'Cancelled'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-cream/40 uppercase tracking-widest block">CUSTOMER</span>
                        <span className="text-xs font-semibold text-honey-gold">{checkedOrder.fullName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-cream/40 uppercase tracking-widest block">PLACED DATE</span>
                        <span className="text-xs font-mono text-cream/70">
                          {new Date(checkedOrder.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Stepper Row */}
                    <div className="py-2">
                      <div className="flex items-center justify-between relative">
                        {/* Connecting Line bg */}
                        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-cream/10 z-0" />
                        
                        {/* Dynamic Active Line connector progress */}
                        <div 
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-honey-gold transition-all duration-700 z-0"
                          style={{
                            width: getStatusStep(checkedOrder.status) === 1 ? '0%' : getStatusStep(checkedOrder.status) === 2 ? '50%' : '100%'
                          }}
                        />

                        {/* Step 1: Processing */}
                        <div className="flex flex-col items-center relative z-10 space-y-1 text-center">
                          <div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 shadow border ${
                              checkedOrder.status !== 'cancelled'
                                ? 'bg-[#D4A017] text-[#1C0F06] border-[#D4A017]'
                                : 'bg-[#1C0F06] text-cream/30 border-cream/10'
                            }`}
                          >
                            <Receipt className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-[10.5px] font-bold ${checkedOrder.status !== 'cancelled' ? 'text-[#D4A017]' : 'text-cream/30'}`}>Processing</span>
                        </div>

                        {/* Step 2: In Transit */}
                        <div className="flex flex-col items-center relative z-10 space-y-1 text-center">
                          <div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 shadow border ${
                              getStatusStep(checkedOrder.status) >= 2
                                ? 'bg-[#D4A017] text-[#1C0F06] border-[#D4A017]'
                                : 'bg-[#1C0F06] text-cream/35 border-cream/10'
                            }`}
                          >
                            <Truck className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-[10.5px] font-bold ${getStatusStep(checkedOrder.status) >= 2 ? 'text-white' : 'text-cream/30'}`}>In Transit</span>
                        </div>

                        {/* Step 3: Delivered */}
                        <div className="flex flex-col items-center relative z-10 space-y-1 text-center">
                          <div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 shadow border ${
                              checkedOrder.status === 'delivered'
                                ? 'bg-leaf-green text-white border-leaf-green'
                                : 'bg-[#1C0F06] text-cream/35 border-cream/10'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-[10.5px] font-bold ${checkedOrder.status === 'delivered' ? 'text-leaf-green' : 'text-cream/30'}`}>Delivered</span>
                        </div>

                      </div>
                    </div>

                    {/* Status comments and details */}
                    <div className="bg-[#130903]/40 rounded-xl p-3 border border-cream/5">
                      <div className="flex gap-2 text-xs">
                        <span className="font-extrabold uppercase tracking-widest text-[#D4A017] text-[10px] mt-0.5">COMMENTARY:</span>
                        <p className="text-cream/80 text-[11px] leading-relaxed font-normal flex-1">
                          {checkedOrder.status === 'pending' && (
                            <span>🍯 <strong className="text-white">Processing Stage</strong>: Our packaging dispatch unit is weighing your natural highland honey portions and safety-sealing butter container lids. Local delivery clearance in Addis Ababa is being organized.</span>
                          )}
                          {checkedOrder.status === 'confirmed' && (
                            <span>🚚 <strong className="text-white">In Transit Stage</strong>: Active dispatcher is on-route. Premium pasture-clarified spiced butter has cleared safety checks and is being delivered direct to <span className="text-honey-gold font-semibold">{checkedOrder.deliveryAddress}</span>, Addis Ababa.</span>
                          )}
                          {checkedOrder.status === 'delivered' && (
                            <span className="text-cream/95">🏡 <strong className="text-leaf-green">Completed & Received</strong>: Package was successfully coordinates-routed, inspected for vacuum seal, and handed over direct to your home. Enjoy the culinary heritage! Thank you for buying from Tishal Highland.</span>
                          )}
                          {checkedOrder.status === 'cancelled' && (
                            <span>❌ <strong className="text-red-400">Cancelled / Closed</strong>: This lookup ticket was closed or marked inactive in our operational systems.</span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Summary row */}
                    <div className="flex justify-between items-center text-[10.5px] text-cream/50">
                      <div>
                        <span>Destination: </span>
                        <span className="text-cream/80 font-medium">{checkedOrder.deliveryAddress}, {checkedOrder.city}</span>
                      </div>
                      <div className="font-mono">
                        <span>Total: </span>
                        <span className="text-honey-gold font-bold">{checkedOrder.totalAmount} ETB</span>
                      </div>
                    </div>

                    {/* Dedicated Standalone Tracking deep link */}
                    <div className="pt-2 border-t border-cream/5">
                      <a 
                        href={`#track-order?id=${checkedOrder.id}`}
                        className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#D4A017]/15 hover:bg-[#D4A017]/25 text-honey-gold text-[11px] font-bold rounded-xl border border-honey-gold/25 transition-all text-center"
                      >
                        <span>✨ Launch Step-by-Step Highland Progress Tracker (Direct Link Mode)</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-cream/15 rounded-2xl p-6 text-center space-y-2 flex flex-col items-center justify-center min-h-[160px]">
                    <Package className="w-8 h-8 text-cream/20" />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-cream/60">No Active Search Result</p>
                      <p className="text-[10px] text-cream/40 max-w-xs leading-relaxed">
                        Input an active order code or click any lightning demo keys on the left to review the status tracker visual experience live.
                      </p>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-cream/10 font-sans">
          
          {/* Column 1: Brand description (5 cols) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-black text-white tracking-wider">TISHAL</span>
              <span className="text-xs uppercase tracking-widest text-[#D4A017] font-semibold">{language === 'am' ? 'ቅቤና ማር' : 'Butter & Honey'}</span>
            </div>
            
            <p className="text-xs text-cream/75 leading-relaxed max-w-sm font-normal">
              {language === 'am'
                ? 'ደህንነቱ የተጠበቀ ዲጂታላይዝድ የኢ-ኮሜርስ አማራጮችን በመጠቀም ለአምራቾችም ሆነ ለተጠቃሚ ቤተሰቦች አስተማማኝ ድልድይ በመሆን እውነተኛ በተፈጥሮ የተገኙ ንፁህ ማሮችን እና የተሟሉ የሸኖ ቅቤዎችን በቀጥታ ለቤተሰብዎ እናቀርባለን።'
                : 'Modernizing traditional supply strength with safe digital e-commerce channels. Sourcing original, certified highland honey and pasture-clarified spiced butter directly to Ethiopian family homes. Quality you can trace, trust you can taste.'}
            </p>

            {/* Visual Mini Badges */}
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-extrabold text-[#D4A017]">
                <CheckCircle className="w-3.5 h-3.5 text-leaf-green" />
                <span>{language === 'am' ? 'ባለስልጣን የተረጋገጠ' : 'Premium Certified'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-extrabold text-[#D4A017]">
                <CheckCircle className="w-3.5 h-3.5 text-leaf-green" />
                <span>{language === 'am' ? 'ፈጣን የአዲስ አበባ ስርጭት' : 'Addis Ababa Delivery'}</span>
              </div>
            </div>

            {/* Join our Newsletter Component */}
            <div className="pt-6 border-t border-cream/10 space-y-3" id="footer-newsletter-section">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-honey-gold" />
                <h4 className="font-serif text-xs uppercase font-extrabold tracking-wider text-[#D4A017]">
                  {language === 'am' ? 'የዜና መፅሔታችን ተመዝጋቢ ይሁኑ' : 'Join our Newsletter'}
                </h4>
              </div>
              
              <p className="text-[11px] text-cream/70 leading-relaxed max-w-sm font-normal">
                {language === 'am'
                  ? 'የታሸጉ ምርቶችን የዋጋ ለውጦች፣ አዳዲስ ቅናሾችንና ልዩ የበዓላት አቅርቦቶችን ለመከታተል ይመዝገቡ።'
                  : 'Sign up to track highland crop yields, fresh ghee safety notifications, and exclusive holiday promo pricing.'}
              </p>

              {newsletterSuccess ? (
                <div className="bg-[#6E8B3D]/10 border border-[#6E8B3D]/20 rounded-xl p-3 text-xs text-leaf-green flex gap-2 animate-fade-in" id="newsletter-success-badge">
                  <CheckCircle className="w-4 h-4 text-leaf-green shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">
                      {language === 'am' ? 'በተሳካ ሁኔታ ተመዝግበዋል!' : 'Successfully Subscribed!'}
                    </span>
                    <span className="text-[10px] text-cream/60">
                      {language === 'am'
                        ? 'ኢሜልዎ በተሳካ ሁኔታ በኮምፒውተርዎ ላይ ተቀምጧል።'
                        : 'Your contact has been stored in local campaign state logs.'}
                    </span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-xs" id="newsletter-signup-form" noValidate>
                  <input
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={language === 'am' ? 'የኢሜይል አድራሻ ያስገቡ...' : 'Enter email address...'}
                    className="bg-[#1C0E05] hover:border-cream/20 text-white placeholder:text-cream/35 text-xs font-semibold py-2.5 px-3 rounded-xl border border-cream/10 focus:outline-none focus:border-honey-gold/60 focus:ring-1 focus:ring-honey-gold/30 transition-all duration-300 w-full disabled:opacity-50"
                    id="newsletter-email-field"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-honey-gold hover:bg-white text-earth-brown text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer shrink-0 disabled:opacity-50 flex items-center justify-center gap-1.5"
                    id="newsletter-submit-button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{language === 'am' ? 'በመመዝገብ ላይ...' : 'Joining...'}</span>
                      </>
                    ) : (
                      <span>{language === 'am' ? 'ይመዝገቡ' : 'Subscribe'}</span>
                    )}
                  </button>
                </form>
              )}

              {/* Collapsed Ledger list of saved addresses for verifying future marketing use */}
              <div className="pt-1 select-none">
                <button
                  type="button"
                  onClick={() => setShowSubscribers(!showSubscribers)}
                  className="text-[10px] text-cream/45 hover:text-honey-gold transition-colors font-bold flex items-center gap-1 cursor-pointer"
                  id="newsletter-audit-btn"
                >
                  <span>
                    {language === 'am'
                      ? `${showSubscribers ? '▼ ደብቅ' : '▶ ዝርዝር ተመልከት'} የአሁኑ የዘመቻ ሁኔታ (${subscribers.length} ኢሜይሎች)`
                      : `${showSubscribers ? '▼ Hide' : '▶ Review'} Current Campaigns State (${subscribers.length} emails)`}
                  </span>
                </button>

                {showSubscribers && (
                  <div className="mt-2 w-full bg-[#1C0E05] border border-cream/10 p-2.5 rounded-xl space-y-1.5 max-h-[105px] overflow-y-auto font-mono text-[10px] text-cream/80 animate-fade-in" id="newsletter-ledger-viewer">
                    {subscribers.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 justify-between border-b border-cream/5 pb-1 last:border-0 last:pb-0">
                        <span className="truncate max-w-[170px]">{item}</span>
                        <span className="text-[8px] text-[#6E8B3D] border border-[#6E8B3D]/30 px-1 py-0.2 rounded font-sans uppercase tracking-widest leading-none font-extrabold">{language === 'am' ? 'ንቁ' : 'Active'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-serif text-sm font-black text-[#D4A017] uppercase tracking-wider pb-1 border-b border-cream/10">
              {language === 'am' ? 'ፈጣን ሊንኮች' : 'Quick Links'}
            </h4>
            
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => onNavigate('products')}
                  className="text-cream/80 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {language === 'am' ? 'ማውጫውን ይመልከቱ' : 'Browse E-Shop Catalog'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('why-us')}
                  className="text-cream/80 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {language === 'am' ? 'የኩባንያችን እሴቶች' : 'Our Core Values'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('heritage')}
                  className="text-cream/80 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {language === 'am' ? 'የማምረት ሂደት' : 'Highland Process'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('reviews')}
                  className="text-cream/80 hover:text-white transition-colors cursor-pointer text-left"
                >
                  {language === 'am' ? 'የደንበኞች አስተያየት' : 'Customer Testimonials'}
                </button>
              </li>
              {onOpenAdminSecret && (
                <li className="pt-2">
                  <button 
                    onClick={onOpenAdminSecret}
                    className="text-honey-gold hover:text-white transition-all cursor-pointer text-[11px] font-extrabold flex items-center gap-1 border border-honey-gold/20 hover:border-honey-gold/50 px-2 py-1 rounded bg-[#1C0E05]/40"
                    title={language === 'am' ? 'የአስተዳዳሪ መግቢያ' : 'Access secure staff and manager login'}
                  >
                    🛡️ {language === 'am' ? 'የአስተዳዳሪ መግቢያ' : 'Admin Console Login'}
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Contact & Telegram Squeeze (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-serif text-sm font-black text-[#D4A017] uppercase tracking-wider pb-1 border-b border-cream/10">
              {language === 'am' ? 'ቀጥታ የስልክ መስመር' : 'Direct Support Hotline'}
            </h4>

            <ul className="space-y-3.5 text-xs">
              
              {/* Working Hours */}
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-honey-gold flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-cream">{language === 'am' ? 'የስራ ሰዓታት' : 'Operating Dispatch Hours'}</span>
                  <span className="text-[10px] text-cream/70 mt-0.5">
                    {language === 'am' ? 'ሰኞ - ቅዳሜ፡ ከጠዋቱ 2፡00 - ከምሽቱ 1፡00' : 'Monday – Saturday: 8:00 AM – 7:00 PM (GMT+3)'}
                  </span>
                </div>
              </li>

              {/* Phones */}
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-honey-gold flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-bold text-cream">{language === 'am' ? 'በስልክ ይዘዙ' : 'Order via Phone Call'}</span>
                  <div className="flex flex-col gap-0.5 font-mono text-[11px] text-honey-gold font-bold mt-1">
                    <a href="tel:0913005347" className="hover:underline">0913 00 53 47 / ({language === 'am' ? 'መስመር 1' : 'Tishal Line 1'})</a>
                    <a href="tel:0912650214" className="hover:underline">0912 65 02 14 / ({language === 'am' ? 'መስመር 2' : 'Tishal Line 2'})</a>
                  </div>
                </div>
              </li>

              {/* Telegram Channel Link */}
              <li className="flex items-start gap-2.5">
                <Send className="w-4 h-4 text-[#229ED9] flex-shrink-0 mt-0.5 transform rotate-45" />
                <div className="flex flex-col">
                  <span className="font-bold text-cream">{language === 'am' ? 'ቴሌግራም ቻናል' : 'Official Telegram Support'}</span>
                  <a 
                    href="https://t.me/+FlEMOf9tuINkNzZk" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[11px] text-blue-400 font-bold hover:underline break-all mt-1"
                    referrerPolicy="no-referrer"
                  >
                    {language === 'am' ? 'ቴሌግራም ቻናል ይቀላቀሉ' : 'Join Telegram Channel Chat'}
                  </a>
                </div>
              </li>

            </ul>
          </div>

        </div>

        {/* Footer Sub bottom */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-cream/50 gap-4" id="footer-bottom">
          <p>© {new Date().getFullYear()} Tishal Butter & Honey. {language === 'am' ? 'መብቱ በህግ የተጠበቀ ነው ከኢትዮጵያ።' : 'All rights reserved across Ethiopia.'}</p>
          <div className="flex gap-4">
            <span className="uppercase tracking-widest font-extrabold text-honey-gold">{language === 'am' ? 'የተፈጥሮ ዋስትና የተረጋገጠ' : 'Authentic Sourcing verified'}</span>
            <span>{language === 'am' ? 'አዲስ አበባ፣ ኢትዮጵያ' : 'Made in Addis Ababa'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
