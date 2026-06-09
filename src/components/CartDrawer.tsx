import React, { useState } from 'react';
import { X, Trash2, ShoppingCart, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (p: Product) => void;
  onDeleteItem: (pId: string) => void;
  onCheckout: (subtotal: number, deliveryFee: number, total: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onDeleteItem,
  onCheckout
}) => {
  const [deliveryRegion, setDeliveryRegion] = useState<'addis' | 'bishoftu' | 'adama'>('addis');

  if (!isOpen) return null;

  const getDeliveryFee = () => {
    switch (deliveryRegion) {
      case 'bishoftu': return 350;
      case 'adama': return 500;
      case 'addis':
      default:
        return 150; // standard flat rate in Addis Ababa
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? getDeliveryFee() : 0;
  const total = subtotal + deliveryFee;

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end">
      {/* Drawer Body Panel */}
      <div 
        id="cart-drawer-container"
        className="w-full max-w-md bg-[#FAF5EA] h-full shadow-2xl flex flex-col justify-between border-l border-cream animate-slide-in relative"
      >
        {/* Header bar */}
        <div className="flex justify-between items-center px-6 py-5 bg-earth-brown text-cream-light border-b border-cream/20">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-honey-gold" />
            <h2 className="font-serif text-lg font-bold">Your Harvesting Basket</h2>
            <span className="font-mono text-xs bg-leaf-green text-white px-2 py-0.5 rounded-full font-bold">
              {cartItemsCount}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-cream transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list or Empty state */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4" id="empty-cart-view">
              <div className="w-20 h-20 bg-cream/50 rounded-full flex items-center justify-center text-earth-brown/40">
                <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-base font-bold text-earth-brown">Your Basket is Empty</h3>
                <p className="text-xs text-earth-brown/60 max-w-[240px] leading-relaxed">
                  Browse Tishal honey collections or premium clarify spiced butters to top your table!
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-earth-brown text-cream-light hover:bg-honey-gold hover:text-earth-brown rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Browse Our Shop Catalogs
              </button>
            </div>
          ) : (
            <div className="space-y-4" id="cart-items-list">
              {cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="bg-white p-4 rounded-2xl border border-cream/50 shadow-xs flex gap-4 items-center justify-between"
                  id={`cart-item-${item.product.id}`}
                >
                  {/* Item Image */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-xl object-cover bg-cream-light flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  {/* Item Details */}
                  <div className="flex-grow space-y-1">
                    <h4 className="font-serif text-[13px] font-black text-earth-brown line-clamp-1">
                      {item.product.name}
                    </h4>
                    <span className="text-[10px] text-earth-brown/50 uppercase font-black tracking-widest leading-none">
                      {item.product.pricePerUnit}
                    </span>
                    <div className="flex items-center mt-1">
                      <span className="font-mono text-xs font-bold text-earth-brown/80">{item.product.price} ETB</span>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex flex-col items-end gap-2 pr-1">
                    <button
                      onClick={() => onDeleteItem(item.product.id)}
                      className="text-earth-brown/40 hover:text-red-600 transition-colors p-1"
                      title="Remove product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center bg-cream-light/60 rounded-lg p-0.5 border border-cream">
                      <button
                        onClick={() => onRemoveFromCart(item.product)}
                        className="w-5 h-5 rounded bg-white text-earth-brown font-extrabold text-[10px] sm:text-xs flex items-center justify-center hover:bg-cream cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-2 text-[11px] sm:text-xs font-black text-earth-brown font-mono text-center min-w-[14px]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onAddToCart(item.product)}
                        className="w-5 h-5 rounded bg-white text-earth-brown font-extrabold text-[10px] sm:text-xs flex items-center justify-center hover:bg-cream cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic delivery inputs & Invoice calculations */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-cream space-y-4 shadow-lg">
            
            {/* Delivery Sizer dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-black text-[#6B4423]/70 uppercase tracking-widest block">Choose Delivery Region</label>
              <div className="grid grid-cols-3 gap-2 mt-1">
                {(['addis', 'bishoftu', 'adama'] as const).map((region) => (
                  <button
                    key={region}
                    onClick={() => setDeliveryRegion(region)}
                    className={`py-1.5 px-2 text-[10px] font-bold border rounded-lg transition-all capitalize cursor-pointer ${
                      deliveryRegion === region 
                        ? 'bg-earth-brown text-cream-light border-earth-brown' 
                        : 'bg-[#FAF5EA]/50 text-earth-brown border-cream hover:border-honey-gold'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculations Checklist */}
            <div className="space-y-2 border-t border-cream/50 pt-3 text-xs">
              <div className="flex justify-between font-normal text-earth-brown/85">
                <span>Products Subtotal:</span>
                <span className="font-mono text-earth-brown">{subtotal} ETB</span>
              </div>
              <div className="flex justify-between font-normal text-earth-brown/85">
                <span>Shipping Fee ({deliveryRegion === 'addis' ? "Addis Ababa flat" : deliveryRegion}):</span>
                <span className="font-mono text-earth-brown">{deliveryFee} ETB</span>
              </div>
              <div className="flex justify-between font-black text-sm text-earth-brown border-t border-dashed border-cream/50 pt-2 pb-1">
                <span>Grand Total:</span>
                <span className="font-mono text-lg text-[#6B4423]">{total} ETB</span>
              </div>
            </div>

            {/* Checkout Processing Button */}
            <button
              onClick={() => onCheckout(subtotal, deliveryFee, total)}
              className="w-full py-4 bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown rounded-xl font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95"
              id="cart-checkout-proceed-btn"
            >
              <span>Secure Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <p className="text-[10px] text-center text-earth-brown/55 leading-normal mt-1 font-normal">
              Digital payment verification required prior to parcel dispatching.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
