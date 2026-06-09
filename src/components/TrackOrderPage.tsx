import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Package, 
  Truck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Calendar, 
  MapPin, 
  Phone, 
  User, 
  Sparkles, 
  Copy, 
  ExternalLink,
  ShoppingBag,
  Landmark,
  ShieldCheck,
  Check
} from 'lucide-react';
import { Order, Product } from '../types';
import { useToast } from '../context/ToastContext';
import { TibebPattern } from './TibebPattern';

interface TrackOrderPageProps {
  orders: Order[];
  onBackToShop: () => void;
  products: Product[];
}

export const TrackOrderPage: React.FC<TrackOrderPageProps> = ({
  orders,
  onBackToShop,
  products
}) => {
  const { toast } = useToast();
  const [searchId, setSearchId] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Read order ID from URL hash if available (e.g., #track-order?id=TSH-12345)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('?id=')) {
        const urlParams = new URLSearchParams(hash.split('?')[1]);
        const idParam = urlParams.get('id');
        if (idParam) {
          const matched = orders.find(o => o.id.toLowerCase() === idParam.toLowerCase());
          if (matched) {
            setSelectedOrder(matched);
            setSearchId(matched.id);
          } else {
            // Check if there's any active orders in localStorage as backup
            try {
              const savedOrdersRaw = localStorage.getItem('tishal_orders');
              if (savedOrdersRaw) {
                const savedOrders: Order[] = JSON.parse(savedOrdersRaw);
                const matchedSaved = savedOrders.find(o => o.id.toLowerCase() === idParam.toLowerCase());
                if (matchedSaved) {
                  setSelectedOrder(matchedSaved);
                  setSearchId(matchedSaved.id);
                  return;
                }
              }
            } catch (e) {
              console.error(e);
            }
            toast('❌ Order Not Found', `No matching registry found for ID: ${idParam}`, 'error');
          }
        }
      } else {
        // If there's just a general hash and no ID, but we have a single order placed, default to it
        if (orders.length > 0 && !selectedOrder) {
          setSelectedOrder(orders[0]);
          setSearchId(orders[0].id);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [orders]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    const query = searchId.trim().toLowerCase();
    const found = orders.find(o => o.id.toLowerCase() === query || o.phone.includes(query));
    
    if (found) {
      setSelectedOrder(found);
      // Update the hash route parameters so it's bookmarkable/shareable
      window.location.hash = `track-order?id=${found.id}`;
      toast('🔍 Order Found', `Displaying shipment tracker details for ${found.id}`, 'success');
    } else {
      toast('⚠️ Record Not Found', 'No order matched that ID. Please check the typing or view Admin logs.', 'warning');
    }
  };

  const handleCopyLink = () => {
    if (!selectedOrder) return;
    const trackingUrl = `${window.location.origin}/#track-order?id=${selectedOrder.id}`;
    
    navigator.clipboard.writeText(trackingUrl)
      .then(() => {
        setCopiedLink(true);
        toast('📋 Tracking Link Copied', 'Share this deep link with others to view real-time package progress.', 'success');
        setTimeout(() => setCopiedLink(false), 3000);
      })
      .catch((err) => {
        console.error('Failed to copy', err);
        toast('❌ Failed to Copy', 'Please highlight the URL manually.', 'error');
      });
  };

  // Define tracking steps
  const steps = [
    { title: 'Confirmed', desc: 'Harvest reservation locked', icon: ShieldCheck },
    { title: 'Preparing', desc: 'Double-sealed packaging', icon: Package },
    { title: 'Shipped', desc: 'En route from Highlands', icon: Truck },
    { title: 'Out for Delivery', desc: 'Courier courier assigned', icon: MapPin },
    { title: 'Delivered', desc: 'Arrived at your table', icon: CheckCircle2 }
  ];

  // Helper to determine the current active index and progress percentage
  const getOrderProgressIndex = (status: Order['status']) => {
    switch (status) {
      case 'cancelled':
        return -1;
      case 'pending':
        return 1; // Confirmed & Preparing
      case 'confirmed':
        return 3; // Confirmed, Preparing, Shipped & Out for Delivery (In Transit)
      case 'delivered':
        return 4; // All completed
      default:
        return 0;
    }
  };

  const currentIndex = selectedOrder ? getOrderProgressIndex(selectedOrder.status) : 0;
  
  // Format dates elegantly
  const getFormattedDate = (dateStr: string, daysToAdd = 0) => {
    const d = new Date(dateStr);
    if (daysToAdd > 0) {
      d.setDate(d.getDate() + daysToAdd);
    }
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF5EA]/45 pb-24" id="track-order-page-root">
      
      {/* Visual Accent Headers */}
      <TibebPattern height={14} patternColor="multi" className="sticky top-0 left-0 z-40" />

      {/* Styled Top Bar / Minimal Sub-header */}
      <div className="bg-white border-b border-cream py-4 px-4 sm:px-6 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 justify-between items-center">
          <button
            onClick={onBackToShop}
            className="flex items-center gap-2 text-xs font-bold text-earth-brown hover:text-honey-gold transition-colors duration-300 cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Highlands Marketplace</span>
          </button>
          
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-honey-gold animate-ping" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-earth-brown">
              Ethiopia Logistics Node: Active
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Intro Branding Header block */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-[#6E8B3D] text-xs font-bold uppercase tracking-widest block">Premium Parcel Courier Code</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-earth-brown tracking-tight">
            Highland Journey Tracker
          </h1>
          <p className="text-xs sm:text-sm text-earth-brown/60 max-w-xl mx-auto leading-relaxed">
            Trace the live organic honey filtration, spiced clarified butter packaging, and courier progression from Gojjam highlands direct to Addis Ababa doorsteps.
          </p>
        </div>

        {/* Global lookup container */}
        <div className="bg-white rounded-3xl border border-cream/70 shadow-sm p-6 sm:p-8 mb-8">
          <form onSubmit={handleLookup} className="space-y-4">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-earth-brown/70 mb-1">
              Enter your Order Reference ID or Associated Phone Number
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow flex items-center bg-cream-light border border-cream rounded-xl px-4 py-3.5 focus-within:ring-1 focus-within:ring-honey-gold/30 focus-within:border-honey-gold transition-all duration-300">
                <Search className="w-5 h-5 text-honey-gold shrink-0 mr-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. TSH-88491 or 0912345678"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full bg-transparent text-earth-brown font-mono font-bold text-sm tracking-wide focus:outline-none placeholder:text-earth-brown/30"
                  id="deep-tracking-search-input"
                />
              </div>
              <button
                type="submit"
                className="bg-earth-brown hover:bg-honey-gold text-cream-light hover:text-earth-brown px-8 py-3.5 rounded-xl text-xs font-bold font-serif transition-all duration-300 shadow-lg active:scale-95 cursor-pointer flex justify-center items-center gap-2"
              >
                <span>Compile Tracking Logs</span>
              </button>
            </div>
          </form>

          {/* Quick instructions / Direct deep link hint */}
          {!selectedOrder && (
            <div className="mt-8 border-t border-cream/50 pt-8 text-center" id="empty-lookup-instructions">
              <div className="w-12 h-12 bg-[#FAF5EA] rounded-full flex items-center justify-center text-honey-gold mx-auto mb-3">
                <Clock className="w-6 h-6" />
              </div>
              <p className="text-xs text-earth-brown/50 max-w-sm mx-auto leading-relaxed">
                Provide reference ID found on your receipt checkout screen. Direct link queries can be pre-loaded anytime for remote share verification!
              </p>
              {orders.length > 0 && (
                <div className="mt-4 p-3 bg-cream-light/40 border border-cream/40 rounded-xl inline-block max-w-xs">
                  <span className="text-[10px] font-bold text-earth-brown/40 uppercase block mb-1">Your Recent Order Found</span>
                  <button
                    onClick={() => {
                      setSelectedOrder(orders[0]);
                      setSearchId(orders[0].id);
                      window.location.hash = `track-order?id=${orders[0].id}`;
                    }}
                    className="text-xs font-mono font-black text-honey-gold hover:underline cursor-pointer"
                  >
                    Load Order {orders[0].id}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Detailed Tracking Panel Details if Selected */}
        {selectedOrder && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
            id="detailed-order-tracking-panel"
          >
            {/* Header info badge and deep link exporter */}
            <div className="bg-[#FAF5EA] border border-cream rounded-3xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="font-mono text-sm font-black text-earth-brown bg-white border border-cream px-3 py-1 rounded-lg">
                    {selectedOrder.id}
                  </span>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                    selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-800 border-green-200' :
                    selectedOrder.status === 'cancelled' ? 'bg-red-100/60 text-red-800 border-red-200/50' :
                    'bg-amber-100 text-amber-800 border-amber-200'
                  }`}>
                    {selectedOrder.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-earth-brown/60 pt-1">
                  Registered: {getFormattedDate(selectedOrder.createdAt)}
                </p>
              </div>

              {/* Share/Deep-link tracking action */}
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 bg-white hover:bg-cream border border-cream px-4 py-2.5 rounded-xl text-xs font-bold text-earth-brown transition-all cursor-pointer shadow-xs active:scale-95"
                title="Copy direct bookmarkable link to clipboard"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-green-700">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-honey-gold" />
                    <span>Copy Tracking Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Visual Step-by-Step Progress Ribbon */}
            <div className="bg-white rounded-3xl border border-cream/70 shadow-sm p-6 sm:p-8 space-y-8">
              <div className="flex justify-between items-center border-b border-cream/40 pb-5">
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-earth-brown">Fulfillment Timeline</h3>
                  <p className="text-[11px] text-earth-brown/50">Tracking points as parcel moves from source to key junctions.</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-earth-brown/40 block">Est. Delivery</span>
                  <span className="text-xs font-bold font-serif text-earth-brown">
                    {selectedOrder.status === 'delivered' ? 'Completed' : getFormattedDate(selectedOrder.createdAt, 2)}
                  </span>
                </div>
              </div>

              {selectedOrder.status === 'cancelled' ? (
                <div className="bg-red-50 border border-red-100 p-5 rounded-2xl flex items-center gap-4 text-left">
                  <AlertTriangle className="w-8 h-8 text-red-500 shrink-0" />
                  <div>
                    <h4 className="font-bold text-sm text-red-900">Order Shipment Cancelled</h4>
                    <p className="text-xs text-red-700 leading-relaxed mt-0.5">
                      This order was halted by logistics personnel. No tracking steps are active. Please refer to support coordinates.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  
                  {/* Progress Line connectors */}
                  {/* Horizontal line for desktop, hidden on small screens */}
                  <div className="absolute top-6 left-8 right-8 h-1 bg-cream rounded-full hidden md:block">
                    <div 
                      className="h-full bg-honey-gold rounded-full transition-all duration-700" 
                      style={{ width: `${(currentIndex / 4) * 100}%` }}
                    />
                  </div>

                  {/* Vertical line for mobile, hidden on medium screens */}
                  <div className="absolute top-6 bottom-6 left-6 w-1 bg-cream rounded-full md:hidden">
                    <div 
                      className="w-full bg-honey-gold rounded-full transition-all duration-700" 
                      style={{ height: `${(currentIndex / 4) * 100}%` }}
                    />
                  </div>

                  {/* Steps Ribbon Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-3 relative z-10">
                    {steps.map((step, idx) => {
                      const StepIcon = step.icon;
                      const isCompleted = idx <= currentIndex;
                      const isActive = idx === currentIndex && selectedOrder.status !== 'delivered';
                      
                      return (
                        <div 
                          key={idx}
                          className="flex md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-2 groups relative"
                        >
                          {/* Step Bubble Icon Sphere */}
                          <div 
                            className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 transition-all duration-500 shadow-sm ${
                              isCompleted 
                                ? 'bg-[#D4A017] border-[#D4A017] text-white' 
                                : 'bg-white border-cream text-earth-brown/30'
                            } ${
                              isActive ? 'ring-4 ring-honey-gold/30 animate-pulse scale-105' : ''
                            }`}
                          >
                            <StepIcon className="w-5 h-5" />
                          </div>

                          {/* Step descriptions */}
                          <div className="space-y-0.5 pt-1.5 md:pt-0">
                            <h4 className={`text-xs font-extrabold tracking-tight ${
                              isCompleted ? 'text-earth-brown' : 'text-earth-brown/40'
                            }`}>
                              {step.title}
                            </h4>
                            <p className="text-[10px] text-earth-brown/50 leading-tight max-w-[120px] md:mx-auto">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

              {/* Transit milestones description log table */}
              <div className="border-t border-cream/40 pt-6 space-y-4">
                <h4 className="text-[10px] uppercase font-bold text-earth-brown/40 tracking-wider">
                  Logistical Milestone Events
                </h4>
                
                <div className="space-y-3 font-mono text-[11px] text-earth-brown/70 leading-relaxed">
                  
                  {currentIndex >= 4 && (
                    <div className="flex gap-4 bg-green-500/5 p-3 rounded-xl border border-green-200/40 text-green-900 font-semibold">
                      <span className="text-green-600">✓ Delivered</span>
                      <span className="text-earth-brown/40 font-normal">|</span>
                      <span>Highland treasures confirmed received on customer's dining table.</span>
                    </div>
                  )}

                  {currentIndex >= 3 && (
                    <div className="flex gap-4 bg-blue-500/5 p-3 rounded-xl border border-blue-200/40 text-[#4A2D16]">
                      <span className="text-blue-600">Out for Delivery</span>
                      <span className="text-earth-brown/40">|</span>
                      <span>Maneuvering transit streets of Addis Ababa. Delivery dispatcher actively in transit.</span>
                    </div>
                  )}

                  {currentIndex >= 2 && (
                    <div className="flex gap-4 bg-[#FAF5EA] p-3 rounded-xl border border-cream">
                      <span className="text-honey-gold">Shipped / Dispatched</span>
                      <span className="text-earth-brown/40">|</span>
                      <span>Quality inspection passed. Packed securely into climate-controlled overland cargo.</span>
                    </div>
                  )}

                  {currentIndex >= 1 && (
                    <div className="flex gap-4">
                      <span className="text-earth-brown/50">Preparing Container</span>
                      <span className="text-earth-brown/30">|</span>
                      <span>Tishal bottling facility clarified spiced butter and filled raw white honey jars under high certification.</span>
                    </div>
                  )}

                  {currentIndex >= 0 && (
                    <div className="flex gap-4">
                      <span className="text-earth-brown/50">Authorized Placed</span>
                      <span className="text-earth-brown/30">|</span>
                      <span>Order logged into central registry pool. CBE / Telebirr transaction validation pending checklist mapping.</span>
                    </div>
                  )}

                </div>
              </div>

            </div>

            {/* Courier Profile & Logistics Contact */}
            {selectedOrder.status !== 'cancelled' && (
              <div className="bg-white rounded-3xl border border-cream/70 shadow-sm p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#6E8B3D]">Your Delivery Courier</span>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-honey-gold/15 border border-honey-gold/30 rounded-2xl flex items-center justify-center text-honey-gold text-lg font-black font-serif shrink-0">
                      AK
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-earth-brown">Abebe Kebede</h4>
                      <p className="text-xs text-earth-brown/50">Addis Ababa Logistics Branch</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-earth-brown/75 leading-relaxed">
                    Abebe specializes in delicate shipping routes for glassware, preserving harvest temperature and safety protocols.
                  </p>
                </div>

                <div className="bg-cream-light/45 border border-cream p-5 rounded-2xl space-y-3 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-earth-brown/70">
                    <Phone className="w-4 h-4 text-honey-gold" />
                    <span>Courier Communications Direct</span>
                  </div>
                  <p className="text-[11px] text-earth-brown/60">
                    We coordinate your packages immediately. Call dispatcher Abebe directly if you wish to adjust coordinates:
                  </p>
                  <a 
                    href="tel:0913005347" 
                    className="inline-flex justify-center items-center gap-2 font-mono bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown font-bold text-xs py-2.5 rounded-xl transition-colors shadow-xs"
                  >
                    <span>Dial Courier: 0913005347</span>
                  </a>
                </div>
              </div>
            )}

            {/* Comprehensive Order Item Checklist details */}
            <div className="bg-white rounded-3xl border border-cream/70 shadow-sm p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-sm sm:text-base font-bold text-earth-brown border-b border-cream/40 pb-3">
                Items Package Manifest
              </h3>
              
              <div className="divide-y divide-cream/40">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="py-4 flex justify-between items-center gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 bg-cream-light border border-cream rounded-xl overflow-hidden shrink-0">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-xs font-black text-earth-brown truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] text-earth-brown/50">
                          {item.quantity} Unit(s) x {item.product.pricePerUnit}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-bold text-earth-brown whitespace-nowrap">
                      {item.product.price * item.quantity} ETB
                    </span>
                  </div>
                ))}
              </div>

              {/* Delivery logs receipt coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-cream/40 pt-6 text-xs text-earth-brown">
                <div className="space-y-1 bg-cream-light/30 border border-cream/40 p-4 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-earth-brown/40 font-bold mb-1.5 uppercase text-[9px] tracking-wider">
                    <MapPin className="w-3.5 h-3.5 text-honey-gold" />
                    <span>Delivery Location Context</span>
                  </div>
                  <p className="font-bold">{selectedOrder.fullName}</p>
                  <p className="text-earth-brown/70 leading-relaxed font-normal">
                    {selectedOrder.deliveryAddress}, {selectedOrder.city}
                  </p>
                  <p className="text-earth-brown/50">Contact: {selectedOrder.phone}</p>
                </div>

                <div className="space-y-1 bg-cream-light/30 border border-cream/40 p-4 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-earth-brown/40 font-bold mb-1.5 uppercase text-[9px] tracking-wider">
                    <Landmark className="w-3.5 h-3.5 text-honey-gold" />
                    <span>Financial Ledger Account</span>
                  </div>
                  <p className="font-bold">
                    {selectedOrder.paymentMethod === 'telebirr' ? 'Telebirr Mobile Wallet' :
                     selectedOrder.paymentMethod === 'cbe-birr' ? 'CBE Birr Transfer' : 'Cash on Delivery'}
                  </p>
                  {selectedOrder.paymentAccountName && (
                    <p className="text-earth-brown/70">Sender Account: {selectedOrder.paymentAccountName}</p>
                  )}
                  {selectedOrder.paymentTransactionId ? (
                    <p className="text-earth-brown/50 font-mono text-[10px] truncate">
                      Transaction Ref: {selectedOrder.paymentTransactionId}
                    </p>
                  ) : selectedOrder.paymentMethod !== 'cash-on-delivery' ? (
                    <p className="text-amber-700/80 italic text-[10px]">Payment verification in progress</p>
                  ) : null}
                </div>
              </div>

              {/* Total Summary */}
              <div className="border-t border-cream/40 pt-6 flex justify-between items-baseline">
                <span className="text-xs uppercase font-extrabold tracking-wider text-earth-brown/40">Total Ledger Balance</span>
                <div className="text-right">
                  <p className="font-mono text-xl font-black text-earth-brown">{selectedOrder.totalAmount} ETB</p>
                  <p className="text-[10px] text-[#6E8B3D] font-bold">Includes 200 ETB flat dispatch fee</p>
                </div>
              </div>

            </div>

          </motion.div>
        )}

      </div>
    </div>
  );
};
