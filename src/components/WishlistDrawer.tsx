import React from 'react';
import { X, Heart, ShoppingCart, ShoppingBag, Eye, Trash2 } from 'lucide-react';
import { Product, CartItem } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: string[]; // array of product ids
  products: Product[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (p: Product) => void;
  cart: CartItem[];
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  products,
  onToggleWishlist,
  onAddToCart,
  cart
}) => {
  if (!isOpen) return null;

  // Filter products in wishlist
  const wishlistedItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div 
      id="wishlist-drawer-backdrop" 
      className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Drawer Body Panel */}
      <div 
        id="wishlist-drawer-container"
        className="w-full max-w-md bg-[#FAF5EA] h-full shadow-2xl flex flex-col justify-between border-l border-cream animate-slide-in relative"
      >
        {/* Header bar */}
        <div className="flex justify-between items-center px-6 py-5 bg-earth-brown text-cream-light border-b border-cream/20">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-honey-gold fill-honey-gold" />
            <h2 className="font-serif text-lg font-bold">Your Bookmarked Favorites</h2>
            <span className="font-mono text-xs bg-honey-gold text-earth-brown px-2 py-0.5 rounded-full font-bold">
              {wishlistedItems.length}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-cream transition-colors cursor-pointer"
            title="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list or Empty state */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {wishlistedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4" id="empty-wishlist-view">
              <div className="w-20 h-20 bg-cream/50 rounded-full flex items-center justify-center text-earth-brown/40">
                <Heart className="w-10 h-10 stroke-[1.5] text-[#E33E33]/65" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-base font-bold text-earth-brown">Wishlist is Empty</h3>
                <p className="text-xs text-earth-brown/60 max-w-[250px] leading-relaxed">
                  Keep track of premium white honey, organic forest honey, and clarified spiced butters by bookmarking them.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-earth-brown text-cream-light hover:bg-honey-gold hover:text-earth-brown rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Browse Shop Catalogs
              </button>
            </div>
          ) : (
            <div className="space-y-4" id="wishlist-items-list">
              {wishlistedItems.map((product) => {
                const isInCart = cart.some((item) => item.product.id === product.id);
                return (
                  <div 
                    key={product.id}
                    className="bg-white p-4 rounded-2xl border border-cream/50 shadow-xs flex gap-4 items-center justify-between group"
                    id={`wishlist-item-${product.id}`}
                  >
                    {/* Item Image */}
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-cream-light flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {!product.active && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-[8px] font-black text-white px-1">INACTIVE</span>
                        </div>
                      )}
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[#6E8B3D]">
                          {product.category}
                        </span>
                        <span className="text-[9px] text-earth-brown/50">📍 {product.origin}</span>
                      </div>
                      <h4 className="font-serif text-xs sm:text-[13px] font-black text-earth-brown line-clamp-1">
                        {product.name}
                      </h4>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-xs font-bold text-earth-brown">{product.price} ETB</span>
                        <span className="text-[10px] text-earth-brown/50">{product.pricePerUnit}</span>
                      </div>
                    </div>

                    {/* Quick Add and Clear Buttons */}
                    <div className="flex flex-col items-end gap-2 pr-1 flex-shrink-0">
                      <button
                        onClick={() => onToggleWishlist(product.id)}
                        className="text-earth-brown/40 hover:text-[#E33E33] hover:bg-red-50 p-1.5 rounded-lg transition-all"
                        title="Remove from favorites"
                        id={`wishlist-remove-btn-${product.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 text-[#E33E33]/80" />
                      </button>

                      <button
                        onClick={() => {
                          onAddToCart(product);
                        }}
                        disabled={product.stock === 0}
                        className={`px-3 py-1.5 rounded-lg font-bold text-[10px] sm:text-xs transition-all flex items-center gap-1 cursor-pointer active:scale-95 ${
                          isInCart
                            ? 'bg-leaf-green text-white cursor-default'
                            : 'bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown'
                        }`}
                        id={`wishlist-add-to-cart-${product.id}`}
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>{isInCart ? 'In Basket' : 'Add to Cart'}</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Info Footnote */}
        {wishlistedItems.length > 0 && (
          <div className="p-6 bg-white border-t border-cream space-y-4 shadow-lg text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-earth-brown/70">
              <Heart className="w-4 h-4 text-[#E33E33] fill-[#E33E33]" />
              <span>You have {wishlistedItems.length} bookmarked products</span>
            </div>
            <p className="text-[10px] text-earth-brown/50 leading-relaxed max-w-xs mx-auto">
              Ready to purchase? Tap "Add to Cart" to compile in your Basket, or coordinate with us directly.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
