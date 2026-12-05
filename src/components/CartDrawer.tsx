import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  buildCartOrderText,
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

const FREE_SHIPPING_THRESHOLD = 999;

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    cartMrpSavings,
    notify,
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderId, setOrderId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / GPay / PhonePe');
  const [notes, setNotes] = useState('');
  const [lastOrderText, setLastOrderText] = useState('');
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  useEffect(() => {
    if (!isCartOpen && step === 'confirmed') {
      setStep('bag');
    }
  }, [isCartOpen, step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const shippingCost = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 79;
  const grandTotal = cartSubtotal + shippingCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !address.trim() || !phone.trim()) {
      notify('Please fill in your name, phone number, and delivery address.');
      return;
    }

    const generated = `LG-${Math.floor(100000 + Math.random() * 899999)}`;
    const text = buildCartOrderText(
      cart,
      {
        name: customerName.trim(),
        address: address.trim(),
        phone: phone.trim(),
        paymentMethod,
        notes,
      },
      cartSubtotal,
      cartMrpSavings,
      shippingCost,
      grandTotal,
      generated
    );
    const url = buildWhatsAppUrl(text);

    setOrderId(generated);
    setLastOrderText(text);
    setLastWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    clearCart();
    setStep('confirmed');
  };

  const handleCopySummary = async () => {
    if (!lastOrderText) return;
    try {
      await navigator.clipboard.writeText(lastOrderText);
      notify('Order details copied to clipboard');
    } catch {
      notify('Use the button below to open WhatsApp directly');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#1A1718]/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#FCF9F8] text-[#1A1718] h-full shadow-2xl border-l border-[#D79D96]/25 flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#1A1718]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={17} strokeWidth={1.6} />
                <h2 className="font-serif text-2xl font-normal">
                  {step === 'bag' && 'Your Atelier Bag'}
                  {step === 'checkout' && 'WhatsApp Order Details'}
                  {step === 'confirmed' && 'Order Ready on WhatsApp'}
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full hover:bg-[#F5ECEB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            {step !== 'confirmed' && (
              <div className="px-6 py-3 bg-[#F5ECEB] border-b border-[#1A1718]/8">
                <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck size={13} className="text-[#9E5657]" />
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD
                      ? 'Complimentary Express Delivery Unlocked!'
                      : `Add ₹${FREE_SHIPPING_THRESHOLD - cartSubtotal} more for Free Express Delivery`}
                  </span>
                  <span className="font-mono text-[10px] text-[#6E6061]">
                    {freeShippingProgress}%
                  </span>
                </div>
                <div className="w-full h-1 rounded-full bg-[#1A1718]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#D79D96] transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'confirmed' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/15 text-[#15803D] flex items-center justify-center">
                    <CheckCircle2 size={32} strokeWidth={1.6} />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#6E6061]">
                    Order Reference • {orderId}
                  </span>
                  <h3 className="font-serif text-3xl text-[#1A1718]">
                    Thank you, {customerName || 'Guest'}!
                  </h3>
                  <p className="text-xs text-[#6E6061] max-w-xs leading-relaxed font-light">
                    Your itemized order for <strong className="text-[#1A1718]">{address}</strong> has
                    been formatted for our WhatsApp Atelier Desk ({WHATSAPP_DISPLAY}). Please hit{' '}
                    <strong className="text-[#1A1718]">Send</strong> inside WhatsApp to complete.
                  </p>

                  <div className="w-full max-w-xs space-y-2.5 pt-2">
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#1A1718] hover:bg-[#9E5657] text-[#FCF9F8] text-[10.5px] font-mono uppercase tracking-[0.18em] transition-colors"
                    >
                      <MessageCircle size={14} />
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink size={12} />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#1A1718]/16 hover:border-[#1A1718] text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#1A1718] cursor-pointer"
                    >
                      <Copy size={12} />
                      <span>Copy Order Summary</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep('bag');
                        setCartOpen(false);
                      }}
                      className="w-full pt-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E6061] hover:text-[#1A1718] cursor-pointer"
                    >
                      Continue Browsing →
                    </button>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F5ECEB] flex items-center justify-center text-[#6E6061]">
                    <ShoppingBag size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#1A1718]">Your bag is currently empty</h3>
                  <p className="text-xs text-[#6E6061] max-w-xs leading-relaxed font-light">
                    Select any kurti set, coat co-ord, or atelier macro edition to place your order
                    via WhatsApp.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-7 py-3 rounded-full bg-[#1A1718] text-[#FCF9F8] text-[10.5px] font-mono uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Browse Silhouettes
                  </button>
                </div>
              ) : step === 'bag' ? (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#1A1718]/8 shadow-xs"
                      >
                        <img
                          src={product.primaryImage}
                          alt={product.name}
                          className="w-20 h-26 rounded-xl object-cover object-top shrink-0 bg-[#F5ECEB]"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-serif text-lg text-[#1A1718] leading-tight truncate">
                                {product.name}
                              </h4>
                              <button
                                onClick={() => removeFromCart(item.productId, item.size)}
                                aria-label="Remove item"
                                className="text-[#6E6061] hover:text-[#DC2626] transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-[#6E6061]">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#F5ECEB] text-[#1A1718] font-semibold">
                                Size {item.size}
                              </span>
                              <span>•</span>
                              <span>{product.sku}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-3">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#1A1718]/12 px-2.5 py-0.5 bg-[#FCF9F8]">
                              <button
                                onClick={() => updateQuantity(item.productId, item.size, -1)}
                                aria-label="Decrease quantity"
                                className="p-1 hover:text-[#9E5657] cursor-pointer"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-mono text-xs w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.productId, item.size, 1)}
                                aria-label="Increase quantity"
                                className="p-1 hover:text-[#9E5657] cursor-pointer"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <div className="text-right font-mono">
                              <div className="text-sm font-semibold text-[#1A1718]">
                                ₹{product.price * item.quantity}
                              </div>
                              {product.mrp && (
                                <div className="text-[10px] text-[#6E6061] line-through">
                                  ₹{product.mrp * item.quantity}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="p-3.5 rounded-2xl bg-[#F5ECEB] border border-[#D79D96]/25 text-xs text-[#1A1718]/80 flex items-start gap-2.5">
                    <MessageCircle size={15} className="text-[#9E5657] shrink-0 mt-0.5" />
                    <span>
                      Your complete itemized shopping bag &amp; shipping details will be sent directly
                      to our WhatsApp order desk (<strong className="font-mono">{WHATSAPP_DISPLAY}</strong>).
                    </span>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6061] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ananya Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1718]/15 text-sm focus:outline-none focus:border-[#1A1718]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6061] mb-1.5">
                      WhatsApp / Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1718]/15 text-sm focus:outline-none focus:border-[#1A1718]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6061] mb-1.5">
                      Full Delivery Address, City &amp; PIN *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street, Area, Jaipur, 302001"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1A1718]/15 text-sm focus:outline-none focus:border-[#1A1718]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6061] mb-1.5">
                      Preferred Payment Mode
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1718]/15 text-sm focus:outline-none focus:border-[#1A1718]"
                    >
                      <option value="UPI / GPay / PhonePe">UPI / GPay / PhonePe</option>
                      <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6061] mb-1.5">
                      Tailoring / Delivery Notes (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any special request..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1A1718]/15 text-sm focus:outline-none focus:border-[#1A1718]"
                    />
                  </div>
                </form>
              )}
            </div>

            {cart.length > 0 && step !== 'confirmed' && (
              <div className="p-6 border-t border-[#1A1718]/10 bg-white space-y-4">
                <div className="space-y-1.5 text-xs">
                  {cartMrpSavings > 0 && (
                    <div className="flex justify-between text-[#9E5657] font-medium">
                      <span>Atelier Offer Savings</span>
                      <span className="font-mono">-₹{cartMrpSavings}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6E6061]">
                    <span>Express Dispatch</span>
                    <span className="font-mono">
                      {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#1A1718] pt-2 border-t border-[#1A1718]/8">
                    <span className="font-serif text-xl font-normal">Total</span>
                    <span className="font-mono">₹{grandTotal}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#1A1718] hover:bg-[#9E5657] text-[#FCF9F8] text-[11px] font-mono uppercase tracking-[0.22em] transition-colors cursor-pointer"
                  >
                    <span>Order via WhatsApp</span>
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('bag')}
                      className="px-5 py-3.5 rounded-full border border-[#1A1718]/18 text-[10.5px] font-mono uppercase tracking-[0.16em] cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#9E5657] hover:bg-[#1A1718] text-white text-[10.5px] font-mono uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      <MessageCircle size={14} />
                      <span>Send Order to WhatsApp</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
