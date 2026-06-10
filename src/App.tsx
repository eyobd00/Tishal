import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Star, HelpCircle, Search, X, History, Trash2, Flame } from 'lucide-react';

import { PRODUCTS, TESTIMONIALS } from './data/products';
import { Product, CartItem, Order, Testimonial } from './types';
import { useToast } from './context/ToastContext';
import { useLanguage } from './context/LanguageContext';

// Component Imports
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryAndValues } from './components/StoryAndValues';
import { HeritageProcess } from './components/HeritageProcess';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CustomerReviews } from './components/CustomerReviews';
import { Footer } from './components/Footer';
import { TibebPattern } from './components/TibebPattern';
import { AdminPortal } from './components/AdminPortal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { MyOrdersDrawer } from './components/MyOrdersDrawer';
import { TrackOrderPage } from './components/TrackOrderPage';
import { WhatsappSupport } from './components/WhatsappSupport';
import { CompareProductsModal } from './components/CompareProductsModal';

export default function App() {
  const { toast } = useToast();
  const { language, t, translateProduct } = useLanguage();

  // Products State (Stateful so Admin can modify, update prices, add items or activate/deactivate!)
  const [productsList, setProductsList] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_products');
      return saved ? JSON.parse(saved) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  // Admin UI Drawer/Modal openness toggle
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Wishlist State (Offline persistent with localStorage!)
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Cart State (Offline persistent with localStorage!)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Testimonials State (Persistent so users can write reviews!)
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_testimonials');
      return saved ? JSON.parse(saved) : TESTIMONIALS;
    } catch {
      return TESTIMONIALS;
    }
  });

  // Orders State (Persistent order lookup library!)
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI Open/Close States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMyOrdersOpen, setIsMyOrdersOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('products');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'honey' | 'butter' | 'gift'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const suggestionsContainerRef = useRef<HTMLDivElement>(null);

  const [isAutocompleteLoading, setIsAutocompleteLoading] = useState(false);

  useEffect(() => {
    setActiveSuggestionIndex(-1);
    
    if (searchQuery.trim().length >= 3) {
      setIsAutocompleteLoading(true);
      const timer = setTimeout(() => {
        setIsAutocompleteLoading(false);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      setIsAutocompleteLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (activeSuggestionIndex >= 0 && suggestionsContainerRef.current) {
      const container = suggestionsContainerRef.current;
      const child = container.children[activeSuggestionIndex] as HTMLElement;
      if (child) {
        child.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    }
  }, [activeSuggestionIndex]);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tishal_recent_searches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveRecentSearch = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...filtered].slice(0, 5);
      try {
        localStorage.setItem('tishal_recent_searches', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const deleteRecentSearch = (queryToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches((prev) => {
      const updated = prev.filter((s) => s !== queryToDelete);
      try {
        localStorage.setItem('tishal_recent_searches', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }
      return updated;
    });
  };

  const clearAllRecentSearches = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches([]);
    try {
      localStorage.removeItem('tishal_recent_searches');
    } catch (err) {
      console.error(err);
    }
  };

  // Product Comparison States
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [compareProductAId, setCompareProductAId] = useState<string>('');
  const [compareProductBId, setCompareProductBId] = useState<string>('');

  const handleCompareProduct = (product: Product) => {
    if (!compareProductAId) {
      setCompareProductAId(product.id);
    } else if (compareProductAId !== product.id) {
      setCompareProductBId(product.id);
    }
    setIsCompareOpen(true);
    toast('⚖️ Spec Comparator Activated', `Selected "${product.name}" for side-by-side comparison.`, 'success');
  };

  // Simple state-based client routing
  const [currentRoute, setCurrentRoute] = useState<'home' | 'track-order'>('home');

  // Global Dark Mode Theme State (Offline persistent local storage!)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('tishal_dark_mode');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tishal_dark_mode', JSON.stringify(isDarkMode));
    } catch (e) {
      console.error(e);
    }
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleRouteCheck = () => {
      if (window.location.hash.startsWith('#track-order')) {
        setCurrentRoute('track-order');
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentRoute('home');
      }
    };

    handleRouteCheck();
    window.addEventListener('hashchange', handleRouteCheck);
    return () => {
      window.removeEventListener('hashchange', handleRouteCheck);
    };
  }, []);

  // Checkout pricing state
  const [billingSummary, setBillingSummary] = useState({
    subtotal: 0,
    deliveryFee: 0,
    total: 0
  });

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('tishal_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist Wishlist
  useEffect(() => {
    localStorage.setItem('tishal_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Persist Testimonials
  useEffect(() => {
    localStorage.setItem('tishal_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  // Persist Orders
  useEffect(() => {
    localStorage.setItem('tishal_orders', JSON.stringify(orders));
  }, [orders]);

  // Persist Stateful Products list to simulate central database
  useEffect(() => {
    localStorage.setItem('tishal_products', JSON.stringify(productsList));
  }, [productsList]);

  // Dynamic Scrolling Highlighters
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'products', 'why-us', 'heritage', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart Interactions
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  // Wishlist Interactions
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prevWishlist) => {
      const targetProduct = productsList.find((p) => p.id === productId);
      const name = targetProduct ? targetProduct.name : 'Product';
      if (prevWishlist.includes(productId)) {
        toast('💔 Removed from Wishlist', `${name} has been removed from your favorites list.`, 'info');
        return prevWishlist.filter((id) => id !== productId);
      } else {
        toast('💝 Added to Wishlist', `${name} is saved to your favorites! You can view it anytime under the heart icon.`, 'success');
        return [...prevWishlist, productId];
      }
    });
  };

  const handleRemoveFromCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing && existing.quantity > 1) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter((item) => item.product.id !== product.id);
    });
  };

  const handleDeleteItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Nav scroll triggers
  const scrollToSection = (id: string) => {
    if (currentRoute !== 'home') {
      window.location.hash = `#${id}`;
      // Give a tiny moment for routing state to process, then scroll
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenCheckout = (subtotal: number, deliveryFee: number, total: number) => {
    setBillingSummary({ subtotal, deliveryFee, total });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceOrder = (order: Order) => {
    console.log('Order successfully logged in e-commerce pool:', order);
    // Real orders are persistent or can be shared on telegram which we facilitate inside CheckoutModal.tsx!
    setOrders((prev) => [order, ...prev]);
    toast(
      '🌟 Order Placed Successfully!',
      `Thank you, ${order.fullName}! Your order ${order.id} has been registered and is now processing.`,
      'success'
    );
  };

  const handleAddTestimonial = (newTestimonial: Testimonial) => {
    setTestimonials((prev) => [newTestimonial, ...prev]);
  };

  // Filters product list (Excludes any items made inactive in Admin Panel!)
  const filteredProducts = productsList.filter((p) => {
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.origin.toLowerCase().includes(searchQuery.toLowerCase());
    const isActive = p.active !== false;
    return matchesCategory && matchesSearch && isActive;
  });

  const autocompleteSuggestions = searchQuery.trim().length >= 3
    ? productsList.filter((p) => {
        const translatedProd = translateProduct(p);
        const nameMatch = translatedProd.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) || p.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
        const isActive = p.active !== false;
        return isActive && nameMatch;
      })
    : [];

  return (
    <div 
      className={`min-h-screen flex flex-col justify-between transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-[#120A04] text-[#FAF5EA]' 
          : 'bg-[#FAF5EA]/30 text-earth-brown'
      }`} 
      id="applet-root"
    >
      
      {/* Repeating Traditional Border Accent Top Edge */}
      <TibebPattern height={14} patternColor="multi" className="fixed top-0 left-0 z-50 shadow-sm" />

      {/* Navigation Header */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenAdmin={() => setIsAdminOpen(true)}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenMyOrders={() => setIsMyOrdersOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {currentRoute === 'track-order' ? (
        <TrackOrderPage
          orders={orders}
          onBackToShop={() => {
            window.location.hash = '';
          }}
          products={productsList}
        />
      ) : (
        <>
          {/* Hero Visual Landing banner */}
          <Hero
            onExploreProducts={() => scrollToSection('products')}
            onJoinTelegram={() => console.log('Telegram Redirect Triggered')}
            heroImage="/images/hero_honey_butter_1780988581240.png"
          />

          {/* Traditional Pattern spacer to break content rhythm beautifully */}
          <TibebPattern height={20} patternColor="gold" className="my-2 select-none pointer-events-none" />

          <main className="flex-grow">
            
            {/* SECTION: E-COMMERCE PRODUCTS CATALOG */}
            <section id="products" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
              
              {/* Header Copy */}
              <div className="space-y-3 max-w-2xl mx-auto text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#6E8B3D]">{language === 'am' ? 'ዲጂታል የሽያጭ ማውጫ' : 'E-Commerce Digital Catalog'}</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#6B4423]">
                  {t('market.title')}
                </h2>
                <p className="text-xs sm:text-sm text-earth-brown/70 leading-relaxed font-normal">
                  {t('market.subtitle')}
                </p>
              </div>

              {/* Search Input Bar with Recent Searches Overlay */}
              <div className="max-w-md mx-auto mb-6 relative" id="product-search-bar">
                <div className={`relative flex items-center border rounded-2xl shadow-xs hover:border-honey-gold focus-within:border-honey-gold focus-within:ring-1 focus-within:ring-honey-gold transition-all duration-300 ${
                  isDarkMode ? 'bg-[#1C120C] border-[#3E2A1C]' : 'bg-white border-cream'
                }`}>
                  <button
                    type="button"
                    onClick={() => saveRecentSearch(searchQuery)}
                    className="pl-4 text-earth-brown/40 hover:text-honey-gold transition-colors cursor-pointer"
                    title={t('market.quickSearch') || "Click here to save this search query"}
                  >
                    <Search className="w-4 h-4 text-honey-gold hover:scale-110 transition-transform" />
                  </button>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        if (autocompleteSuggestions.length > 0) {
                          setActiveSuggestionIndex((prev) => 
                            prev < autocompleteSuggestions.length - 1 ? prev + 1 : 0
                          );
                        }
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (autocompleteSuggestions.length > 0) {
                          setActiveSuggestionIndex((prev) => 
                            prev > 0 ? prev - 1 : autocompleteSuggestions.length - 1
                          );
                        }
                      } else if (e.key === 'Enter') {
                        if (activeSuggestionIndex >= 0 && activeSuggestionIndex < autocompleteSuggestions.length) {
                          e.preventDefault();
                          const selectedProduct = autocompleteSuggestions[activeSuggestionIndex];
                          const translatedProd = translateProduct(selectedProduct);
                          setSearchQuery(translatedProd.name);
                          saveRecentSearch(translatedProd.name);
                          setIsSearchFocused(false);
                        } else {
                          saveRecentSearch(searchQuery);
                        }
                      }
                    }}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
                    placeholder={t('market.searchPlaceholder') || "Search honey, spiced butter, origin..."}
                    className={`w-full pl-3 pr-10 py-3 rounded-2xl bg-transparent text-sm focus:outline-none transition-colors ${
                      isDarkMode ? 'text-[#FAF5EA] placeholder:text-[#FAF5EA]/40' : 'text-earth-brown placeholder:text-earth-brown/40'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className={`absolute right-3 p-1 rounded-full hover:bg-cream-light transition-colors cursor-pointer ${
                        isDarkMode ? 'text-[#FAF5EA]/40 hover:text-[#FAF5EA]' : 'text-earth-brown/40 hover:text-earth-brown'
                      }`}
                      title="Clear Search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Recent Searches / Auto-complete dropdown overlay */}
                {isSearchFocused && (
                  <div 
                    className={`absolute left-0 right-0 top-full mt-2 rounded-2xl border p-4 shadow-xl z-50 text-left transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-[#1C120C] border-[#3E2A1C] text-[#FAF5EA]' 
                        : 'bg-white border-cream text-earth-brown'
                    }`}
                    id="recent-searches-dropdown"
                  >
                    {searchQuery.trim().length >= 3 ? (
                      <>
                        <div className="flex items-center justify-between border-b pb-2 mb-2 border-cream/35 dark:border-[#3E2A1C]/30 font-sans">
                          <span className="text-xs font-black tracking-wide uppercase text-honey-gold flex items-center gap-1.5">
                            {isAutocompleteLoading ? (
                              <svg className="animate-spin h-3 w-3 text-honey-gold" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                            ) : (
                              <Search className="w-3.5 h-3.5 animate-pulse" />
                            )}
                            {isAutocompleteLoading 
                              ? (language === 'am' ? 'በመፈለግ ላይ...' : 'Fetching suggestions...')
                              : (language === 'am' ? 'የምርት ጥቆማዎች' : 'Product Suggestions')}
                          </span>
                        </div>
                        {isAutocompleteLoading ? (
                          <div className="space-y-1.5 max-h-48 overflow-y-auto py-1">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="flex items-center justify-between px-3 py-2 rounded-xl text-xs animate-pulse bg-honey-gold/5 dark:bg-honey-gold/2 border border-honey-gold/5">
                                <span className="flex items-center gap-2 w-2/3">
                                  <span className="text-xs w-4 h-4 bg-honey-gold/15 rounded-full shrink-0"></span>
                                  <span className="h-3 bg-earth-brown/10 dark:bg-[#FAF5EA]/10 rounded-sm w-3/4"></span>
                                </span>
                                <span className="h-4 bg-honey-gold/10 rounded-lg w-12 shrink-0"></span>
                              </div>
                            ))}
                          </div>
                        ) : autocompleteSuggestions.length === 0 ? (
                          <div className="text-[11px] text-earth-brown/40 dark:text-[#FAF5EA]/30 text-center py-2 font-sans">
                            {language === 'am' ? 'ምንም ተዛማጅ ምርት አልተገኘም' : 'No matching products found'}
                          </div>
                        ) : (
                          <div ref={suggestionsContainerRef} className="space-y-1 max-h-48 overflow-y-auto">
                            {autocompleteSuggestions.map((product, index) => {
                              const translatedProd = translateProduct(product);
                              const isActiveSuggestion = index === activeSuggestionIndex;
                              return (
                                <div 
                                  key={product.id}
                                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 ${
                                    isActiveSuggestion
                                      ? (isDarkMode 
                                          ? 'bg-[#3E2A1C]/70 text-honey-gold border-l-2 border-honey-gold pl-3 scale-[1.015] shadow-lg shadow-honey-gold/10 ring-1 ring-honey-gold/20' 
                                          : 'bg-honey-gold/15 text-earth-brown border-l-2 border-honey-gold pl-3 scale-[1.015] shadow-md shadow-honey-gold/15 ring-1 ring-honey-gold/10')
                                      : (isDarkMode 
                                          ? 'hover:bg-[#251811] text-[#FAF5EA]/90' 
                                          : 'hover:bg-cream-light/50 text-earth-brown/90')
                                  }`}
                                  onMouseDown={() => {
                                    setSearchQuery(translatedProd.name);
                                    saveRecentSearch(translatedProd.name);
                                    setIsSearchFocused(false);
                                  }}
                                >
                                  <span className="flex items-center gap-2 overflow-hidden truncate">
                                    <span className="text-sm shrink-0">
                                      {product.category === 'honey' ? '🍯' : product.category === 'butter' ? '🧈' : '🎁'}
                                    </span>
                                    <span className="truncate">{translatedProd.name}</span>
                                  </span>
                                  <span className="text-[9px] font-bold text-honey-gold shrink-0 border border-honey-gold/30 rounded-lg px-2 py-0.5 uppercase bg-honey-gold/5">
                                    {translatedProd.origin}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        {/* Recent Searches Header */}
                        {recentSearches.length > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center justify-between border-b pb-2 mb-2 border-cream/35 dark:border-[#3E2A1C]/30 font-sans">
                              <span className="text-xs font-black tracking-wide uppercase text-honey-gold flex items-center gap-1.5 font-sans">
                                <History className="w-3.5 h-3.5" /> {t('market.recentSearches') || 'Recent Searches'}
                              </span>
                              <button
                                type="button"
                                onMouseDown={clearAllRecentSearches}
                                className="text-[10px] uppercase font-black tracking-wider text-red-500 hover:text-red-400 cursor-pointer pr-1 transition-colors font-sans"
                              >
                                {t('market.clearAll') || 'Clear All'}
                              </button>
                            </div>
                            <div className="space-y-1 max-h-28 overflow-y-auto">
                              {recentSearches.map((query, index) => (
                                <div 
                                  key={index}
                                  className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                                    isDarkMode 
                                      ? 'hover:bg-[#251811] text-[#FAF5EA]/90' 
                                      : 'hover:bg-cream-light/50 text-earth-brown/90'
                                  }`}
                                  onMouseDown={() => {
                                    setSearchQuery(query);
                                    setIsSearchFocused(false);
                                  }}
                                >
                                  <span className="flex items-center gap-2 overflow-hidden truncate font-sans">
                                    <History className="w-3 h-3 text-honey-gold/70 shrink-0" />
                                    <span className="truncate">{query}</span>
                                  </span>
                                  <button
                                    type="button"
                                    onMouseDown={(e) => deleteRecentSearch(query, e)}
                                    className="p-1 rounded-lg text-earth-brown/40 dark:text-[#FAF5EA]/40 hover:text-red-500 dark:hover:text-[#FA5B55] hover:bg-red-50/10 dark:hover:bg-red-500/10 cursor-pointer transition-all"
                                    title="Delete query"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Trending Section */}
                        <div id="trending-search-section">
                          <div className="flex items-center justify-between border-b pb-2 mb-2 border-cream/35 dark:border-[#3E2A1C]/30 font-sans">
                            <span className="text-xs font-black tracking-wide uppercase text-honey-gold flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 text-orange-500 animate-pulse" /> {language === 'am' ? 'ተወዳጅ ፍለጋዎች' : 'Trending Now'}
                            </span>
                          </div>

                          {/* Suggested Categories */}
                          <div className="mb-3.5">
                            <div className="text-[10px] uppercase font-bold tracking-wider text-earth-brown/50 dark:text-[#FAF5EA]/40 mb-1.5 font-sans">
                              {language === 'am' ? 'ታዋቂ ክፍሎች' : 'Popular Categories'}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {[
                                { name: language === 'am' ? 'የጊደር ማር 🍯' : 'Premium Honey 🍯', query: 'honey' },
                                { name: language === 'am' ? 'ንጥር ቅቤ 🧈' : 'Spiced Butter 🧈', query: 'butter' },
                                { name: language === 'am' ? 'የስጦታ እቃዎች 🎁' : 'Gift Bundles 🎁', query: 'gift' }
                              ].map((cat, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onMouseDown={() => {
                                    setCategoryFilter(cat.query as any);
                                    setSearchQuery('');
                                    setIsSearchFocused(false);
                                  }}
                                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border font-sans ${
                                    isDarkMode
                                      ? 'bg-[#251811] border-[#3E2A1C] hover:border-honey-gold hover:text-honey-gold text-[#FAF5EA]/80'
                                      : 'bg-cream border-cream-light hover:border-honey-gold hover:text-honey-gold text-earth-brown/80'
                                  }`}
                                >
                                  {cat.name}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Featured Items based on market trends */}
                          <div>
                            <div className="text-[10px] uppercase font-bold tracking-wider text-earth-brown/50 dark:text-[#FAF5EA]/40 mb-1.5 font-sans">
                              {language === 'am' ? 'ተፈላጊ በሆኑ ምርቶች' : 'Trending Products'}
                            </div>
                            <div className="grid grid-cols-1 gap-1.5">
                              {[
                                { name: language === 'am' ? 'የጎጃም ነጭ ማር' : 'Gojjam White Honey', query: 'Gojjam', badge: language === 'am' ? 'ቁጥር #1' : '#1 Best' },
                                { name: language === 'am' ? 'የሸኖ ንጥር ቅቤ' : 'Sheno Spiced Butter', query: 'Sheno', badge: language === 'am' ? 'ተፈላጊ' : 'Popular' },
                                { name: language === 'am' ? 'የማር ወለላ' : 'Wild Harvest Golden Honeycomb', query: 'Honeycomb', badge: language === 'am' ? 'አዲስ' : 'New' }
                              ].map((item, idx) => (
                                <div
                                  key={idx}
                                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                                    isDarkMode 
                                      ? 'hover:bg-[#251811] text-[#FAF5EA]/90' 
                                      : 'hover:bg-cream-light/50 text-earth-brown/90'
                                  }`}
                                  onMouseDown={() => {
                                    setSearchQuery(item.name);
                                    saveRecentSearch(item.name);
                                    setIsSearchFocused(false);
                                  }}
                                >
                                  <span className="flex items-center gap-2 font-sans">
                                    <span className="text-[10px] text-honey-gold">⚡</span>
                                    <span>{item.name}</span>
                                  </span>
                                  <span className="text-[9px] font-black tracking-wider uppercase text-orange-500 bg-orange-500/10 border border-orange-500/25 rounded px-1.5 py-0.5 font-sans shrink-0">
                                    {item.badge}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Show small tip if no recent searches exist */}
                        {recentSearches.length === 0 && (
                          <div className="mt-3 pt-2.5 border-t border-cream/20 dark:border-[#3E2A1C]/20 text-[10px] text-earth-brown/40 dark:text-[#FAF5EA]/30 text-center font-sans tracking-tight">
                            {language === 'am' ? 'ለመፈለግ ጽፈው Enter ይጫኑ እና የፍለጋ ታሪክዎን ያስቀምጡ።' : 'Type and press Enter to save your search queries.'}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Filtering buttons */}
              <div className="flex flex-wrap justify-center gap-2 mb-10" id="filter-buttons">
                {[
                  { label: language === 'am' ? '🛍️ ሁሉንም ምርቶች' : '🛍️ All Products', category: 'all' },
                  { label: language === 'am' ? '🍯 ተፈጥሯዊ ማር' : '🍯 Natural Honey', category: 'honey' },
                  { label: language === 'am' ? '🧈 ቅመም እና ትኩስ ቅቤ' : '🧈 Spiced & Fresh Butter', category: 'butter' },
                  { label: language === 'am' ? '🎁 የቅርስ ስጦታዎች' : '🎁 Gift Packs', category: 'gift' }
                ].map((btn) => (
                  <button
                    key={btn.category}
                    onClick={() => setCategoryFilter(btn.category as any)}
                    className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide border cursor-pointer transition-all duration-300 ${
                      categoryFilter === btn.category
                        ? 'bg-earth-brown text-cream-light border-earth-brown shadow-md'
                        : 'bg-white text-earth-brown border-cream hover:border-honey-gold hover:bg-cream-light/35'
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* Conditional Product Grid / Empty State */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center" id="products-catalog-grid">
                  {filteredProducts.map((product) => {
                    const cartItem = cart.find((item) => item.product.id === product.id);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        onRemoveFromCart={handleRemoveFromCart}
                        cartQuantity={cartItem?.quantity || 0}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={() => handleToggleWishlist(product.id)}
                        onCompare={handleCompareProduct}
                      />
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center space-y-4 max-w-sm mx-auto" id="empty-search-results">
                  <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto text-earth-brown/40">
                    <Search className="w-8 h-8 text-honey-gold" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-base font-bold text-earth-brown">No items matched your search</h3>
                    <p className="text-xs text-earth-brown/60 leading-relaxed font-normal">
                      Try checking your spelling, looking for general ingredients, or resetting filters query.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                    }}
                    className="px-5 py-2.5 bg-earth-brown text-cream-light hover:bg-honey-gold hover:text-earth-brown text-xs font-bold rounded-xl transition-all cursor-pointer shadow"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}

              {/* Sourcing Guarantee Footer banner */}
              <div className="mt-14 p-6 rounded-2xl bg-white dark:bg-[#1C120C] border border-cream/50 dark:border-[#3E2A1C]/50 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-left shadow-xs font-sans">
                <span className="text-3xl">🍯</span>
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-[#6B4423] dark:text-honey-gold leading-snug">
                    {language === 'am' ? 'ለጅምላ ግዢ የተለየ መጠን ይፈልጋሉ?' : 'Cannot find your desired wholesale honey bulk portion size?'}
                  </h4>
                  <p className="text-[11px] text-earth-brown/70 dark:text-[#FAF5EA]/70 leading-relaxed font-normal">
                    {language === 'am'
                      ? 'ወደ ውጭ ለመላክ ወይም ለሰርግና ለተለያዩ በዓላት በጅምላ Gojjam ነጭ ማር ወይም የከተማው ምርጥ የሸኖ የቅመም ቅቤ በጣሳዎች በከፍተኛ መጠን መውሰድ ከፈለጉ በስልክ ቁጥራችን በመደወል ማዘዝ ይችላሉ። ልዩ ቅናሾች አሉን።'
                      : 'If you seek jerry-cans (20kg+) of Gojjam White Honey or traditional Sheno ghee wholesale containers for holidays, please call our dispatch coordinates immediately. We offer major shipping breaks.'}
                  </p>
                </div>
              </div>

            </section>

            {/* Why Tishal & Promises */}
            <StoryAndValues />

            {/* Heritage extraction and clarification Step Stepper */}
            <HeritageProcess />

            {/* Testimonials Review Slider / grid with input posting form */}
            <CustomerReviews 
              testimonials={testimonials}
              onAddTestimonial={handleAddTestimonial}
            />

          </main>
        </>
      )}

      {/* Page Footer Contacts and links */}
      <Footer onNavigate={scrollToSection} orders={orders} onOpenAdminSecret={() => setIsAdminOpen(true)} />

      {/* Admin Portal Secure Console Modal wrapper */}
      {isAdminOpen && (
        <AdminPortal
          products={productsList}
          setProducts={setProductsList}
          orders={orders}
          setOrders={setOrders}
          onClosePortal={() => setIsAdminOpen(false)}
        />
      )}

      {/* Cart Drawer sliding overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onDeleteItem={handleDeleteItem}
        onCheckout={handleOpenCheckout}
      />

      {/* Checkout receipt & payments modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        subtotal={billingSummary.subtotal}
        deliveryFee={billingSummary.deliveryFee}
        total={billingSummary.total}
        onPlaceOrder={handlePlaceOrder}
        onClearCart={handleClearCart}
      />

      {/* Wishlist Sidebar panels drawer overlay */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        products={productsList}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        cart={cart}
      />

      {/* My Orders Sidebar Drawer view overlay */}
      <MyOrdersDrawer
        isOpen={isMyOrdersOpen}
        onClose={() => setIsMyOrdersOpen(false)}
        orders={orders}
      />

      {/* Floating Help support WhatsApp widget */}
      <WhatsappSupport />

      {/* Product Spec Side-by-Side Comparison Modal */}
      <CompareProductsModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        allProducts={productsList}
        initialProductAId={compareProductAId}
        initialProductBId={compareProductBId}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        cart={cart}
      />

    </div>
  );
}
