import React, { useState, useEffect } from 'react';
import { X, Search, ClipboardList, Package, Truck, CheckCircle2, AlertTriangle, ChevronDown, ChevronUp, Phone, Clock, Landmark } from 'lucide-react';
import { Order, Product } from '../types';

interface MyOrdersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const MyOrdersDrawer: React.FC<MyOrdersDrawerProps> = ({
  isOpen,
  onClose,
  orders
}) => {
  const [phoneNumber, setPhoneNumber] = useState(() => {
    try {
      return localStorage.getItem('tishal_lookup_phone') || '';
    } catch {
      return '';
    }
  });
  const [searchQuery, setSearchQuery] = useState(phoneNumber);
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(!!phoneNumber);
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>({});

  // Automatically search on drawer mount if a phone number was already saved
  useEffect(() => {
    if (isOpen && phoneNumber) {
      setSearchQuery(phoneNumber);
      setSearched(true);
    }
  }, [isOpen, phoneNumber]);

  if (!isOpen) return null;

  // Normalize phone number for robust searching
  const normalizePhone = (num: string) => {
    return num.replace(/[^0-9+]/g, '');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate minor delay to emulate checking logistical systems cleanly
    setTimeout(() => {
      setIsSearching(false);
      setSearched(true);
      try {
        localStorage.setItem('tishal_lookup_phone', searchQuery.trim());
      } catch (err) {
        console.error(err);
      }
    }, 600);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearched(false);
    try {
      localStorage.removeItem('tishal_lookup_phone');
    } catch (err) {
      console.error(err);
    }
  };

  // Filter orders matching phone number or alternative phone
  const searchPattern = normalizePhone(searchQuery);
  const matchedOrders = searched && searchPattern
    ? orders.filter(o => {
        const primary = normalizePhone(o.phone);
        const alternative = o.alternativePhone ? normalizePhone(o.alternativePhone) : '';
        return primary.includes(searchPattern) || 
               searchPattern.includes(primary) ||
               (alternative && (alternative.includes(searchPattern) || searchPattern.includes(alternative)));
      })
    : [];

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  const getStatusDetails = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return {
          label: 'Delivered',
          colorClass: 'bg-green-500/10 text-green-700 border-green-200/50',
          dotColor: 'bg-green-500',
          desc: 'Your highland treasures have successfully arrived at your table!',
          icon: <CheckCircle2 className="w-5 h-5 text-green-600" />
        };
      case 'confirmed':
        return {
          label: 'In Transit',
          colorClass: 'bg-blue-500/10 text-blue-700 border-blue-200/50',
          dotColor: 'bg-blue-500',
          desc: 'Dispatched from Addis Ababa facility. Currently on its way to your neighborhood.',
          icon: <Truck className="w-5 h-5 text-blue-600" />
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          colorClass: 'bg-red-500/10 text-red-700 border-red-200/50',
          dotColor: 'bg-red-500',
          desc: 'This order was cancelled or closed. Contact support if you have questions.',
          icon: <AlertTriangle className="w-5 h-5 text-red-600" />
        };
      case 'pending':
      default:
        return {
          label: 'Processing',
          colorClass: 'bg-amber-500/10 text-amber-700 border-amber-200/50',
          dotColor: 'bg-amber-500',
          desc: 'Our staff are packaging your premium honey/butter containers with care.',
          icon: <Clock className="w-5 h-5 text-amber-600" />
        };
    }
  };

  return (
    <div 
      id="my-orders-backdrop" 
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Side Panel Drawer */}
      <div 
        id="my-orders-drawer-container"
        className="w-full max-w-lg bg-[#FAF5EA] h-full shadow-2xl flex flex-col justify-between border-l border-cream animate-slide-in relative"
      >
        {/* Header bar */}
        <div className="flex justify-between items-center px-6 py-5 bg-earth-brown text-cream-light border-b border-cream/20">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-honey-gold" />
            <h2 className="font-serif text-lg font-bold">Track My Orders</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-cream transition-colors cursor-pointer"
            title="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Panel Header */}
        <div className="p-6 bg-white border-b border-cream/30 space-y-4 shadow-xs">
          <h3 className="font-serif text-[13px] font-extrabold text-earth-brown uppercase tracking-wider">
            Logistical Order Lookup
          </h3>
          <p className="text-xs text-earth-brown/60 leading-relaxed font-normal">
            Enter the phone number associated with your Tishal deliveries to retrieve real-time parcel tracking history.
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 items-center">
            <div className="relative flex-1 flex items-center bg-cream-light border border-cream rounded-xl p-2.5 focus-within:border-honey-gold/60 focus-within:ring-1 focus-within:ring-honey-gold/20 transition-all duration-300">
              <Phone className="w-4 h-4 text-earth-brown/40 shrink-0 mr-2.5" />
              <input
                type="text"
                required
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. 0912345678"
                className="w-full bg-transparent text-earth-brown text-xs font-semibold focus:outline-none placeholder:text-earth-brown/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="p-1 rounded-full text-earth-brown/30 hover:text-earth-brown/80 hover:bg-cream/50 transition-colors"
                  title="Clear phone search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="bg-earth-brown hover:bg-honey-gold text-cream-light hover:text-earth-brown text-xs font-bold px-4.5 py-3 rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md shadow-earth-brown/10 active:scale-95 disabled:opacity-50"
            >
              {isSearching ? 'Checking...' : 'Find Orders'}
            </button>
          </form>
        </div>

        {/* Drawer Scroller Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {isSearching ? (
            <div className="h-44 flex flex-col items-center justify-center space-y-3" id="orders-loading-state">
              <div className="w-8 h-8 rounded-full border-2 border-honey-gold border-t-transparent animate-spin" />
              <p className="text-xs text-earth-brown/50 font-medium font-mono">
                Searching harvest databases...
              </p>
            </div>
          ) : !searched ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4" id="orders-prompt-state">
              <div className="w-16 h-16 bg-cream/40 rounded-full flex items-center justify-center text-honey-gold">
                <Package className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-sm font-bold text-earth-brown">No Query Conducted</h4>
                <p className="text-xs text-earth-brown/50 max-w-xs leading-relaxed mx-auto">
                  Provide your phone number above to access package logs, courier details, and fulfillment statuses.
                </p>
              </div>
            </div>
          ) : matchedOrders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4" id="orders-empty-state">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-sm font-bold text-earth-brown">No Active Deliveries Found</h4>
                <p className="text-xs text-earth-brown/50 max-w-xs leading-relaxed mx-auto">
                  We could not locate any orders linked with "<span className="font-mono text-earth-brown font-semibold">{searchQuery}</span>".
                </p>
                <p className="text-[10px] text-earth-brown/40 leading-relaxed max-w-xs mx-auto pt-1">
                  If you ordered recently, our staff may be logging it soon, or it was associated with an alternative number.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5" id="orders-ledger-list">
              <div className="flex items-center justify-between text-[11px] font-bold text-earth-brown/40 uppercase tracking-widest pb-1">
                <span>Orders Registry Log</span>
                <span>{matchedOrders.length} Logged Record(s)</span>
              </div>

              {matchedOrders.map((order) => {
                const isExpanded = !!expandedOrders[order.id];
                const statusInfo = getStatusDetails(order.status);
                
                return (
                  <div 
                    key={order.id}
                    className="bg-white rounded-2xl border border-cream shadow-xs overflow-hidden flex flex-col transition-all duration-300"
                    id={`tracked-order-${order.id}`}
                  >
                    {/* Order Primary Row */}
                    <div 
                      onClick={() => toggleOrderExpand(order.id)}
                      className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-cream-light/40 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-black text-earth-brown hover:text-honey-gold">
                            {order.id}
                          </span>
                          <span className="text-[10px] text-earth-brown/40">•</span>
                          <span className="text-[10px] text-earth-brown/50 font-mono">
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <p className="text-[11px] text-earth-brown font-semibold leading-none">
                          {order.fullName}
                        </p>
                      </div>

                      {/* Status + Accordion Arrow */}
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${statusInfo.colorClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotColor}`} />
                          <span>{statusInfo.label}</span>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-earth-brown/40" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-earth-brown/40" />
                        )}
                      </div>
                    </div>

                    {/* Order Details Body */}
                    {isExpanded && (
                      <div className="px-5 pb-5 border-t border-cream-light space-y-4 bg-cream-light/10 pt-4 animate-fade-in text-xs">
                        {/* Status Alert Banner */}
                        <div className="flex flex-col gap-3 bg-[#FAF5EA] p-4 rounded-xl border border-cream text-earth-brown">
                          <div className="flex items-start gap-3">
                            <div className="shrink-0 mt-0.5">{statusInfo.icon}</div>
                            <div className="space-y-0.5">
                              <h5 className="font-bold text-xs text-earth-brown">Fulfillment Status Note</h5>
                              <p className="text-[11px] text-earth-brown/70 leading-relaxed">
                                {statusInfo.desc}
                              </p>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              onClose();
                              window.location.hash = `#track-order?id=${order.id}`;
                            }}
                            className="w-full mt-2 py-2 bg-white hover:bg-honey-gold/10 border border-cream hover:border-honey-gold text-[11px] font-bold text-earth-brown rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                            title="Open standalone step-by-step progress tracking page"
                          >
                            <span>🔎 Launch Step-by-Step Highland Journey Tracker</span>
                          </button>
                        </div>

                        {/* Order Items Table */}
                        <div className="space-y-2">
                          <h6 className="text-[10px] uppercase font-bold text-earth-brown/40 tracking-wider">
                            Order Contents ({order.items.reduce((sum, i) => sum + i.quantity, 0)} Items)
                          </h6>
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div 
                                key={idx}
                                className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-cream/50"
                              >
                                <div className="min-w-0 pr-3">
                                  <p className="font-bold text-xs text-earth-brown truncate">
                                    {item.product.name}
                                  </p>
                                  <span className="text-[10px] text-earth-brown/50 font-mono">
                                    {item.quantity} x {item.product.price} ETB
                                  </span>
                                </div>
                                <span className="font-mono text-xs font-bold text-earth-brown whitespace-nowrap">
                                  {item.quantity * item.product.price} ETB
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Dispatch & Logistical Coordinates */}
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <div className="bg-white p-3 rounded-xl border border-cream/50 space-y-1">
                            <span className="text-[9px] uppercase font-bold text-earth-brown/40 tracking-wider block">
                              Delivery Location
                            </span>
                            <p className="font-bold text-[11px] text-earth-brown line-clamp-1 leading-tight">
                              {order.city}
                            </p>
                            <p className="text-[10px] text-[#6B4423]/70 line-clamp-1" title={order.deliveryAddress}>
                              {order.deliveryAddress}
                            </p>
                          </div>

                          <div className="bg-white p-3 rounded-xl border border-cream/50 space-y-1">
                            <span className="text-[9px] uppercase font-bold text-earth-brown/40 tracking-wider block">
                              Payment Method
                            </span>
                            <div className="flex items-center gap-1">
                              <Landmark className="w-3.5 h-3.5 text-honey-gold shrink-0" />
                              <p className="font-bold text-[11px] text-earth-brown leading-tight">
                                {order.paymentMethod === 'telebirr' ? 'Telebirr Wallet' :
                                 order.paymentMethod === 'cbe-birr' ? 'CBE Birr' : 'Cash on Delivery'}
                              </p>
                            </div>
                            {order.paymentTransactionId ? (
                              <p className="text-[10px] text-[#6B4423]/70 font-mono truncate">
                                TxID: {order.paymentTransactionId}
                              </p>
                            ) : (
                              <p className="text-[10px] text-earth-brown/40 italic">Pending Transfer</p>
                            )}
                          </div>
                        </div>

                        {/* Financial Registry summary */}
                        <div className="border-t border-cream/40 pt-3 flex justify-between items-baseline">
                          <span className="text-[10px] uppercase font-bold text-earth-brown/40 tracking-wider">
                            Total Ledger Balance
                          </span>
                          <span className="font-mono text-[14px] font-black text-earth-brown">
                            {order.totalAmount} ETB
                          </span>
                        </div>

                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Support helper footnotes */}
        <div className="p-6 bg-white border-t border-cream space-y-3 shadow-lg text-center shrink-0">
          <p className="text-[10px] text-earth-brown/50 leading-relaxed max-w-sm mx-auto">
            Urgent updates? Reach our Addis Ababa highlands courier helpline directly at <a href="tel:0913005347" className="font-mono underline text-honey-gold font-bold hover:text-earth-brown transition-colors">0913005347</a>.
          </p>
        </div>

      </div>
    </div>
  );
};
