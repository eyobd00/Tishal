import React from 'react';
import { Star, ShoppingBag, Landmark, Sparkles, Check, CheckCircle2, Heart, Share2, ArrowLeftRight } from 'lucide-react';
import { Product } from '../types';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (p: Product) => void;
  cartQuantity: number;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onCompare: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onRemoveFromCart,
  cartQuantity,
  isWishlisted,
  onToggleWishlist,
  onCompare
}) => {
  const { toast } = useToast();
  const { t, translateProduct } = useLanguage();
  
  const lp = translateProduct(product);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const shareData = {
      title: `Tishal - ${lp.name}`,
      text: `Discover ${lp.name} at Tishal! Pure, organic ${product.category} premium goods from ${lp.origin}.`,
      url: `${window.location.origin}/#product-card-${product.id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast('🔗 Shared Successfully', `Thank you for sharing ${lp.name}!`, 'success');
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Error sharing product:', err);
          fallbackCopy(shareData.url);
        }
      }
    } else {
      fallbackCopy(shareData.url);
    }
  };

  const fallbackCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast('📋 Link Copied', `${lp.name} link copied to clipboard!`, 'success');
    } catch (err) {
      console.error('Failed to copy link:', err);
      toast('❌ Sharing Failed', 'Unable to copy product link.', 'error');
    }
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="bg-white dark:bg-[#1C120C] rounded-3xl border border-cream/50 dark:border-[#3E2A1C]/50 overflow-hidden shadow-sm hover:shadow-xl hover:border-honey-gold/30 hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
    >
      {/* Product Image Panel */}
      <div className="relative overflow-hidden group/img aspect-square bg-[#FAF5EA]/50 dark:bg-[#251811]/40">
        
        {/* Popular / Best Seller Badge */}
        {product.popular && (
          <div className="absolute top-4 left-4 z-10 bg-honey-gold text-earth-brown text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow">
            <Sparkles className="w-3 h-3 text-earth-brown fill-current" />
            <span>{t('prod.card.bestseller')}</span>
          </div>
        )}

        {/* Wishlist toggle button overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 shadow active:scale-90 cursor-pointer ${
            isWishlisted
              ? 'bg-[#E33E33] border-[#E33E33] text-white hover:bg-[#C22D23]'
              : 'bg-white/90 dark:bg-[#251811]/90 backdrop-blur-xs border-cream dark:border-[#3E2A1C] text-earth-brown/70 dark:text-[#FAF5EA]/80 hover:text-[#E33E33] hover:bg-white'
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          id={`wishlist-toggle-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Share button overlay */}
        <button
          onClick={handleShare}
          className="absolute top-[60px] right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center border border-cream dark:border-[#3E2A1C] bg-white/90 dark:bg-[#251811]/90 backdrop-blur-xs text-earth-brown/70 dark:text-[#FAF5EA]/80 hover:text-[#D4A017] hover:bg-white transition-all duration-300 shadow active:scale-90 cursor-pointer"
          title="Share Product"
          id={`share-btn-${product.id}`}
        >
          <Share2 className="w-4 h-4" />
        </button>

        {/* Compare button overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCompare(product);
          }}
          className="absolute top-[104px] right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center border border-cream dark:border-[#3E2A1C] bg-white/90 dark:bg-[#251811]/90 backdrop-blur-xs text-earth-brown/70 dark:text-[#FAF5EA]/80 hover:text-honey-gold hover:bg-white transition-all duration-300 shadow active:scale-90 cursor-pointer"
          title="Compare key specifications side-by-side"
          id={`compare-btn-${product.id}`}
        >
          <ArrowLeftRight className="w-4 h-4 text-honey-gold" />
        </button>

        {/* Origin Badge */}
        <div className="absolute bottom-3 left-3 z-10 bg-earth-brown/85 backdrop-blur-sm text-cream text-[10px] font-medium px-2.5 py-1 rounded-lg flex items-center gap-1.5">
          <span className="text-xs">📍</span>
          <span>{lp.origin}</span>
        </div>

        {/* High-fidelity Product Image */}
        <img
          src={product.image}
          alt={lp.name}
          className="w-full h-full object-cover group-hover/img:scale-105 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Soft overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-earth-brown/10 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Information */}
      <div className="p-5 sm:p-6 space-y-4 flex-grow flex flex-col justify-between">
        
        <div className="space-y-2">
          {/* Category & Rating Row */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-leaf-green">
              {product.category === 'honey' ? t('prod.filter.honey') : product.category === 'butter' ? t('prod.filter.butter') : t('prod.filter.gift')}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-honey-gold stroke-none text-honey-gold" />
              <span className="text-xs font-bold text-earth-brown dark:text-[#FAF5EA] font-mono">{product.rating}</span>
              <span className="text-[10px] text-earth-brown/50 dark:text-[#FAF5EA]/50">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif text-base sm:text-lg font-black text-earth-brown dark:text-[#FAF5EA] leading-tight tracking-tight">
            {lp.name}
          </h3>

          {/* Description */}
          <p className="text-[11px] sm:text-xs text-earth-brown/70 dark:text-[#FAF5EA]/70 line-clamp-2 leading-relaxed h-8">
            {lp.description}
          </p>

          {/* Benefits Bullet Marks */}
          <ul className="space-y-1.5 pt-2">
            {lp.benefits.slice(0, 2).map((benefit, i) => (
              <li key={i} className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-earth-brown/80 dark:text-[#FAF5EA]/85 font-normal font-sans">
                <CheckCircle2 className="w-3.5 h-3.5 text-leaf-green flex-shrink-0" />
                <span className="line-clamp-1">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Price & Cart Actions Row */}
        <div className="pt-4 border-t border-cream/40 dark:border-[#3E2A1C]/40 flex items-center justify-between gap-2 mt-auto">
          {/* Pricing display */}
          <div className="flex flex-col">
            <span className="text-[10px] text-earth-brown/50 dark:text-[#FAF5EA]/50 uppercase tracking-wider font-bold leading-none">{t('prod.card.priceLabel')}</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-mono text-base sm:text-lg font-black text-earth-brown dark:text-[#FAF5EA]">
                {product.price}
              </span>
              <span className="text-[10px] font-bold text-honey-gold uppercase">ETB</span>
            </div>
            <span className="text-[9px] text-earth-brown/60 dark:text-[#FAF5EA]/60 leading-tight font-sans">
              {lp.pricePerUnit}
            </span>
          </div>

          {/* Add / Adjust Buttons */}
          <div className="flex items-center" id={`cart-control-${product.id}`}>
            {cartQuantity > 0 ? (
              <div className="flex items-center bg-cream dark:bg-[#251811] rounded-xl p-1 border border-earth-brown/10 dark:border-[#3E2A1C]/50">
                <button
                  onClick={() => onRemoveFromCart(product)}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-[#35251B] text-earth-brown dark:text-[#FAF5EA] font-bold text-xs flex items-center justify-center hover:bg-red-50 dark:hover:bg-[#433023] cursor-pointer shadow-sm active:scale-95 transition-all"
                  title="Decrease amount"
                >
                  -
                </button>
                <span className="px-3 text-xs sm:text-sm font-extrabold text-earth-brown dark:text-[#FAF5EA] font-mono min-w-[20px] text-center">
                  {cartQuantity}
                </span>
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-[#35251B] text-earth-brown dark:text-[#FAF5EA] font-bold text-xs flex items-center justify-center hover:bg-green-50 dark:hover:bg-[#433023] cursor-pointer shadow-sm active:scale-95 transition-all"
                  title="Increase amount"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={() => onAddToCart(product)}
                disabled={product.stock === 0}
                className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-earth-brown text-cream-light hover:bg-honey-gold hover:text-earth-brown dark:bg-honey-gold dark:text-earth-brown dark:hover:bg-[#FAF5EA] font-bold text-xs tracking-wide flex items-center gap-2 transition-all duration-300 shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{product.stock === 0 ? t('prod.card.outOfStock') : t('prod.card.addToCart')}</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
