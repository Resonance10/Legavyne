import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export function SearchModal() {
  const { isSearchOpen, setSearchOpen, openProductModal } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const matches = PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.colorName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center pt-16 px-4" role="dialog" aria-modal="true" aria-label="Search garments">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#1A1718]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="relative z-10 w-full max-w-2xl bg-[#FCF9F8] rounded-3xl shadow-2xl border border-[#1A1718]/12 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-[#1A1718]/10">
              <Search size={18} className="text-[#6E6061]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by shade, style code (LG-002), organza, coat set..."
                className="flex-1 bg-transparent text-sm text-[#1A1718] placeholder:text-[#6E6061] focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 rounded-full hover:bg-[#F5ECEB] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSearchOpen(false);
                    openProductModal(item);
                  }}
                  className="flex items-center gap-3.5 p-2.5 rounded-2xl bg-white hover:bg-[#F5ECEB] border border-[#1A1718]/8 transition-colors text-left cursor-pointer"
                >
                  <img
                    src={item.primaryImage}
                    alt={item.name}
                    className="w-14 h-18 rounded-xl object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[#9E5657]">{item.sku}</div>
                    <div className="font-serif text-lg text-[#1A1718] truncate">{item.name}</div>
                    <div className="font-mono text-xs text-[#6E6061]">₹{item.price}</div>
                  </div>
                </button>
              ))}

              {matches.length === 0 && (
                <div className="col-span-full py-10 text-center text-sm text-[#6E6061]">
                  No pieces matched “{query}”. Try “Teal”, “Lace”, “Anarkali”, or “LG-003”.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
