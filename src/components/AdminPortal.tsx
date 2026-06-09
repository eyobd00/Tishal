import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ChevronRight, 
  TrendingUp, 
  Package, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Edit, 
  Plus, 
  Search, 
  X, 
  ToggleLeft, 
  ToggleRight, 
  LogOut, 
  Store, 
  RefreshCw, 
  TrendingDown, 
  ChevronsUpDown, 
  Phone, 
  MapPin, 
  CreditCard,
  ShoppingBag,
  PlusCircle,
  AlertCircle,
  Check
} from 'lucide-react';
import { Product, Order, ProductCategory, PaymentMethod } from '../types';
import { TibebPattern } from './TibebPattern';
import { useToast } from '../context/ToastContext';

// Standard high-quality imagery presets for e-commerce catalog
const PRESET_IMAGES = [
  { label: '🍯 Highland White Honey Jar', path: '/src/assets/images/ethiopian_honey_jar_1780988594292.png' },
  { label: '🧈 Traditional Clay Churn Butter', path: '/src/assets/images/traditional_butter_1780988608276.png' },
  { label: '🎁 Gift Tasting Hamper Group', path: '/src/assets/images/hero_honey_butter_1780988581240.png' }
];

interface AdminPortalProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  onClosePortal: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  products,
  setProducts,
  orders,
  setOrders,
  onClosePortal
}) => {
  const { toast } = useToast();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  // Layout Tab Navigation
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products'>('overview');

  // Filters and queries
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'confirmed' | 'delivered' | 'cancelled'>('all');
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [productSearchQuery, setProductSearchQuery] = useState('');

  // Selected Order for Details View
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Product Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // New/Edit Product Form Fields
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('honey');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formPricePerUnit, setFormPricePerUnit] = useState('');
  const [formImage, setFormImage] = useState(PRESET_IMAGES[0].path);
  const [formCustomImage, setFormCustomImage] = useState('');
  const [formOrigin, setFormOrigin] = useState('');
  const [formStock, setFormStock] = useState<number>(10);
  const [formPopular, setFormPopular] = useState(false);
  const [formBenefits, setFormBenefits] = useState<string>('');
  const [formError, setFormError] = useState('');

  // Authentication validation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (username.trim().toLowerCase() === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      setAuthError('Invalid credentials. Hint: use Username "admin" and Password "admin123"');
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
    setActiveTab('overview');
  };

  // OVERVIEW METRICS COMPUTATIONS
  const stats = useMemo(() => {
    const grossSales = orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const pendingCount = orders.filter(o => o.status === 'pending').length;
    const confirmedCount = orders.filter(o => o.status === 'confirmed').length;
    const deliveredCount = orders.filter(o => o.status === 'delivered').length;
    const cancelledCount = orders.filter(o => o.status === 'cancelled').length;

    // Estimate raw top sellers
    const productSalesMap: Record<string, { name: string; category: ProductCategory; salesCount: number; revenue: number }> = {};
    
    // Seed original products initially inside lookup map
    products.forEach(p => {
      productSalesMap[p.id] = { name: p.name, category: p.category, salesCount: 0, revenue: 0 };
    });

    // Accumulate actual orders
    orders.forEach(order => {
      if (order.status !== 'cancelled') {
        order.items.forEach(item => {
          if (!productSalesMap[item.product.id]) {
            productSalesMap[item.product.id] = { 
              name: item.product.name, 
              category: item.product.category, 
              salesCount: 0, 
              revenue: 0 
            };
          }
          productSalesMap[item.product.id].salesCount += item.quantity;
          productSalesMap[item.product.id].revenue += item.quantity * item.product.price;
        });
      }
    });

    const topSellingProducts = Object.entries(productSalesMap)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, 4);

    return {
      grossSales,
      totalOrders: orders.length,
      pendingCount,
      confirmedCount,
      deliveredCount,
      cancelledCount,
      topSellingProducts
    };
  }, [orders, products]);

  // ORDERS MANAGEMENT FOR LISTINGS
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesFilter = orderFilter === 'all' || order.status === orderFilter;
      const matchesSearch = 
        order.id.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
        order.fullName.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
        order.phone.includes(orderSearchQuery);
      return matchesFilter && matchesSearch;
    });
  }, [orders, orderFilter, orderSearchQuery]);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
    }

    // Map status types to user-friendly terminology for notifications
    const statusLabels: Record<Order['status'], string> = {
      pending: 'Processing',
      confirmed: 'In Transit',
      delivered: 'Delivered',
      cancelled: 'Cancelled / Closed'
    };

    let toastType: 'success' | 'info' | 'warning' = 'info';
    if (newStatus === 'delivered') toastType = 'success';
    if (newStatus === 'cancelled') toastType = 'warning';

    toast(
      '📦 Order Status Changed',
      `Order ${orderId} has been updated to "${statusLabels[newStatus]}".`,
      toastType
    );
  };

  // Keep track of order listings to throw real-time alerts when new ones arrive and portal is active
  const previousOrdersLengthRef = useRef(orders.length);

  useEffect(() => {
    if (isAuthenticated && orders.length > previousOrdersLengthRef.current) {
      // Pick up the newly arrived order (orders are sorted newest first)
      const newOrder = orders[0];
      if (newOrder) {
        toast(
          '🔔 Real-time Order Received!',
          `Customer ${newOrder.fullName} just placed order ${newOrder.id} (${newOrder.totalAmount} ETB).`,
          'order-status'
        );
      }
    }
    previousOrdersLengthRef.current = orders.length;
  }, [orders, isAuthenticated, toast]);

  // PRODUCT MANAGEMENT - TOGGLE ACTIVATION STATUS
  const toggleProductActive = (productId: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        // We use active attribute. If it's undefined, it default-behaves as active (true)
        const currentActive = p.active !== false;
        return { ...p, active: !currentActive };
      }
      return p;
    }));
  };

  // PRODUCT ADDTION / EDIT OPEN DIALOG
  const openProductModal = (product: Product | null = null) => {
    setFormError('');
    if (product) {
      setEditingProduct(product);
      setFormName(product.name);
      setFormCategory(product.category);
      setFormDescription(product.description);
      setFormPrice(product.price);
      setFormPricePerUnit(product.pricePerUnit);
      
      // Determine preset vs custom path
      const isPreset = PRESET_IMAGES.some(img => img.path === product.image);
      if (isPreset) {
        setFormImage(product.image);
        setFormCustomImage('');
      } else {
        setFormImage('custom');
        setFormCustomImage(product.image);
      }
      
      setFormOrigin(product.origin);
      setFormStock(product.stock);
      setFormPopular(product.popular);
      setFormBenefits(product.benefits.join('\n'));
    } else {
      setEditingProduct(null);
      setFormName('');
      setFormCategory('honey');
      setFormDescription('');
      setFormPrice(0);
      setFormPricePerUnit('500g Glass Jar');
      setFormImage(PRESET_IMAGES[0].path);
      setFormCustomImage('');
      setFormOrigin('Gojjam, Ethiopia');
      setFormStock(15);
      setFormPopular(false);
      setFormBenefits('100% Raw & Unrefined\nHarvested from highland wild flora');
    }
    setIsProductModalOpen(true);
  };

  // DELETE PRODUCT FROM LOCAL STORAGE CATALOG
  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you absolute sure you want to remove this product from the master catalog? Current storefront shoppers will no longer see it.')) {
      setProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  // PRODUCT FORM SUBMIT
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formName.trim() || !formDescription.trim() || !formOrigin.trim() || !formPricePerUnit.trim()) {
      setFormError('Please fill in Name, Description, Origin, and Packaging Units.');
      return;
    }

    if (formPrice <= 0) {
      setFormError('Product price must be a valid positive number in Ethiopian Birr.');
      return;
    }

    const imageToUse = formImage === 'custom' ? formCustomImage.trim() : formImage;
    if (!imageToUse) {
      setFormError('Please select a preset illustration or enter a custom image Web URL path.');
      return;
    }

    const benefitsArray = formBenefits
      .split('\n')
      .map(b => b.trim())
      .filter(b => b.length > 0);

    if (editingProduct) {
      // Modify existing
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? {
        ...p,
        name: formName.trim(),
        category: formCategory,
        description: formDescription.trim(),
        price: formPrice,
        pricePerUnit: formPricePerUnit.trim(),
        image: imageToUse,
        origin: formOrigin.trim(),
        stock: formStock,
        popular: formPopular,
        benefits: benefitsArray
      } : p));
    } else {
      // Generate unique item key code
      const uniqueId = `${formCategory}-${Date.now().toString().slice(-4)}`;
      const newProduct: Product = {
        id: uniqueId,
        name: formName.trim(),
        category: formCategory,
        description: formDescription.trim(),
        price: formPrice,
        pricePerUnit: formPricePerUnit.trim(),
        image: imageToUse,
        rating: 5.0, // Initial perfect review rating score
        reviewsCount: 0,
        benefits: benefitsArray,
        stock: formStock,
        popular: formPopular,
        origin: formOrigin.trim(),
        active: true
      };
      setProducts(prev => [...prev, newProduct]);
    }

    setIsProductModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-earth-brown/90 flex items-center justify-center p-4 backdrop-blur-sm" id="admin-portal-wrapper">
      <div className="w-full max-w-6xl bg-cream-light text-earth-brown rounded-3xl overflow-hidden shadow-2xl border border-cream flex flex-col max-h-[92vh]">
        
        {/* Border Traditional Motif */}
        <TibebPattern height={14} patternColor="multi" className="w-full shrink-0" />

        {/* NOT AUTHENTICATED - LOGIN VIEW */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col justify-center items-center py-12 px-6 max-w-md mx-auto w-full relative">
            <div className="text-center space-y-2 mb-8 mt-2 w-full">
              <div className="w-16 h-16 bg-honey-gold/15 rounded-full flex items-center justify-center mx-auto text-[#6B4423]">
                <Lock className="w-8 h-8 text-honey-gold" />
              </div>
              <h2 className="font-serif text-2xl font-black text-earth-brown">Tishal Admin Secure Access</h2>
              <p className="text-xs text-earth-brown/60 max-w-xs mx-auto">
                Authentication required to update database, configure prices, activate inventory buffers, and process customer deliveries.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 w-full text-left bg-white p-6 rounded-2xl border border-cream shadow-sm">
              <div className="space-y-1">
                <label className="text-xs uppercase font-extrabold text-earth-brown/50 tracking-wider">Username</label>
                <div className="relative flex items-center bg-[#FAF5EA]/30 border border-cream rounded-xl">
                  <div className="pl-3.5 text-earth-brown/40">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full text-sm font-medium py-3 pl-2.5 pr-4 bg-transparent focus:outline-none text-earth-brown placeholder:text-earth-brown/30"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs uppercase font-extrabold text-earth-brown/50 tracking-wider">Password</label>
                <div className="relative flex items-center bg-[#FAF5EA]/30 border border-cream rounded-xl">
                  <div className="pl-3.5 text-earth-brown/40">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full text-sm font-medium py-3 pl-2.5 pr-10 bg-transparent focus:outline-none text-earth-brown placeholder:text-earth-brown/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-earth-brown/40 hover:text-earth-brown transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg text-xs leading-relaxed flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-earth-brown hover:bg-honey-gold text-white hover:text-earth-brown text-sm font-bold rounded-xl transition-all shadow cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Process Authentication</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-xs font-semibold text-honey-gold hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            </form>

            {/* Simulated password hint card for absolute convenience */}
            <div className="mt-6 p-4.5 bg-[#D4A017]/10 rounded-xl border border-[#D4A017]/25 w-full text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#6B4423] block mb-1">Testing Credentials</span>
              <p className="text-xs text-earth-brown/85">
                Username: <code className="bg-white/80 px-1 py-0.5 rounded font-bold font-mono text-[#6B4423]">admin</code> &nbsp;&bull;&nbsp; 
                Password: <code className="bg-white/80 px-1 py-0.5 rounded font-bold font-mono text-[#6B4423]">admin123</code>
              </p>
              
              <button
                type="button"
                onClick={() => {
                  setUsername('admin');
                  setPassword('admin123');
                  setIsAuthenticated(true);
                  toast('🛡️ Admin Authenticated', 'Welcome back, Administrator!', 'success');
                }}
                className="w-full mt-3.5 py-3 bg-honey-gold hover:bg-earth-brown text-earth-brown hover:text-white text-xs font-black rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5 uppercase tracking-wide duration-300"
                id="quick-admin-login-btn"
              >
                <span>⚡ Click to instant login</span>
              </button>
            </div>

            <button
              id="back-to-home-btn"
              onClick={onClosePortal}
              className="mt-8 w-full py-3 bg-earth-brown/10 hover:bg-earth-brown/25 border border-earth-brown/20 text-earth-brown text-sm font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs duration-300"
            >
              <Store className="w-4 h-4 text-honey-gold" />
              <span>← Back to Public Store / Home</span>
            </button>
          </div>
        ) : (
          
          /* AUTHENTICATED PORTAL VIEW */
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            
            {/* Admin Header Navbar */}
            <div className="bg-white border-b border-cream px-6 py-4 shrink-0 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-honey-gold/10 rounded-full flex items-center justify-center">
                  <span className="text-xl">🛡️</span>
                </div>
                <div>
                  <h1 className="font-serif text-lg font-bold tracking-tight text-earth-brown leading-tight flex items-center gap-1.5">
                    Tishal Highland Panel
                    <span className="text-[10px] bg-leaf-green/10 text-leaf-green px-2 py-0.5 rounded-full font-sans font-bold">LIVE ADMIN</span>
                  </h1>
                  <p className="text-[10px] text-earth-brown/50">Simulated control deck for inventory & customer dispatching</p>
                </div>
              </div>

              {/* Navigation Action tabs */}
              <div className="flex items-center gap-1.5 bg-[#FAF5EA]/50 border border-cream p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                    activeTab === 'overview'
                      ? 'bg-earth-brown text-white shadow-xs'
                      : 'text-earth-brown/70 hover:bg-cream/40 hover:text-earth-brown'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                    activeTab === 'orders'
                      ? 'bg-earth-brown text-white shadow-xs'
                      : 'text-earth-brown/70 hover:bg-cream/40 hover:text-earth-brown'
                  }`}
                >
                  Orders ({orders.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('products');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                    activeTab === 'products'
                      ? 'bg-earth-brown text-white shadow-xs'
                      : 'text-earth-brown/70 hover:bg-cream/40 hover:text-earth-brown'
                  }`}
                >
                  Manage Catalog
                </button>
              </div>

              {/* Fast toggles */}
              <div className="flex items-center gap-2">
                <button
                  id="admin-return-storefront-btn"
                  type="button"
                  onClick={onClosePortal}
                  className="bg-[#6E8B3D]/10 hover:bg-[#6E8B3D]/20 text-[#6E8B3D] hover:text-[#527022] px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="View Storefront live with updates"
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Back to Home</span>
                </button>
                <button
                  id="admin-logout-btn"
                  type="button"
                  onClick={handleLogout}
                  className="bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="Log out of secure session"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout Admin</span>
                </button>
              </div>
            </div>

            {/* TAB CONTENT PORTAL GRID */}
            <div className="flex-1 overflow-y-auto bg-[#FAF5EA]/20 p-6 min-h-0">
              
              {/* TAB 1: OVERVIEW METRICS */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  
                  {/* METRIC COUNTER BOX CARDS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-cream p-5 rounded-2xl shadow-xs space-y-1.5">
                      <div className="flex justify-between items-center text-earth-brown/50">
                        <span className="text-[11px] uppercase font-extrabold tracking-wider">Gross Income Summary</span>
                        <div className="p-1.5 rounded-lg bg-honey-gold/10 text-honey-gold">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-mono text-2xl font-black text-earth-brown">
                          {stats.grossSales.toLocaleString('en-US')} <span className="text-xs font-normal">ETB</span>
                        </h4>
                        <p className="text-[10px] text-leaf-green font-semibold">Excludes cancelled packages</p>
                      </div>
                    </div>

                    <div className="bg-white border border-cream p-5 rounded-2xl shadow-xs space-y-1.5">
                      <div className="flex justify-between items-center text-earth-brown/50">
                        <span className="text-[11px] uppercase font-extrabold tracking-wider">Pending Orders</span>
                        <div className="p-1.5 rounded-lg bg-yellow-50 text-amber-600">
                          <Clock className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-2xl font-bold font-serif text-earth-brown">{stats.pendingCount}</h4>
                        <p className="text-[10px] text-earth-brown/60">Awaiting highland dispatch checks</p>
                      </div>
                    </div>

                    <div className="bg-white border border-cream p-5 rounded-2xl shadow-xs space-y-1.5">
                      <div className="flex justify-between items-center text-earth-brown/50">
                        <span className="text-[11px] uppercase font-extrabold tracking-wider">In Dispatch Transit</span>
                        <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-2xl font-bold font-serif text-earth-brown">{stats.confirmedCount}</h4>
                        <p className="text-[10px] text-earth-brown/60">With live regional carriers</p>
                      </div>
                    </div>

                    <div className="bg-white border border-cream p-5 rounded-2xl shadow-xs space-y-1.5">
                      <div className="flex justify-between items-center text-earth-brown/50">
                        <span className="text-[11px] uppercase font-extrabold tracking-wider">Total Sales Tickets</span>
                        <div className="p-1.5 rounded-lg bg-[#FAF5EA]/90 text-[#6B4423]">
                          <Package className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-2xl font-bold font-serif text-earth-brown">{stats.totalOrders}</h4>
                        <p className="text-[10px] text-earth-brown/60">Simulated lifetime ledger</p>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM REVENUE GRID AND SELLER GRAPH */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* TOP SELLERS SUM */}
                    <div className="lg:col-span-12 xl:col-span-5 bg-white border border-cream rounded-2xl p-5 shadow-xs space-y-4">
                      <span className="text-xs uppercase font-extrabold tracking-widest text-[#6B4423] block pb-1 border-b border-cream">Top Sales Summaries</span>
                      
                      {stats.topSellingProducts.length > 0 ? (
                        <div className="space-y-3.5">
                          {stats.topSellingProducts.map((p, idx) => (
                            <div key={p.id} className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2.5">
                                <span className="text-xs font-extrabold text-earth-brown/40 w-4 font-mono">#{idx+1}</span>
                                <div className="space-y-0.5">
                                  <h5 className="text-xs font-bold text-earth-brown line-clamp-1">{p.name}</h5>
                                  <span className="text-[9.5px] uppercase font-bold text-honey-gold">{p.category}</span>
                                </div>
                              </div>
                              <div className="text-right whitespace-nowrap">
                                <span className="text-xs font-extrabold text-[#6B4423] block">{p.salesCount} sold</span>
                                <span className="text-[10px] text-earth-brown/40 font-mono">{p.revenue} ETB</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-10 text-earth-brown/40 text-xs">
                          No order data has been registered to calculate summaries yet.
                        </div>
                      )}
                    </div>

                    {/* INTERACTIVE LIVELINESS STATUS LOGGER */}
                    <div className="lg:col-span-12 xl:col-span-7 bg-white border border-cream rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-cream pb-2">
                          <span className="text-xs uppercase font-extrabold tracking-widest text-[#6B4423]">Highland Order Processing Log</span>
                          <span className="flex h-1.5 w-1.5 rounded-full bg-leaf-green relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-leaf-green opacity-75" />
                          </span>
                        </div>
                        <div className="space-y-2 max-h-[190px] overflow-y-auto">
                          {orders.length > 0 ? (
                            orders.map((o) => (
                              <div key={o.id} className="text-xs p-2 rounded bg-cream/25 border border-cream-light flex justify-between gap-3 font-mono">
                                <div className="space-y-0.5">
                                  <span className="font-extrabold block text-earth-brown">Code {o.id} &bull; {o.fullName}</span>
                                  <span className="text-[10px] text-earth-brown/60 block">{o.deliveryAddress}, {o.city}</span>
                                </div>
                                <div className="text-right">
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full block border ${
                                    o.status === 'delivered' ? 'bg-green-50 text-leaf-green border-green-200' :
                                    o.status === 'confirmed' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                    o.status === 'cancelled' ? 'bg-red-50 text-red-500 border-red-100' :
                                    'bg-yellow-50 text-amber-600 border-yellow-200'
                                  }`}>
                                    {o.status.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-center py-10 text-earth-brown/40 text-xs">
                              Live activity log is silent. Let's place local checkout orders to watch this fill instantly!
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => setActiveTab('orders')}
                          className="w-full py-2 bg-cream hover:bg-cream-light text-earth-brown text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 border border-cream"
                        >
                          <span>Review All Pending Lookup Tickets</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 2: ORDER MANAGEMENT */}
              {activeTab === 'orders' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* LEFT COLUMN: LIST OF DISPATCH ORDERS (7 cols) */}
                  <div className="lg:col-span-7 bg-white border border-cream rounded-2xl overflow-hidden shadow-xs flex flex-col max-h-[620px]">
                    <div className="p-4 border-b border-cream bg-[#FAF5EA]/30 space-y-3">
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase font-extrabold text-earth-brown/50 tracking-wider">Search & Filters</span>
                      </div>

                      {/* Status select & Text Search */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <select
                          value={orderFilter}
                          onChange={(e) => setOrderFilter(e.target.value as any)}
                          className="bg-white border border-cream px-3 py-2 rounded-xl text-xs font-bold text-earth-brown outline-none focus:ring-1 focus:ring-honey-gold transition-all"
                        >
                          <option value="all">📦 All Tickets</option>
                          <option value="pending">⏳ Processing (Pending)</option>
                          <option value="confirmed">🚚 In Transit (Confirmed)</option>
                          <option value="delivered">✅ Delivered</option>
                          <option value="cancelled">❌ Cancelled / Closed</option>
                        </select>

                        <div className="relative flex-1 flex items-center bg-[#FAF5EA]/50 border border-cream rounded-xl">
                          <span className="pl-3.5 text-earth-brown/40">
                            <Search className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="text"
                            value={orderSearchQuery}
                            onChange={(e) => setOrderSearchQuery(e.target.value)}
                            placeholder="Find Customer, ID, Phone..."
                            className="w-full text-xs font-semibold py-2.5 pl-2.5 pr-4 bg-transparent outline-none text-earth-brown placeholder:text-earth-brown/40"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-2 overflow-y-auto max-h-[460px] divide-y divide-cream">
                      {filteredOrders.length > 0 ? (
                        filteredOrders.map((order) => (
                          <div 
                            key={order.id}
                            onClick={() => setSelectedOrder(order)}
                            className={`p-3.5 cursor-pointer rounded-xl flex items-center justify-between text-left transition-all ${
                              selectedOrder?.id === order.id 
                                ? 'bg-[#FAF5EA] border border-honey-gold/30 shadow-xs' 
                                : 'hover:bg-cream/20'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-bold text-earth-brown">{order.id}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                  order.status === 'delivered' ? 'bg-green-50 text-leaf-green border-green-200' :
                                  order.status === 'confirmed' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                  order.status === 'cancelled' ? 'bg-red-50 text-red-500 border-red-100' :
                                  'bg-yellow-50 text-amber-600 border-yellow-200'
                                }`}>
                                  {order.status}
                                </span>
                              </div>
                              <h5 className="text-xs font-extrabold text-[#6B4423]">{order.fullName}</h5>
                              <p className="text-[10.5px] text-earth-brown/60 leading-tight">
                                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items &bull; {order.totalAmount} ETB
                              </p>
                            </div>

                            <div className="text-right flex flex-col items-end space-y-1">
                              <span className="text-[10.5px] text-earth-brown/40 font-mono">
                                {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                              <ChevronRight className="w-4 h-4 text-earth-brown/30" />
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-16 text-earth-brown/40 text-xs text-medium">
                          No orders meet these filtering conditions.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: CHOSEN DETAILS DRAWER (5 cols) */}
                  <div className="lg:col-span-5 bg-white border border-cream rounded-2xl overflow-hidden shadow-xs flex flex-col min-h-[350px]">
                    {selectedOrder ? (
                      <div className="p-5 space-y-5 text-left">
                        {/* Header ID */}
                        <div className="flex justify-between items-center pb-3 border-b border-cream">
                          <div>
                            <span className="text-[10px] text-earth-brown/40 uppercase font-extrabold tracking-widest">Order Detail Info</span>
                            <h4 className="font-mono text-sm font-bold text-earth-brown">{selectedOrder.id}</h4>
                          </div>
                          <div>
                            <span className="text-[10px] text-earth-brown/40 uppercase font-extrabold tracking-widest block text-right">Registered On</span>
                            <span className="text-xs text-earth-brown/70 font-mono">{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Customer Logistics */}
                        <div className="space-y-2 text-xs">
                          <div className="flex gap-2.5 text-earth-brown/80">
                            <User className="w-4 h-4 text-honey-gold shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-earth-brown font-extrabold">Full Name:</strong> {selectedOrder.fullName}
                            </div>
                          </div>
                          
                          <div className="flex gap-2.5 text-earth-brown/80">
                            <Phone className="w-4 h-4 text-honey-gold shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-earth-brown font-extrabold">Primary Contact:</strong> <a href={`tel:${selectedOrder.phone}`} className="hover:underline font-semibold font-mono">{selectedOrder.phone}</a>
                              {selectedOrder.alternativePhone && (
                                <span className="block text-[11px] text-earth-brown/60">Alternate: {selectedOrder.alternativePhone}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2.5 text-earth-brown/80">
                            <MapPin className="w-4 h-4 text-honey-gold shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-earth-brown font-extrabold">Address:</strong> {selectedOrder.deliveryAddress}, {selectedOrder.city}
                            </div>
                          </div>

                          <div className="flex gap-2.5 text-earth-brown/80">
                            <CreditCard className="w-4 h-4 text-honey-gold shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-earth-brown font-extrabold">Payment coordinates:</strong> &nbsp;
                              <span className="text-[10.5px] uppercase font-mono font-extrabold px-1.5 py-0.5 rounded bg-[#FAF5EA]/50 text-[#6B4423] border border-cream">
                                {selectedOrder.paymentMethod}
                              </span>
                              {selectedOrder.paymentAccountName && (
                                <p className="text-[11px] text-earth-brown/70 mt-1">
                                  Account Name: {selectedOrder.paymentAccountName} <br/>
                                  TxID: <span className="font-mono text-honey-gold font-bold">{selectedOrder.paymentTransactionId || 'N/A'}</span>
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Order Items Table */}
                        <div className="border border-cream rounded-xl p-3 bg-[#FAF5EA]/10 space-y-2">
                          <span className="text-[9px] uppercase font-extrabold tracking-widest text-earth-brown/55 block">Items Ledger</span>
                          {selectedOrder.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs text-earth-brown/85">
                              <div>
                                <span className="font-semibold">{item.product.name}</span>
                                <span className="text-[10px] text-earth-brown/50 block">Qty {item.quantity} &bull; {item.product.pricePerUnit}</span>
                              </div>
                              <span className="font-mono text-earth-brown font-semibold">{item.quantity * item.product.price} ETB</span>
                            </div>
                          ))}
                          <div className="border-t border-cream pt-2 flex justify-between font-mono text-xs font-black text-earth-brown">
                            <span>TOTAL PAID AMOUNT</span>
                            <span>{selectedOrder.totalAmount} ETB</span>
                          </div>
                        </div>

                        {/* Interactive Status Changer Row Actions */}
                        <div className="space-y-2 border-t border-cream pt-4">
                          <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#6B4423] block">Dispatcher Operations</span>
                          
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(selectedOrder.id, 'confirmed')}
                              disabled={selectedOrder.status === 'confirmed'}
                              className="px-3 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-all cursor-pointer disabled:opacity-40"
                            >
                              🚚 Ship Ghee/Honey
                            </button>
                            
                            <button
                              type="button"
                              onClick={() => updateOrderStatus(selectedOrder.id, 'delivered')}
                              disabled={selectedOrder.status === 'delivered'}
                              className="px-3 py-2.5 bg-leaf-green hover:bg-[#527022] text-white font-bold rounded-xl transition-all cursor-pointer disabled:opacity-40"
                            >
                              ✅ Close/Deliver
                            </button>

                            <button
                              type="button"
                              onClick={() => updateOrderStatus(selectedOrder.id, 'pending')}
                              disabled={selectedOrder.status === 'pending'}
                              className="px-3 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all cursor-pointer disabled:opacity-40"
                            >
                              ⏳ Processing Stage
                            </button>

                            <button
                              type="button"
                              onClick={() => updateOrderStatus(selectedOrder.id, 'cancelled')}
                              disabled={selectedOrder.status === 'cancelled'}
                              className="px-3 py-2.5 bg-red-100 hover:bg-red-200 text-red-600 font-bold rounded-xl transition-all cursor-pointer disabled:opacity-40"
                            >
                              ❌ Cancel Order
                            </button>
                          </div>
                        </div>

                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center p-10 py-20 text-center text-earth-brown/40 space-y-1">
                        <Package className="w-10 h-10 text-cream" />
                        <h4 className="text-xs font-bold text-earth-brown/50">Ticket Detail Drawer</h4>
                        <p className="text-[10px] text-earth-brown/40 max-w-[240px] leading-relaxed">
                          Click any customer ticket in the left list view to review detailed contact details, transaction proofs or change transit status tags.
                        </p>
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* TAB 3: PRODUCT CATALOG CATALOG */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  
                  {/* SEARCH AND ADD CONTROLS BAR */}
                  <div className="bg-white border border-cream p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 shadow-xs text-left">
                    <div className="relative flex-grow max-w-md w-full flex items-center bg-[#FAF5EA]/50 border border-cream rounded-xl">
                      <span className="pl-3.5 text-earth-brown/40">
                        <Search className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="text"
                        value={productSearchQuery}
                        onChange={(e) => setProductSearchQuery(e.target.value)}
                        placeholder="Search product inventory catalogs..."
                        className="w-full text-xs font-semibold py-2.5 pl-2.5 pr-4 bg-transparent outline-none text-earth-brown placeholder:text-earth-brown/40"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => openProductModal(null)}
                      className="px-4.5 py-3 bg-earth-brown hover:bg-honey-gold text-white hover:text-earth-brown text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow cursor-pointer whitespace-nowrap"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Add New Product</span>
                    </button>
                  </div>

                  {/* PRODUCTS LIST TABLE CARD */}
                  <div className="bg-white border border-cream rounded-2xl overflow-hidden shadow-xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FAF5EA]/35 border-b border-cream/50 text-xs font-extrabold text-earth-brown/40 uppercase tracking-wider text-[10px]">
                            <th className="py-4.5 px-6">Product Details</th>
                            <th className="py-4.5 px-6">Category</th>
                            <th className="py-4.5 px-6 font-mono text-right">Price (ETB)</th>
                            <th className="py-4.5 px-6 font-mono text-right">Stock</th>
                            <th className="py-4.5 px-6 text-center">Status</th>
                            <th className="py-4.5 px-6 text-right">Operations</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-cream text-xs">
                          {products
                            .filter(p => p.name.toLowerCase().includes(productSearchQuery.toLowerCase()))
                            .map((product) => {
                              const isCurrentlyActive = product.active !== false;
                              return (
                                <tr key={product.id} className="hover:bg-cream/10 transition-colors">
                                  <td className="py-3 px-6">
                                    <div className="flex items-center gap-3">
                                      {/* Product Image preview */}
                                      <img 
                                        src={product.image} 
                                        alt={product.name} 
                                        className="w-10 h-10 object-cover rounded-lg border border-cream bg-[#FAF5EA]/50" 
                                        referrerPolicy="no-referrer"
                                      />
                                      <div className="space-y-0.5 max-w-[220px]">
                                        <h5 className="font-serif font-extrabold text-earth-brown leading-snug line-clamp-1">{product.name}</h5>
                                        <span className="text-[10px] text-earth-brown/40 block leading-none font-mono">{product.pricePerUnit} &bull; {product.origin}</span>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-3 px-6 uppercase tracking-wider text-[10px] font-bold text-honey-gold">{product.category}</td>
                                  <td className="py-3 px-6 font-mono text-right font-bold text-earth-brown">{product.price} ETB</td>
                                  <td className="py-3 px-6 font-mono text-right text-earth-brown/80">{product.stock} units</td>
                                  <td className="py-3 px-6 text-center">
                                    <button
                                      type="button"
                                      onClick={() => toggleProductActive(product.id)}
                                      className={`px-3 py-1.5 rounded-full text-[10px] font-extrabold cursor-pointer transition-all border ${
                                        isCurrentlyActive 
                                          ? 'bg-green-50 text-leaf-green border-green-200 hover:bg-green-100' 
                                          : 'bg-red-50 text-red-500 border-red-100 hover:bg-red-100'
                                      }`}
                                      title={isCurrentlyActive ? 'Deactivate (Hide from store)' : 'Activate (Show in store)'}
                                    >
                                      {isCurrentlyActive ? '● ACTIVE' : '○ DEACTIVATED'}
                                    </button>
                                  </td>
                                  <td className="py-3 px-6 text-right">
                                    <div className="flex items-center justify-end gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => openProductModal(product)}
                                        className="p-2 text-earth-brown hover:text-honey-gold hover:bg-[#FAF5EA] rounded-lg transition-colors cursor-pointer"
                                        title="Edit profile & price"
                                      >
                                        <Edit className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteProduct(product.id)}
                                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                        title="Delete forever"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* MODAL: ADD / EDIT PRODUCT */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-earth-brown/80 flex items-center justify-center p-4 backdrop-blur-xs" id="product-form-modal">
          <div className="w-full max-w-xl bg-white text-earth-brown rounded-2xl overflow-hidden shadow-2xl border border-cream flex flex-col max-h-[85vh]">
            
            <div className="bg-[#FAF5EA] px-6 py-4 border-b border-cream flex justify-between items-center text-left">
              <h2 className="font-serif text-base font-bold text-earth-brown flex items-center gap-2">
                <span>{editingProduct ? '📝 Edit Inventory Product' : '🍯 Record New highland Product'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-full text-earth-brown/40 hover:text-earth-brown hover:bg-cream-light cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="flex-grow overflow-y-auto px-6 py-5 text-left space-y-4 max-h-[60vh]">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Product Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Pure Bale Forest Honey"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                  >
                    <option value="honey">🍯 Honey (Natural)</option>
                    <option value="butter">🧈 Butter (Spiced/fresh Qibe)</option>
                    <option value="gift">🎁 Gift Set (Packs)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Public Sourcing Description</label>
                <textarea
                  required
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Tell clients about the taste, textures, Traditional process or culinary importance..."
                  className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Price (Ethiopian Birr - ETB)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formPrice || ''}
                    onChange={(e) => setFormPrice(parseInt(e.target.value) || 0)}
                    placeholder="e.g. 540"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none font-mono focus:ring-1 focus:ring-honey-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Portion/Unit Packaging</label>
                  <input
                    type="text"
                    required
                    value={formPricePerUnit}
                    onChange={(e) => setFormPricePerUnit(e.target.value)}
                    placeholder="e.g. 500g Glass Jar, 1kg Traditional Pot"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Geographical Sourcing Origin</label>
                  <input
                    type="text"
                    required
                    value={formOrigin}
                    onChange={(e) => setFormOrigin(e.target.value)}
                    placeholder="e.g. Gojjam Forests, Ethiopia"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Stock buffer</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={formStock}
                    onChange={(e) => setFormStock(parseInt(e.target.value) || 0)}
                    placeholder="10"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none font-mono focus:ring-1 focus:ring-honey-gold"
                  />
                </div>
              </div>

              {/* IMAGE SELECTION RADIO PRESETS OR CUSTOM URL */}
              <div className="space-y-1.5">
                <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider block">Coordinated Visual illustration</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {PRESET_IMAGES.map((preset) => (
                    <label 
                      key={preset.path} 
                      className={`p-2 border rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
                        formImage === preset.path 
                          ? 'border-honey-gold bg-[#FAF5EA]/50 font-bold' 
                          : 'border-cream hover:bg-cream-light/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="product-image-select"
                        checked={formImage === preset.path}
                        onChange={() => setFormImage(preset.path)}
                        className="sr-only"
                      />
                      <span>{preset.label}</span>
                    </label>
                  ))}
                  <label 
                    className={`p-2 border rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
                      formImage === 'custom' 
                        ? 'border-honey-gold bg-[#FAF5EA]/50 font-bold' 
                        : 'border-cream hover:bg-cream-light/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="product-image-select"
                      checked={formImage === 'custom'}
                      onChange={() => setFormImage('custom')}
                      className="sr-only"
                    />
                    <span>🔗 Enter Custom Illustration URL</span>
                  </label>
                </div>

                {formImage === 'custom' && (
                  <input
                    type="text"
                    required
                    value={formCustomImage}
                    onChange={(e) => setFormCustomImage(e.target.value)}
                    placeholder="https://example.com/illustration.png"
                    className="w-full text-xs font-semibold border border-cream rounded-xl p-3 mt-1 outline-none font-mono focus:ring-1 focus:ring-honey-gold"
                  />
                )}
              </div>

              {/* SPECIAL BENEFITS LINES */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[10.5px] uppercase font-bold text-earth-brown/50 tracking-wider">Highlight Benefits (One per line)</label>
                  <span className="text-[9px] text-earth-brown/40 italic">Customers will see as bullets</span>
                </div>
                <textarea
                  rows={2}
                  value={formBenefits}
                  onChange={(e) => setFormBenefits(e.target.value)}
                  placeholder="e.g.&#10;100% Raw Bio&#10;Sealed vacuum jar"
                  className="w-full text-xs font-semibold border border-cream rounded-xl p-3 outline-none focus:ring-1 focus:ring-honey-gold"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="product-popular-chk"
                  checked={formPopular}
                  onChange={(e) => setFormPopular(e.target.checked)}
                  className="w-4 h-4 text-honey-gold border-cream rounded-sm focus:ring-1 focus:ring-honey-gold"
                />
                <label htmlFor="product-popular-chk" className="text-xs font-extrabold text-earth-brown/80 cursor-pointer">
                  ⭐ Mark as popular bestseller (displays star flag on card)
                </label>
              </div>

              {formError && (
                <p className="text-xs text-red-500 font-semibold">{formError}</p>
              )}

            </form>

            <div className="bg-[#FAF5EA] px-6 py-4.5 border-t border-cream flex justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsProductModalOpen(false)}
                className="px-5 py-3 border border-cream rounded-xl text-xs font-bold text-earth-brown/80 hover:bg-cream hover:text-earth-brown transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleProductSubmit}
                className="px-6 py-3 bg-earth-brown hover:bg-honey-gold text-white hover:text-earth-brown text-xs font-bold rounded-xl transition-all shadow cursor-pointer"
              >
                {editingProduct ? 'Update Product catalog' : 'Create Product ledger'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MODAL: FORGOT PASSWORD SIMULATOR */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-earth-brown/70 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-cream rounded-2xl p-6 max-w-sm text-center space-y-4 shadow-xl text-earth-brown animate-in fade-in zoom-in duration-200">
            <div className="w-12 h-12 bg-[#FAF5EA] rounded-full flex items-center justify-center mx-auto text-honey-gold">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif text-base font-bold text-earth-brown">Reset Admin Passcode</h3>
              <p className="text-xs text-earth-brown/60 leading-relaxed font-normal">
                To prevent security leaks, custom dashboard parameters cannot be reset via public e-mail flows. 
                Please look up credentials directly inside the yellow <em className="font-semibold not-italic">"Testing Credentials"</em> hint box, or consult our primary warehouse dispatch registry.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsForgotModalOpen(false)}
              className="w-full py-2.5 bg-earth-brown hover:bg-honey-gold text-white hover:text-earth-brown text-xs font-bold rounded-xl transition-all shadow cursor-pointer"
            >
              Acknowledge Hint
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
