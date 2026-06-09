import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ArrowLeftRight, 
  Star, 
  ShoppingBag, 
  MapPin, 
  CheckCircle2, 
  Maximize2, 
  Sparkles, 
  Clock, 
  Info,
  Scale
} from 'lucide-react';
import { Product, CartItem } from '../types';

interface CompareProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
  initialProductAId?: string;
  initialProductBId?: string;
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (p: Product) => void;
  cart: CartItem[];
}

export const CompareProductsModal: React.FC<CompareProductsModalProps> = ({
  isOpen,
  onClose,
  allProducts,
  initialProductAId,
  initialProductBId,
  onAddToCart,
  onRemoveFromCart,
  cart,
}) => {
  const [productAId, setProductAId] = useState<string>('');
  const [productBId, setProductBId] = useState<string>('');

  // Sychronize initial choices when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialProductAId) {
        setProductAId(initialProductAId);
      } else if (allProducts.length > 0) {
        setProductAId(allProducts[0].id);
      }

      if (initialProductBId) {
        setProductBId(initialProductBId);
      } else if (allProducts.length > 1) {
        // Choose a different default product for Slot B if possible
        const secondProd = allProducts.find(p => p.id !== (initialProductAId || allProducts[0].id));
        setProductBId(secondProd ? secondProd.id : allProducts[0].id);
      }
    }
  }, [isOpen, initialProductAId, initialProductBId, allProducts]);

  if (!isOpen) return null;

  const productA = allProducts.find(p => p.id === productAId);
  const productB = allProducts.find(p => p.id === productBId);

  const getCartQuantity = (product?: Product) => {
    if (!product) return 0;
    const item = cart.find(i => i.product.id === product.id);
    return item ? item.quantity : 0;
  };

  // Safe backdrop close
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={handleBackdropClick}
        id="product-comparison-modal-backdrop"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="bg-[#FAF5EA] max-w-4xl w-full rounded-3xl overflow-hidden border border-cream shadow-2xl flex flex-col max-h-[90vh]"
          id="product-comparison-modal-container"
        >
          {/* Header Block with traditional Tibeb touches */}
          <div className="bg-[#6B4423] text-cream-light py-5 px-6 relative flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-honey-gold/25 flex items-center justify-center text-honey-gold">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-extrabold tracking-tight">highland Spec Comparator</h2>
                <p className="text-[11px] text-cream/70 font-normal">Side-by-side nutritional and harvest profiling</p>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-cream transition-colors cursor-pointer"
              title="Close modal"
              id="compare-modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable specs container */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-grow">
            
            {/* STAGE 1: Side-By-Side Dropdown selection headers */}
            <div className="grid grid-cols-2 gap-4" id="compare-product-selectors">
              {/* Slot A selector column */}
              <div className="space-y-1.5">
                <label className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-earth-brown/50 block">
                  Product Specimen A
                </label>
                <div className="relative">
                  <select
                    value={productAId}
                    onChange={(e) => setProductAId(e.target.value)}
                    className="w-full bg-white border border-cream rounded-xl px-3 py-2.5 text-xs font-serif font-black text-earth-brown focus:outline-none focus:ring-1 focus:ring-honey-gold focus:border-honey-gold cursor-pointer shadow-xs"
                    id="compare-product-select-a"
                  >
                    <option value="" disabled>-- Pick Product --</option>
                    {allProducts.map(p => (
                      <option key={p.id} value={p.id} disabled={p.id === productBId}>
                        {p.category === 'honey' ? '🍯' : p.category === 'butter' ? '🧈' : '🎁'} {p.name} ({p.origin})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Slot B selector column */}
              <div className="space-y-1.5">
                <label className="text-[10px] sm:text-xs uppercase font-extrabold tracking-wider text-earth-brown/50 block">
                  Product Specimen B
                </label>
                <div className="relative">
                  <select
                    value={productBId}
                    onChange={(e) => setProductBId(e.target.value)}
                    className="w-full bg-white border border-cream rounded-xl px-3 py-2.5 text-xs font-serif font-black text-earth-brown focus:outline-none focus:ring-1 focus:ring-honey-gold focus:border-honey-gold cursor-pointer shadow-xs"
                    id="compare-product-select-b"
                  >
                    <option value="" disabled>-- Pick Product --</option>
                    {allProducts.map(p => (
                      <option key={p.id} value={p.id} disabled={p.id === productAId}>
                        {p.category === 'honey' ? '🍯' : p.category === 'butter' ? '🧈' : '🎁'} {p.name} ({p.origin})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* STAGE 2: Core Matrix display */}
            <div className="bg-white border border-cream rounded-2xl overflow-hidden divide-y divide-cream/40 shadow-xs" id="compare-matrix-table">
              
              {/* row: Visual Cards */}
              <div className="grid grid-cols-2 divide-x divide-cream/40">
                {/* Column A Card preview */}
                <div className="p-4 flex flex-col justify-between space-y-3 bg-[#FAF5EA]/10">
                  {productA ? (
                    <>
                      <div className="aspect-video w-full rounded-xl overflow-hidden border border-cream/50 bg-[#FAF5EA]">
                        <img 
                          src={productA.image} 
                          alt={productA.name} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        {productA.popular && (
                          <span className="inline-flex items-center gap-1 bg-honey-gold text-earth-brown text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full mb-1">
                            <Sparkles className="w-2 h-2 fill-current" />
                            Best Seller
                          </span>
                        )}
                        <h3 className="font-serif text-sm sm:text-base font-extrabold text-earth-brown tracking-tight leading-tight">
                          {productA.name}
                        </h3>
                        <span className="text-[10px] font-extrabold uppercase text-leaf-green tracking-widest">{productA.category}</span>
                      </div>
                    </>
                  ) : (
                    <div className="py-12 text-center text-xs text-earth-brown/40 italic">Please select specimen A</div>
                  )}
                </div>

                {/* Column B Card preview */}
                <div className="p-4 flex flex-col justify-between space-y-3 bg-[#FAF5EA]/10">
                  {productB ? (
                    <>
                      <div className="aspect-video w-full rounded-xl overflow-hidden border border-cream/50 bg-[#FAF5EA]">
                        <img 
                          src={productB.image} 
                          alt={productB.name} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        {productB.popular && (
                          <span className="inline-flex items-center gap-1 bg-honey-gold text-earth-brown text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full mb-1">
                            <Sparkles className="w-2 h-2 fill-current" />
                            Best Seller
                          </span>
                        )}
                        <h3 className="font-serif text-sm sm:text-base font-extrabold text-earth-brown tracking-tight leading-tight">
                          {productB.name}
                        </h3>
                        <span className="text-[10px] font-extrabold uppercase text-leaf-green tracking-widest">{productB.category}</span>
                      </div>
                    </>
                  ) : (
                    <div className="py-12 text-center text-xs text-earth-brown/40 italic">Please select specimen B</div>
                  )}
                </div>
              </div>

              {/* row: Highland Origin */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-honey-gold shrink-0" />
                  <span>Harvesting Region & Altitude</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40">
                  <div className="p-4 text-xs font-semibold text-earth-brown flex items-center gap-2">
                    <span className="text-sm">📍</span>
                    <span>{productA?.origin || 'N/A'}</span>
                  </div>
                  <div className="p-4 text-xs font-semibold text-earth-brown flex items-center gap-2">
                    <span className="text-sm">📍</span>
                    <span>{productB?.origin || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* row: Price & Packaging units */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <Scale className="w-3 h-3 text-honey-gold shrink-0" />
                  <span>Portion Pricing & Container Volume</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40 text-xs">
                  {/* Product A price */}
                  <div className="p-4 space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-base font-black text-[#6B4423]">{productA?.price || '0'}</span>
                      <span className="text-[10px] font-bold text-honey-gold uppercase">ETB</span>
                    </div>
                    <span className="text-[10px] text-earth-brown/50 font-medium block">
                      Per {productA?.pricePerUnit || 'piece'}
                    </span>
                  </div>

                  {/* Product B price */}
                  <div className="p-4 space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-base font-black text-[#6B4423]">{productB?.price || '0'}</span>
                      <span className="text-[10px] font-bold text-honey-gold uppercase">ETB</span>
                    </div>
                    <span className="text-[10px] text-earth-brown/50 font-medium block">
                      Per {productB?.pricePerUnit || 'piece'}
                    </span>
                  </div>
                </div>
              </div>

              {/* row: Sensory profile notes */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <Info className="w-3 h-3 text-honey-gold shrink-0" />
                  <span>Aroma & Flavor Sensation Profile</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40 text-xs text-earth-brown/80 leading-relaxed">
                  <div className="p-4 font-normal">
                    {productA?.description || 'N/A'}
                  </div>
                  <div className="p-4 font-normal">
                    {productB?.description || 'N/A'}
                  </div>
                </div>
              </div>

              {/* row: Key Health Benefits */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#6E8B3D] shrink-0" />
                  <span>Harvest Benefits & Properties</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40 text-[11px] text-earth-brown/80">
                  {/* Product A benefits */}
                  <div className="p-4">
                    {productA ? (
                      <ul className="space-y-1.5">
                        {productA.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-leaf-green shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-earth-brown/35 italic">No specimen A loaded</span>
                    )}
                  </div>

                  {/* Product B benefits */}
                  <div className="p-4">
                    {productB ? (
                      <ul className="space-y-1.5">
                        {productB.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-leaf-green shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-earth-brown/35 italic">No specimen B loaded</span>
                    )}
                  </div>
                </div>
              </div>

              {/* row: Integrity rating */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <Star className="w-3 h-3 text-honey-gold shrink-0" />
                  <span>Customer Grade Rating</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40 text-xs">
                  {/* Product A rating */}
                  <div className="p-4 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          className={`w-3.5 h-3.5 shrink-0 ${
                            productA && s <= Math.round(productA.rating) 
                              ? 'fill-honey-gold stroke-none text-honey-gold' 
                              : 'text-cream'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono font-bold text-earth-brown">{productA?.rating || '0'}</span>
                    <span className="text-earth-brown/40 text-[10px]">({productA?.reviewsCount || 0} reviews)</span>
                  </div>

                  {/* Product B rating */}
                  <div className="p-4 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star 
                          key={s} 
                          className={`w-3.5 h-3.5 shrink-0 ${
                            productB && s <= Math.round(productB.rating) 
                              ? 'fill-honey-gold stroke-none text-honey-gold' 
                              : 'text-cream'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono font-bold text-earth-brown">{productB?.rating || '0'}</span>
                    <span className="text-earth-brown/40 text-[10px]">({productB?.reviewsCount || 0} reviews)</span>
                  </div>
                </div>
              </div>

              {/* row: Availability stock */}
              <div>
                <div className="bg-cream-light/35 py-1 px-4 text-[9px] uppercase tracking-widest font-black text-earth-brown/45 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-honey-gold shrink-0" />
                  <span>Dispatch Fulfillment Speed</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-cream/40 text-[11px] text-earth-brown">
                  <div className="p-4 flex items-center gap-2">
                    {productA && productA.stock > 0 ? (
                      <span className="text-[#6E8B3D] font-bold">● High Harvest Stock ({productA.stock} units)</span>
                    ) : (
                      <span className="text-red-700 font-bold">● Restocking in progress</span>
                    )}
                  </div>
                  <div className="p-4 flex items-center gap-2">
                    {productB && productB.stock > 0 ? (
                      <span className="text-[#6E8B3D] font-bold">● High Harvest Stock ({productB.stock} units)</span>
                    ) : (
                      <span className="text-red-700 font-bold">● Restocking in progress</span>
                    )}
                  </div>
                </div>
              </div>

              {/* row: Add to cart buy button */}
              <div className="grid grid-cols-2 divide-x divide-cream/40 bg-cream-light/10">
                {/* Column A Add */}
                <div className="p-4 flex justify-center">
                  {productA && (
                    <div className="w-full max-w-[200px]" id={`compare-buy-slot-a-${productA.id}`}>
                      {getCartQuantity(productA) > 0 ? (
                        <div className="flex items-center justify-between bg-cream rounded-xl p-1 border border-earth-brown/10 w-full">
                          <button
                            onClick={() => onRemoveFromCart(productA)}
                            className="w-8 h-8 rounded-lg bg-white text-earth-brown font-bold text-xs flex items-center justify-center hover:bg-red-50 cursor-pointer shadow-sm active:scale-95 transition-all"
                            title="Decrease amount"
                          >
                            -
                          </button>
                          <span className="text-xs font-extrabold text-earth-brown font-mono">
                            {getCartQuantity(productA)} Packed
                          </span>
                          <button
                            onClick={() => onAddToCart(productA)}
                            className="w-8 h-8 rounded-lg bg-white text-earth-brown font-bold text-xs flex items-center justify-center hover:bg-green-50 cursor-pointer shadow-sm active:scale-95 transition-all"
                            title="Increase amount"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(productA)}
                          disabled={productA.stock === 0}
                          className="w-full py-2.5 rounded-xl bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown text-xs font-bold font-serif transition-colors shadow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Buy Specimen A</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Column B Add */}
                <div className="p-4 flex justify-center">
                  {productB && (
                    <div className="w-full max-w-[200px]" id={`compare-buy-slot-b-${productB.id}`}>
                      {getCartQuantity(productB) > 0 ? (
                        <div className="flex items-center justify-between bg-cream rounded-xl p-1 border border-earth-brown/10 w-full">
                          <button
                            onClick={() => onRemoveFromCart(productB)}
                            className="w-8 h-8 rounded-lg bg-white text-earth-brown font-bold text-xs flex items-center justify-center hover:bg-red-50 cursor-pointer shadow-sm active:scale-95 transition-all"
                            title="Decrease amount"
                          >
                            -
                          </button>
                          <span className="text-xs font-extrabold text-earth-brown font-mono">
                            {getCartQuantity(productB)} Packed
                          </span>
                          <button
                            onClick={() => onAddToCart(productB)}
                            className="w-8 h-8 rounded-lg bg-white text-earth-brown font-bold text-xs flex items-center justify-center hover:bg-green-50 cursor-pointer shadow-sm active:scale-95 transition-all"
                            title="Increase amount"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(productB)}
                          disabled={productB.stock === 0}
                          className="w-full py-2.5 rounded-xl bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown text-xs font-bold font-serif transition-colors shadow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Buy Specimen B</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Footnotes */}
          <div className="bg-[#FAF5EA] border-t border-cream py-3 px-6 text-center text-[10px] text-earth-brown/40">
            All comparison records are taken directly from the highlands field inspections. Hand-clarification and honey extraction methods vary slightly.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
