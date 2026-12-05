import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Ruler, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { type GarmentSize, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { buildSingleProductWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandLogo';

export function ProductModal() {
  const {
    activeProduct,
    closeProductModal,
    openProductModal,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setSizeGuideOpen,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');
  const [imageIdx, setImageIdx] = useState(0);

  useEffect(() => {
    if (activeProduct) {
      setSelectedSize(activeProduct.sizes.includes('M') ? 'M' : activeProduct.sizes[0]);
      setImageIdx(0);
    }
  }, [activeProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeProduct) closeProductModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProduct, closeProductModal]);

  if (!activeProduct) return null;

  const currentMedia = activeProduct.gallery[imageIdx] ?? activeProduct.gallery[0];
  const twinProduct = activeProduct.twinId
    ? PRODUCTS.find((p) => p.id === activeProduct.twinId)
    : undefined;
  const saved = isWishlisted(activeProduct.id);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={activeProduct.name}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProductModal}
          className="fixed inset-0 bg-[#1A1718]/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative z-10 w-full max-w-5xl bg-[#FCF9F8] text-[#1A1718] rounded-3xl overflow-hidden shadow-2xl border border-[#D79D96]/30 grid grid-cols-1 md:grid-cols-12 max-h-[92vh]"
        >
          <button
            onClick={closeProductModal}
            aria-label="Close product modal"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FCF9F8]/95 hover:bg-[#1A1718] hover:text-white border border-[#1A1718]/12 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>

          {/* Left Multi-Angle Visual Viewer */}
          <div className="md:col-span-6 bg-[#F5ECEB] p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[430px] max-h-[540px] rounded-2xl overflow-hidden bg-white/75 border border-[#1A1718]/8">
              <img
                src={currentMedia.url}
                alt={`${activeProduct.name} — ${currentMedia.label}`}
                className="w-full h-full object-contain sm:object-cover object-top"
              />
              <span className="absolute bottom-3 left-3 px-3.5 py-1 rounded-full bg-[#1A1718]/85 text-[#FCF9F8] font-mono text-[9.5px] uppercase tracking-[0.18em]">
                {currentMedia.label}
              </span>
            </div>

            {activeProduct.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {activeProduct.gallery.map((media, idx) => (
                  <button
                    key={media.url}
                    onClick={() => setImageIdx(idx)}
                    className={`shrink-0 flex items-center gap-2 pr-3.5 p-1 rounded-2xl border transition-all cursor-pointer ${
                      imageIdx === idx
                        ? 'border-[#1A1718] bg-white shadow-xs'
                        : 'border-transparent bg-white/60 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={media.url}
                      alt={media.label}
                      className="w-10 h-12 rounded-xl object-cover object-top"
                    />
                    <span className="text-[11px] font-medium whitespace-nowrap">
                      {media.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Specifications & Commerce Actions */}
          <div className="md:col-span-6 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E5657]">
                {activeProduct.isAtelierEdition && <Sparkles size={11} className="text-[#D79D96]" />}
                <span>
                  {activeProduct.sku} • {activeProduct.category}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-3xl sm:text-4xl leading-tight font-light">
                  {activeProduct.name}
                </h2>
                <p className="text-sm text-[#6E6061] mt-1 font-light">{activeProduct.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-semibold text-[#1A1718]">
                  ₹{activeProduct.price}
                </span>
                {activeProduct.mrp && (
                  <>
                    <span className="font-mono text-sm text-[#6E6061] line-through">
                      ₹{activeProduct.mrp}
                    </span>
                    <span className="px-3 py-0.5 rounded-full bg-[#9E5657]/12 text-[#9E5657] font-mono text-[10.5px] font-semibold">
                      Save ₹{activeProduct.mrp - activeProduct.price}
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#1A1718]/80 font-light">
                {activeProduct.description}
              </p>

              {twinProduct && (
                <div className="p-3.5 rounded-2xl bg-[#F5ECEB] border border-[#D79D96]/25 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full border border-black/20"
                      style={{ backgroundColor: twinProduct.swatchHex }}
                    />
                    <div className="text-xs">
                      <span className="text-[#6E6061]">Twin colorway: </span>
                      <strong className="font-medium text-[#1A1718]">
                        {twinProduct.colorName}
                      </strong>
                    </div>
                  </div>
                  <button
                    onClick={() => openProductModal(twinProduct)}
                    className="px-3.5 py-1.5 rounded-full bg-white text-[10.5px] font-mono uppercase tracking-[0.14em] border border-[#1A1718]/12 hover:bg-[#1A1718] hover:text-white transition-colors cursor-pointer"
                  >
                    Switch →
                  </button>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E6061]">
                    Select Size ({selectedSize})
                  </span>
                  <button
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-[11px] underline text-[#6E6061] hover:text-[#1A1718] cursor-pointer"
                  >
                    <Ruler size={12} />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[46px] h-10 px-3.5 rounded-full font-mono text-xs font-medium border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#1A1718] text-[#FCF9F8] border-[#1A1718]'
                          : 'bg-white text-[#1A1718] border-[#1A1718]/16 hover:border-[#D79D96]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#1A1718]/10 space-y-2 text-xs text-[#6E6061]">
                <div>
                  <strong className="text-[#1A1718] font-medium">Fabric &amp; Craft:</strong>{' '}
                  {activeProduct.fabric} ({activeProduct.craftNote})
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProduct.includes.map((inc) => (
                    <span
                      key={inc}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5ECEB] text-[#1A1718] text-[11px]"
                    >
                      <Check size={11} className="text-[#9E5657]" />
                      {inc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1A1718]/10 space-y-2.5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    addToCart(activeProduct, selectedSize, true);
                    closeProductModal();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#1A1718] hover:bg-[#9E5657] text-[#FCF9F8] border border-[#D79D96]/35 text-[11px] font-mono uppercase tracking-[0.22em] transition-colors cursor-pointer shadow-lg"
                >
                  <ShoppingBag size={14} />
                  <span>Add to Atelier Bag • ₹{activeProduct.price}</span>
                </button>

                <button
                  onClick={() => toggleWishlist(activeProduct.id)}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    saved
                      ? 'bg-[#9E5657] border-[#9E5657] text-white'
                      : 'bg-white border-[#1A1718]/18 text-[#1A1718] hover:border-[#1A1718]'
                  }`}
                >
                  <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              <a
                href={buildSingleProductWhatsAppUrl(activeProduct, selectedSize)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#1A1718]/16 hover:border-[#D79D96] bg-[#F5ECEB]/75 hover:bg-[#F5ECEB] text-[#1A1718] text-[10.5px] font-mono uppercase tracking-[0.18em] transition-colors"
              >
                <WhatsAppIcon size={15} colored />
                <span>Order Single Piece via WhatsApp ({selectedSize})</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
