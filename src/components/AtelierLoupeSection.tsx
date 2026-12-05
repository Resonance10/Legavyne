import { AnimatePresence, motion } from 'framer-motion';
import { Eye, ShoppingBag, Sparkles, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { type GarmentSize, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

const SERIES_PAIRS = [
  {
    id: 'lace-sequin',
    label: 'Series I • Pleated Lace & Sequin',
    twins: ['lg-002-olive', 'lg-006-rust'],
  },
  {
    id: 'zari-stripe',
    label: 'Series II • Woven Zari 3-Piece',
    twins: ['lg-003-seafoam', 'lg-004-butter'],
  },
];

export function AtelierLoupeSection() {
  const { addToCart, openProductModal } = useStore();
  const [seriesIdx, setSeriesIdx] = useState(0);
  const [twinSlot, setTwinSlot] = useState(0);
  const [macroIdx, setMacroIdx] = useState(1);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>('M');

  const [loupeActive, setLoupeActive] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 });

  const series = SERIES_PAIRS[seriesIdx];
  const currentId = series.twins[twinSlot] ?? series.twins[0];
  const product = PRODUCTS.find((p) => p.id === currentId) ?? PRODUCTS[6];
  const twinProducts = series.twins
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const macros = product.gallery.slice(1);
  const activeMacro = macros[Math.min(macroIdx - 1, macros.length - 1)] ?? macros[0];

  const handleSeriesSwitch = (idx: number) => {
    setSeriesIdx(idx);
    setTwinSlot(0);
    setMacroIdx(1);
  };

  const handleLoupeMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLoupePos({ x, y });
  };

  return (
    <section
      id="atelier"
      className="relative py-20 md:py-28 bg-[#1A1718] text-[#FCF9F8] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-1/4 w-[560px] h-[560px] rounded-full opacity-22 blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: product.swatchHex }}
      />

      <div className="max-w-[1440px] mx-auto px-5 md:px-10 relative z-10">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D79D96] mb-2">
              <Sparkles size={11} />
              Chapter II — The LG-Series Haute Atelier
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] font-light">
              Inspect Every <span className="italic text-[#D79D96]">Thread &amp; Lace</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SERIES_PAIRS.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => handleSeriesSwitch(idx)}
                className={`px-5 py-2.5 rounded-full text-[10.5px] font-mono tracking-[0.14em] uppercase transition-all cursor-pointer border ${
                  seriesIdx === idx
                    ? 'bg-[#FCF9F8] text-[#1A1718] border-[#FCF9F8]'
                    : 'bg-white/[0.04] text-[#F5ECEB]/75 border-white/15 hover:border-[#D79D96]/50'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Soft Curated 2-Column Atelier Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 p-3 bg-[#241F20] border border-[#D79D96]/25 rounded-3xl shadow-2xl flex flex-col">
              <div className="relative flex-1 min-h-[460px] max-h-[680px] rounded-2xl overflow-hidden bg-[#1e1b18]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={product.id}
                    src={product.primaryImage}
                    alt={product.name}
                    initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                    animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#1A1718]/85 backdrop-blur-md border border-[#D79D96]/35 font-mono text-[10px] tracking-[0.2em] uppercase text-[#D79D96]">
                  PLATE {product.sku}
                </div>

                <button
                  onClick={() => openProductModal(product)}
                  data-cursor="FULL GALLERY"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FCF9F8]/95 text-[#1A1718] hover:bg-[#D79D96] text-[10px] font-mono uppercase tracking-[0.18em] backdrop-blur-md transition-colors cursor-pointer"
                >
                  <Eye size={13} />
                  <span>Full Details</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <div
                onMouseEnter={() => setLoupeActive(true)}
                onMouseLeave={() => setLoupeActive(false)}
                onMouseMove={handleLoupeMove}
                data-cursor="ZOOM LOUPE"
                className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden bg-[#1e1b18] border border-[#D79D96]/30 cursor-crosshair select-none"
              >
                {activeMacro && (
                  <>
                    <img
                      src={activeMacro.url}
                      alt={activeMacro.label}
                      className="w-full h-full object-cover"
                    />

                    {loupeActive && (
                      <div
                        className="hidden md:flex items-center justify-center pointer-events-none absolute w-44 h-44 rounded-full border-2 border-[#D79D96] shadow-[0_15px_45px_rgba(0,0,0,0.75)] -translate-x-1/2 -translate-y-1/2 z-20"
                        style={{
                          left: `${loupePos.x}%`,
                          top: `${loupePos.y}%`,
                          backgroundImage: `url(${activeMacro.url})`,
                          backgroundRepeat: 'no-repeat',
                          backgroundSize: '250% 250%',
                          backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                        }}
                      >
                        <span className="w-3 h-[1px] bg-[#D79D96]/50" />
                        <span className="absolute h-3 w-[1px] bg-[#D79D96]/50" />
                      </div>
                    )}

                    <div className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-[#1A1718]/80 backdrop-blur-md border border-[#D79D96]/30 text-[9.5px] font-mono uppercase tracking-[0.18em] text-[#D79D96]">
                      {activeMacro.label}
                    </div>

                    <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1A1718]/80 backdrop-blur-md border border-[#D79D96]/30 text-[9.5px] font-mono uppercase tracking-[0.18em] text-[#F5ECEB]">
                      <ZoomIn size={11} className="text-[#D79D96]" />
                      <span className="hidden md:inline">Hover to Magnify 2.5×</span>
                      <span className="md:hidden">Detail Plate</span>
                    </div>
                  </>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {macros.map((m, idx) => {
                  const targetIdx = idx + 1;
                  const active = activeMacro?.url === m.url;
                  return (
                    <button
                      key={m.url}
                      onClick={() => setMacroIdx(targetIdx)}
                      className={`group flex items-center gap-2.5 p-2 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-white/10 border-[#D79D96] text-white'
                          : 'bg-white/[0.03] border-white/10 text-white/65 hover:bg-white/[0.07]'
                      }`}
                    >
                      <img
                        src={m.url}
                        alt={m.label}
                        className="w-10 h-10 rounded-xl object-cover shrink-0 border border-white/10"
                      />
                      <span className="text-[11px] font-light leading-tight line-clamp-2">
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/12 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D79D96]">
                    {product.category} • {product.colorName}
                  </div>
                  <h3 className="font-serif text-3xl text-[#FCF9F8] mt-1 font-light">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#F5ECEB]/70 mt-1.5 max-w-xl leading-relaxed font-light">
                    {product.fabric} — {product.craftNote}.
                  </p>
                </div>

                <div className="text-right">
                  <div className="font-mono text-2xl font-semibold text-[#FCF9F8]">
                    ₹{product.price}
                  </div>
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#D79D96]">
                    Atelier Direct
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  {twinProducts.map((twin, idx) => (
                    <button
                      key={twin.id}
                      onClick={() => setTwinSlot(idx)}
                      className={`inline-flex items-center gap-2 pl-2.5 pr-4 py-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                        twinSlot === idx
                          ? 'border-[#D79D96] bg-white/10 text-white'
                          : 'border-white/15 bg-transparent text-white/60 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/30"
                        style={{ backgroundColor: twin.swatchHex }}
                      />
                      <span>{twin.colorName}</span>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/12">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-8 h-8 rounded-full font-mono text-[10.5px] transition-colors cursor-pointer ${
                          selectedSize === s
                            ? 'bg-[#D79D96] text-[#1A1718] font-semibold'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => addToCart(product, selectedSize, true)}
                    data-cursor="ADD TO BAG"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#9E5657] hover:bg-[#D79D96] hover:text-[#1A1718] text-white text-[10.5px] font-mono uppercase tracking-[0.18em] transition-colors cursor-pointer"
                  >
                    <ShoppingBag size={13} />
                    <span>Add ({selectedSize})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
