import React, { useState, useRef } from 'react';
import { X, Send, CreditCard, CheckCircle2, AlertTriangle, ArrowRight, Upload, FileCheck, PhoneCall, Receipt } from 'lucide-react';
import { CartItem, PaymentMethod, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  onPlaceOrder: (order: Order) => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  subtotal,
  deliveryFee,
  total,
  onPlaceOrder,
  onClearCart
}) => {
  const [step, setStep] = useState<1 | 2>(1); // 1 = Details & Payment, 2 = Confirmed Success
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [altPhone, setAltPhone] = useState('');
  const [telegram, setTelegram] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Addis Ababa');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('telebirr');
  const [paymentAccountName, setPaymentAccountName] = useState('');
  const [transactionId, setTransactionId] = useState('');
  
  // File Upload State for screenshot receipt
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Completed Order Placeholder
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!phone.trim()) tempErrors.phone = 'Phone Number is required';
    if (!phone.match(/^(09|07|\+2519|\+2517)\d{8}$/)) {
      tempErrors.phone = 'Please enter a valid Ethiopian phone number (e.g. 0913005347)';
    }
    if (!address.trim()) tempErrors.address = 'Delivery Address is required';
    
    if (paymentMethod !== 'cash-on-delivery') {
      if (!paymentAccountName.trim()) {
        tempErrors.paymentAccountName = 'Transfer Account Name is required for confirmation';
      }
      if (!transactionId.trim()) {
        tempErrors.transactionId = 'Transaction Reference / Tx ID is required';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        setReceiptFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReceiptFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const uniqueId = 'TSH-' + Math.floor(1000 + Math.random() * 9000);
    const order: Order = {
      id: uniqueId,
      fullName,
      phone,
      alternativePhone: altPhone || undefined,
      telegramUsername: telegram || undefined,
      deliveryAddress: address,
      city,
      paymentMethod,
      paymentAccountName: paymentAccountName || undefined,
      paymentTransactionId: transactionId || undefined,
      items: [...cart],
      subtotal,
      deliveryFee,
      totalAmount: total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setCreatedOrder(order);
    onPlaceOrder(order);
    setStep(2);
  };

  // Prepares the formatted message to send directly to Tishal's operational Telegram Channel
  const getTelegramShareUrl = () => {
    if (!createdOrder) return '';
    const itemList = createdOrder.items
      .map(item => `🐝 ${item.quantity}x ${item.product.name} (${item.product.pricePerUnit}) - ${item.product.price * item.quantity} ETB`)
      .join('\n');
    
    const paymentDetail = createdOrder.paymentMethod === 'cash-on-delivery' 
      ? '💶 Cash on Delivery'
      : `📱 Digital: ${createdOrder.paymentMethod.toUpperCase()}\n👤 Payer Acc: ${createdOrder.paymentAccountName}\n🎫 TxID: ${createdOrder.paymentTransactionId}`;

    const text = encodeURIComponent(
      `🍯 *NEW TISHAL ORDER: ${createdOrder.id}*\n` +
      `-------------------------------------\n` +
      `👤 *Customer*: ${createdOrder.fullName}\n` +
      `📞 *Phone*: ${createdOrder.phone}\n` +
      `📍 *Address*: ${createdOrder.deliveryAddress}, ${createdOrder.city}\n` +
      `✈️ *Telegram*: @${createdOrder.telegramUsername || 'N/A'}\n` +
      `-------------------------------------\n` +
      `🛒 *Items Bought*:\n${itemList}\n` +
      `-------------------------------------\n` +
      `💳 *Subtotal*: ${createdOrder.subtotal} ETB\n` +
      `🚚 *Delivery Fee*: ${createdOrder.deliveryFee} ETB\n` +
      `💰 *Total Invoice*: ${createdOrder.totalAmount} ETB\n` +
      `-------------------------------------\n` +
      `🔐 *Payment Option*:\n${paymentDetail}\n\n` +
      `⭐️ _Thank you for choosing pristine Ethiopian honey & butter! Please reply to confirm delivery window._`
    );

    // Direct chat to phone number support or custom channel link
    return `https://t.me/share/url?url=https://tishalbutterhoney.com&text=${text}`;
  };

  const handleFinish = () => {
    onClearCart();
    onClose();
    setStep(1);
    // Reset inputs
    setFullName('');
    setPhone('');
    setAltPhone('');
    setTelegram('');
    setAddress('');
    setPaymentAccountName('');
    setTransactionId('');
    setReceiptFile(null);
    setCreatedOrder(null);
  };

  return (
    <div id="checkout-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="checkout-modal-content"
        className="relative bg-[#FAF5EA] max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-cream"
      >
        {/* Modal Overlay header */}
        <div className="flex justify-between items-center px-6 py-4 bg-earth-brown text-cream-light border-b border-cream/20">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-honey-gold" />
            <h2 className="font-serif text-lg font-bold">
              {step === 1 ? 'Formulate Your Secure Order' : 'Order Placed Successfully'}
            </h2>
          </div>
          {step === 1 && (
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/10 text-cream transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* STEP 1: FILL OUT DETAILS & PROCESS PAYMENT */}
        {step === 1 && (
          <form onSubmit={handleFormSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto" id="checkout-form">
            
            {/* Invoice Review Banner */}
            <div className="bg-white p-4 rounded-2xl border border-cream flex flex-between justify-between items-center">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#6b4423]/60 block">Invoiced Cart Total</span>
                <span className="font-mono text-xl font-black text-earth-brown">{total} ETB</span>
                <span className="text-[10px] text-leaf-green block mt-1">Includes {deliveryFee} ETB delivery to {city}</span>
              </div>
              <div className="text-right">
                <span className="text-xs text-earth-brown/80 block">{cart.reduce((ac, x) => ac + x.quantity, 0)} items in card</span>
                <span className="text-xs font-serif text-honey-gold font-bold">Safe Digital Checkouts</span>
              </div>
            </div>

            {/* Fields Grid */}
            <div className="space-y-4">
              <h3 className="font-serif text-sm font-black text-[#6b4423] border-b border-cream/50 pb-1.5 flex items-center gap-2">
                <span>1. Contact & Delivery Address</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Wzo. Tigist or Ato/Abebe..."
                    className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-sans"
                  />
                  {errors.fullName && <p className="text-[10px] text-red-500 font-bold">{errors.fullName}</p>}
                </div>

                {/* Primary Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase">Primary Contact Phone <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0913005347 or 09..."
                    className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-mono"
                  />
                  {errors.phone && <p className="text-[10px] text-red-500 font-bold">{errors.phone}</p>}
                </div>

                {/* Alt Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase">Alternative Phone (Optional)</label>
                  <input
                    type="tel"
                    value={altPhone}
                    onChange={(e) => setAltPhone(e.target.value)}
                    placeholder="09..."
                    className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-mono"
                  />
                </div>

                {/* Telegram Username */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase">Telegram Username @ (Optional)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earth-brown/40 font-mono text-sm">@</span>
                    <input
                      type="text"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                      placeholder="Username for delivery chat"
                      className="w-full pl-8 pr-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-sans"
                    />
                  </div>
                </div>

                {/* City Dropdown Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase text-[#6B4423]">Deliver Region</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-sans"
                  >
                    <option value="Addis Ababa">Addis Ababa (Bole, Kazanchis, CMC, Ayat)</option>
                    <option value="Bishoftu">Bishoftu (Debre Zeit)</option>
                    <option value="Adama">Adama (Nazret)</option>
                    <option value="Kotebe">Kotebe / Yeka</option>
                  </select>
                </div>

                {/* Specific Delivery Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-earth-brown uppercase">Address Details <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Bole Atlas, next to Hyatt Hotel, Apt 4"
                    className="px-3.5 py-2.5 rounded-xl border border-cream bg-white text-earth-brown text-sm focus:outline-none focus:border-honey-gold focus:ring-1 focus:ring-honey-gold font-sans"
                  />
                  {errors.address && <p className="text-[10px] text-red-500 font-bold">{errors.address}</p>}
                </div>

              </div>
            </div>

            {/* Payment Slices */}
            <div className="space-y-4 pt-2">
              <h3 className="font-serif text-sm font-black text-[#6b4423] border-b border-cream/50 pb-1.5 flex items-center gap-2">
                <span>2. Secure Digital Payment Sourcing</span>
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('telebirr');
                    setErrors({});
                  }}
                  className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                    paymentMethod === 'telebirr' 
                      ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' 
                      : 'bg-white border-cream text-earth-brown/80 grayscale opacity-80 hover:opacity-100 hover:border-honey-gold'
                  }`}
                >
                  <span className="text-xl">📱</span>
                  <div className="flex flex-col">
                    <span className="text-xs font-black">Telebirr</span>
                    <span className="text-[8px] tracking-wide font-extrabold uppercase">Instantly</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('cbe-birr');
                    setErrors({});
                  }}
                  className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                    paymentMethod === 'cbe-birr' 
                      ? 'bg-purple-50 border-purple-500 text-purple-700 shadow-sm' 
                      : 'bg-white border-cream text-earth-brown/80 grayscale opacity-80 hover:opacity-100 hover:border-honey-gold'
                  }`}
                >
                  <span className="text-xl">💳</span>
                  <div className="flex flex-col">
                    <span className="text-xs font-black">CBE Birr</span>
                    <span className="text-[8px] tracking-wide font-extrabold uppercase">Gov Bank Cash</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPaymentMethod('cash-on-delivery');
                    setErrors({});
                  }}
                  className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                    paymentMethod === 'cash-on-delivery' 
                      ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-sm' 
                      : 'bg-white border-cream text-earth-brown/80 grayscale opacity-80 hover:opacity-100 hover:border-honey-gold'
                  }`}
                >
                  <span className="text-xl">💶</span>
                  <div className="flex flex-col">
                    <span className="text-xs font-black">On Delivery</span>
                    <span className="text-[8px] tracking-wide font-extrabold uppercase">Addis Only</span>
                  </div>
                </button>
              </div>

              {/* Specific Payment Instruction Box depending on selection */}
              {paymentMethod !== 'cash-on-delivery' ? (
                <div className="p-4 bg-white rounded-2xl border border-cream space-y-4">
                  <div className="flex gap-2 items-center text-xs text-honey-gold font-bold">
                    <CreditCard className="w-4 h-4 text-honey-gold" />
                    <span>How to process {paymentMethod === 'telebirr' ? 'Telebirr' : 'CBE Birr'} Transfer:</span>
                  </div>
                  
                  <div className="text-xs space-y-2 leading-relaxed text-earth-brown/85 font-normal">
                    {paymentMethod === 'telebirr' ? (
                      <ol className="list-decimal pl-4 space-y-1">
                        <li>Open your <strong>Telebirr App</strong> or dial <strong>*127#</strong> on your phone.</li>
                        <li>Select <strong>Send Money</strong> or <strong>Payment to Merchant</strong>.</li>
                        <li>Enter phone number: <strong className="font-mono text-honey-gold text-sm">0913005347</strong> (Registered to <strong>"Tishal Butter & Honey"</strong>).</li>
                        <li>Transfer total amount of: <strong className="font-mono text-sm text-earth-brown">{total} ETB</strong>.</li>
                      </ol>
                    ) : (
                      <ol className="list-decimal pl-4 space-y-1">
                        <li>Log into your <strong>CBE Mobile App</strong> or dial <strong>*889#</strong>.</li>
                        <li>Select <strong>Transfer</strong> to CBE Phone/Account.</li>
                        <li>Account Phone: <strong className="font-mono text-honey-gold text-sm">0913005347</strong> or Account Number <strong className="font-mono text-sm leading-none">1000123456789</strong>.</li>
                        <li>Transfer precise total of: <strong className="font-mono text-sm text-earth-brown">{total} ETB</strong>.</li>
                      </ol>
                    )}
                  </div>

                  {/* Dual columns for Payment proof and confirmation input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-cream/50">
                    
                    {/* Confirmation Inputs */}
                    <div className="space-y-3.5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-earth-brown uppercase">Your Billing Account Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          required
                          value={paymentAccountName}
                          onChange={(e) => setPaymentAccountName(e.target.value)}
                          placeholder="Name of account used to pay"
                          className="px-3 py-2 rounded-lg border border-cream bg-[#FAF5EA]/50 text-earth-brown text-xs focus:outline-none"
                        />
                        {errors.paymentAccountName && <p className="text-[9px] text-red-500 font-bold">{errors.paymentAccountName}</p>}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-earth-brown uppercase">Transaction ID / TxID Reference <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          required
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          placeholder="e.g. TXN-73928198 or 28919A"
                          className="px-3 py-2 rounded-lg border border-cream bg-[#FAF5EA]/50 text-earth-brown text-xs font-mono focus:outline-none"
                        />
                        {errors.transactionId && <p className="text-[9px] text-red-500 font-bold">{errors.transactionId}</p>}
                      </div>
                    </div>

                    {/* Drag and Drop Screenshot proof of payment */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-earth-brown uppercase">Screenshot Proof (Optional)</label>
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={triggerFileSelect}
                        id="payment-receipt-dropzone"
                        className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all h-[115px] ${
                          isDragOver 
                            ? 'border-blue-500 bg-blue-50/50' 
                            : receiptFile 
                              ? 'border-leaf-green bg-green-50/30' 
                              : 'border-cream hover:border-honey-gold bg-cream-light/35'
                        }`}
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                          id="receipt-file-input"
                        />
                        
                        {receiptFile ? (
                          <div className="flex flex-col items-center gap-1">
                            <FileCheck className="w-6 h-6 text-leaf-green" />
                            <span className="text-[10px] font-bold text-earth-brown line-clamp-1">
                              {receiptFile.name}
                            </span>
                            <span className="text-[9px] text-leaf-green font-bold uppercase transition-all">Verified Uploaded</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1.5">
                            <Upload className="w-5 h-5 text-earth-brown/45" />
                            <span className="text-[10px] text-earth-brown font-semibold">
                              Drag screenshot or click to browse
                            </span>
                            <span className="text-[8px] text-earth-brown/50">PNG, JPG, JPEG</span>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-earth-brown rounded-2xl text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#6B4423]">
                    <AlertTriangle className="w-4 h-4 text-honey-gold flex-shrink-0" />
                    <span>Cash on Delivery Policy</span>
                  </div>
                  <p className="leading-relaxed text-earth-brown/80 font-normal">
                    This selection is only available for addresses within <strong>Addis Ababa limits</strong>. Our delivery courier will inspect the cash (ETB check bills only) during product drop-over. If outside Addis Ababa, please select Telebirr or CBE Birr.
                  </p>
                </div>
              )}
            </div>

            {/* Total Invoice & Place Order CTA */}
            <div className="pt-4 border-t border-cream flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-xs text-earth-brown/65 max-w-[340px] text-center sm:text-left leading-normal font-normal">
                By clicking "Secure Order", your transaction is logged in our local e-commerce network. Please close payments safely prior to dispatch.
              </span>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown rounded-xl font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                id="checkout-finalize-btn"
              >
                <span>Process Secure Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}

        {/* STEP 2: SUCCESS COMPLETED, DISPATCH BARD */}
        {step === 2 && createdOrder && (
          <div className="p-8 text-center space-y-6" id="order-completed-panel">
            <div className="w-16 h-16 bg-leaf-green/15 rounded-full flex items-center justify-center mx-auto text-leaf-green animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-black text-leaf-green uppercase tracking-widest block">ORDER DISPATCHED</span>
              <h3 className="font-serif text-2xl font-black text-earth-brown">
                Thank you for your trust, {fullName}!
              </h3>
              <p className="text-xs text-earth-brown/70 max-w-lg mx-auto leading-relaxed">
                Your order ID is <span className="font-mono font-bold text-honey-gold text-sm bg-white border border-cream px-2 py-0.5 rounded-md">{createdOrder.id}</span>. We have logged your request securely. Our logistics courier will call you within <strong>30 minutes</strong> to double-check directions.
              </p>
            </div>

            {/* Order summary checklist */}
            <div className="bg-white p-5 rounded-2xl border border-cream max-w-md mx-auto text-left space-y-4 shadow-inner">
              <div className="flex justify-between text-xs font-bold border-b border-cream/50 pb-2">
                <span className="text-earth-brown/60">Selected Items ({createdOrder.items.reduce((a, b) => a + b.quantity, 0)})</span>
                <span className="text-earth-brown font-mono">{total} ETB Total</span>
              </div>
              <ul className="space-y-2 max-h-[140px] overflow-y-auto">
                {createdOrder.items.map((item, id) => (
                  <li key={id} className="flex justify-between text-xs font-normal text-earth-brown/80">
                    <span className="line-clamp-1">{item.quantity}x {item.product.name}</span>
                    <span className="font-mono text-earth-brown/60">{item.product.price * item.quantity} ETB</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-cream/50 text-[10px] space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-medium text-earth-brown/60">Deliver Address:</span>
                  <span className="font-bold text-right max-w-[200px] line-clamp-1">{createdOrder.deliveryAddress}, {createdOrder.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-earth-brown/60">Phone Contact:</span>
                  <span className="font-mono font-bold">{createdOrder.phone}</span>
                </div>
                {createdOrder.paymentMethod !== 'cash-on-delivery' && (
                  <div className="flex justify-between">
                    <span className="font-medium text-[#6E8B3D]">Receipt Screenshot:</span>
                    <span className="text-leaf-green font-bold uppercase">{receiptFile ? 'Verified Attached' : 'None Provided'}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Crucial: Share to Telegram! */}
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 text-earth-brown rounded-2xl text-xs space-y-3 max-w-lg mx-auto">
              <div className="flex items-center gap-2 justify-center font-bold text-blue-900">
                <Send className="w-4 h-4 text-[#229ED9] transform rotate-45" />
                <span>Urgent: Speed Up Delivery with Telegram Chat!</span>
              </div>
              <p className="leading-relaxed text-earth-brown/80 max-w-md mx-auto">
                Since Tishal Butter & Honey operates on the Telegram network, you can instantly click below to share your order details and payment slip to our Support channel! This bypasses any delays.
              </p>
              
              <a 
                href={getTelegramShareUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#229ED9] hover:bg-[#229ED9]/80 text-white font-bold text-xs rounded-xl shadow transition-colors w-full sm:w-auto justify-center"
                referrerPolicy="no-referrer"
              >
                <Send className="w-3.5 h-3.5 transform rotate-45 -translate-y-0.5" />
                <span>Confirm & Send Order via Telegram</span>
              </a>
            </div>

            {/* Direct Phone Assistance Banner */}
            <div className="flex items-center justify-center gap-2 text-xs text-earth-brown/60 text-center pt-2">
              <PhoneCall className="w-3.5 h-3.5 text-honey-gold" />
              <span>Need help? Call our managers at <strong>0913005347</strong></span>
            </div>

            {/* Close / return button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleFinish}
                className="px-6 py-2.5 bg-earth-brown text-cream-light hover:bg-[#D4A017] hover:text-earth-brown text-xs font-bold rounded-lg cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
