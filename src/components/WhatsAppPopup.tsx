import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

const QUICK_PROMPTS = [
  'Help me choose a size (XS–XXL)',
  'Share real photos & delivery time',
  'I want to place a bulk / festive order',
];

const DISMISSED_KEY = 'legavyne_wa_popup_dismissed_v1';

export function WhatsAppPopup() {
  const { cartCount, setCartOpen, isCartOpen, activeProduct, isSearchOpen, isSizeGuideOpen } =
    useStore();
  const [open, setOpen] = useState(false);
  const [customNote, setCustomNote] = useState('');

  // Gently present the WhatsApp concierge popup once per session after initial entrance
  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISSED_KEY) === '1') return;
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, []);

  // Keep popup tucked away while another modal or drawer is open
  const otherOverlayOpen = Boolean(isCartOpen || activeProduct || isSearchOpen || isSizeGuideOpen);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      customNote.trim() ||
      'Hello LEGAVYNE Atelier, I would love personal styling or ordering assistance.';
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setCustomNote('');
  };

  if (otherOverlayOpen) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[65] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="Legavyne WhatsApp Concierge"
            className="w-[calc(100vw-2.5rem)] max-w-[340px] rounded-3xl bg-[#FCF9F8] text-[#1A1718] shadow-[0_24px_65px_rgba(24,21,18,0.28)] border border-[#D79D96]/35 overflow-hidden"
          >
            {/* Dark Atelier Header */}
            <div className="px-5 py-4 bg-[#1A1718] text-[#FCF9F8] flex items-center justify-between border-b border-[#D79D96]/25">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
                </span>
                <div>
                  <div className="font-serif text-lg leading-none">Legavyne Concierge</div>
                  <div className="font-mono text-[9.5px] tracking-[0.16em] text-[#D79D96] mt-0.5">
                    {WHATSAPP_DISPLAY}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Dismiss WhatsApp popup"
                className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-[#F5ECEB]/75 hover:text-white transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Greeting & Quick Topics */}
            <div className="p-4 space-y-3">
              <div className="p-3.5 rounded-2xl bg-[#F5ECEB] border border-[#1A1718]/8 text-xs text-[#1A1718]/85 leading-relaxed">
                <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#9E5657] mb-1">
                  <Sparkles size={10} />
                  Direct Order &amp; Styling Desk
                </span>
                Message us directly on WhatsApp for instant size guidance, custom sets, or quick
                bag checkout.
              </div>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setCartOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[#9E5657] text-white text-[10.5px] font-mono uppercase tracking-[0.16em] hover:bg-[#1A1718] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag size={13} />
                    <span>Send Your Bag ({cartCount})</span>
                  </span>
                  <span>→</span>
                </button>
              )}

              <div className="space-y-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <a
                    key={prompt}
                    href={buildWhatsAppUrl(`Hello LEGAVYNE Atelier, ${prompt}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#F5ECEB] border border-[#1A1718]/8 text-[11.5px] text-[#1A1718] transition-colors"
                  >
                    {prompt} →
                  </a>
                ))}
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Write a message..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#1A1718]/15 text-xs focus:outline-none focus:border-[#1A1718]"
                />
                <button
                  type="submit"
                  aria-label="Send message to WhatsApp"
                  className="w-9 h-9 rounded-full bg-[#1A1718] hover:bg-[#9E5657] text-[#FCF9F8] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send size={13} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Floating Concierge Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp Concierge' : 'Open WhatsApp Order Concierge'}
        className="inline-flex items-center gap-2.5 px-4.5 py-3 rounded-full bg-[#1A1718] hover:bg-[#9E5657] text-[#FCF9F8] border border-[#D79D96]/45 shadow-2xl transition-colors cursor-pointer"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
        </span>
        <MessageCircle size={16} className="text-[#D79D96]" />
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em]">
          WhatsApp Order
        </span>
      </button>
    </div>
  );
}
