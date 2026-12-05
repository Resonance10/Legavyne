import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpDown, Check, Heart, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type GarmentSize, PRODUCTS, type ProductCategory } from '../data/products';
import { useStore } from '../context/StoreContext';

type FilterTab = 'All' | ProductCategory | 'Saved';
type SortMode = 'featured' | 'price-asc' | 'price-desc';

const FILTER_TABS: FilterTab[] = [
  'All',
  'Kurti Sets',
  'Single Kurtis',
  'Coat Sets',
  'Atelier Editions',
  'Saved',
];

const FEATURED_WIDE_IDS = new Set(['lv-04-plum', 'lg-003-seafoam']);

export function CollectionGrid() {
  const { openProductModal, addToCart, toggleWishlist, isWishlisted, wishlist } = useStore();
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 360);
    return () => window.clearTimeout(t);
  }, [activeTab, sortMode]);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((item) => {
      if (activeTab === 'All') return true;
      if (activeTab === 'Saved') return wishlist.includes(item.id);
      return item.category === activeTab || item.tags.includes(activeTab);
    });

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeTab, sortMode, wishlist]);

  const handleQuickSize = (e: React.MouseEvent, productId: string, size: GarmentSize) => {
    e.stopPropagation();
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) addToCart(product, size, true);
  };

  const allowAsymmetric = activeTab === 'All' && sortMode === 'featured';

  return (
    <section id="collection" className="py-20 md:py-28 bg-[#FCF9F8]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#1A1718]/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-6 h-[1px] bg-[#D79D96]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#9E5657]">
                Chapter III — Complete Archive (10 Silhouettes)
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1718] leading-none font-light">
              Curated <span className="italic">Collection</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 justify-between lg:justify-end">
            <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#F5ECEB] border border-[#1A1718]/8">
              {FILTER_TABS.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-4 py-1.5 rounded-full text-[10.5px] font-mono tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      isSelected ? 'text-[#FCF9F8]' : 'text-[#6E6061] hover:text-[#1A1718]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="collectionTabPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#1A1718] z-0"
                      />
                    )}
                    <span className="relative z-10">
                      {tab}
                      {tab === 'Saved' && wishlist.length > 0 ? ` (${wishlist.length})` : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1A1718]/15 bg-white/85">
              <ArrowUpDown size={12} className="text-[#6E6061]" />
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort products"
                className="bg-transparent text-[11px] font-mono uppercase tracking-[0.08em] text-[#1A1718] focus:outline-none cursor-pointer"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl text-[#6E6061]">No pieces saved yet.</p>
            <button
              onClick={() => setActiveTab('All')}
              className="mt-4 px-7 py-3 rounded-full bg-[#1A1718] text-[#FCF9F8] text-[10.5px] font-mono uppercase tracking-[0.2em] cursor-pointer"
            >
              View All 10 Silhouettes
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12 pt-10 grid-flow-dense"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const saved = isWishlisted(product.id);
                const discountPct =
                  product.mrp && product.mrp > product.price
                    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
                    : null;

                const isWideFeature = allowAsymmetric && FEATURED_WIDE_IDS.has(product.id);

                if (isWideFeature) {
                  return (
                    <motion.article
                      layout
                      key={product.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.38 }}
                      onClick={() => openProductModal(product)}
                      data-cursor="VIEW SPOTLIGHT"
                      className="sm:col-span-2 group cursor-pointer grid grid-cols-1 sm:grid-cols-12 rounded-3xl overflow-hidden bg-[#F5ECEB]/65 border border-[#D79D96]/30 shadow-sm hover:shadow-[0_24px_55px_rgba(24,21,18,0.1)] transition-shadow duration-500"
                    >
                      <div className="sm:col-span-6 relative aspect-[3/4.2] sm:aspect-auto sm:h-full overflow-hidden bg-[#F5ECEB]">
                        <img
                          src={product.primaryImage}
                          alt={product.name}
                          className="w-full h-full object-cover object-top transition-all duration-700 couture-ease group-hover:opacity-0 group-hover:scale-[1.04]"
                        />
                        <img
                          src={product.secondaryImage}
                          alt={`${product.name} macro view`}
                          className="absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-[1.05] transition-all duration-700 couture-ease group-hover:opacity-100 group-hover:scale-100"
                        />
                        <div className="card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100" />
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1A1718]/85 text-[#D79D96] font-mono text-[9.5px] uppercase tracking-[0.18em]">
                          Centerpiece • {product.sku}
                        </span>
                      </div>

                      <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E5657]">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/20"
                                style={{ backgroundColor: product.swatchHex }}
                              />
                              {product.colorName}
                            </span>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleWishlist(product.id);
                              }}
                              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                              className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                                saved
                                  ? 'bg-[#9E5657] border-[#9E5657] text-white'
                                  : 'bg-white border-[#1A1718]/12 text-[#1A1718]'
                              }`}
                            >
                              <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
                            </button>
                          </div>

                          <div>
                            <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1718] group-hover:text-[#9E5657] transition-colors leading-tight font-normal">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#6E6061] mt-1 font-light">
                              {product.subtitle}
                            </p>
                          </div>

                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xl font-semibold text-[#1A1718]">
                              ₹{product.price}
                            </span>
                            {product.mrp && (
                              <span className="font-mono text-xs text-[#6E6061] line-through">
                                ₹{product.mrp}
                              </span>
                            )}
                            {discountPct && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#9E5657]/12 text-[#9E5657] font-mono text-[9.5px] font-semibold">
                                -{discountPct}%
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-[#1A1718]/75 leading-relaxed font-light">
                            {product.description}
                          </p>

                          <div className="space-y-1.5 pt-1">
                            {product.includes.map((inc) => (
                              <div
                                key={inc}
                                className="flex items-center gap-2 text-[11px] text-[#6E6061]"
                              >
                                <Check size={11} className="text-[#9E5657] shrink-0" />
                                <span>{inc}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div
                          data-no-cursor
                          onClick={(e) => e.stopPropagation()}
                          className="pt-4 border-t border-[#1A1718]/10 space-y-2"
                        >
                          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6E6061]">
                            Quick Add Size
                          </div>
                          <div className="grid grid-cols-5 gap-1.5">
                            {product.sizes.slice(0, 5).map((sz) => (
                              <button
                                key={sz}
                                onClick={(e) => handleQuickSize(e, product.id, sz)}
                                className="py-2 rounded-full bg-white border border-[#1A1718]/10 hover:bg-[#1A1718] hover:text-[#FCF9F8] font-mono text-[10px] font-medium text-[#1A1718] transition-colors cursor-pointer"
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.38 }}
                    onClick={() => openProductModal(product)}
                    data-cursor="VIEW DETAILS"
                    className="group cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[3/4.4] rounded-3xl overflow-hidden bg-[#F5ECEB] border border-[#1A1718]/10 shadow-sm transition-shadow duration-500 group-hover:shadow-[0_24px_55px_rgba(24,21,18,0.12)]">
                      <img
                        src={product.primaryImage}
                        alt={product.name}
                        className="w-full h-full object-cover object-top transition-all duration-700 couture-ease group-hover:opacity-0 group-hover:scale-[1.04]"
                      />
                      <img
                        src={product.secondaryImage}
                        alt={`${product.name} detail view`}
                        className="absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-[1.05] transition-all duration-700 couture-ease group-hover:opacity-100 group-hover:scale-100"
                      />
                      <div className="card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
                        <div className="flex flex-col gap-1.5">
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FCF9F8]/92 backdrop-blur-md text-[9.5px] font-mono uppercase tracking-[0.18em] text-[#1A1718] border border-[#1A1718]/8">
                            {product.isAtelierEdition && (
                              <Sparkles size={9} className="text-[#D79D96]" />
                            )}
                            {product.sku}
                          </span>
                          {discountPct && (
                            <span className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-[#9E5657] text-white font-mono text-[9.5px] font-medium">
                              -{discountPct}%
                            </span>
                          )}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                          className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
                            saved
                              ? 'bg-[#9E5657] border-[#9E5657] text-white scale-105'
                              : 'bg-[#FCF9F8]/90 border-[#1A1718]/10 text-[#1A1718] hover:bg-white'
                          }`}
                        >
                          <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      <div
                        data-no-cursor
                        onClick={(e) => e.stopPropagation()}
                        className="absolute inset-x-2.5 bottom-2.5 p-2.5 rounded-2xl bg-[#FCF9F8]/96 backdrop-blur-md border border-[#1A1718]/10 shadow-lg md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-350 couture-ease"
                      >
                        <div className="flex items-center justify-between px-1 pb-1.5 text-[9px] font-mono uppercase tracking-[0.2em] text-[#6E6061]">
                          <span>Select Size</span>
                          <span className="text-[#D79D96]">{product.gallery.length} Angles</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1">
                          {product.sizes.slice(0, 5).map((sz) => (
                            <button
                              key={sz}
                              onClick={(e) => handleQuickSize(e, product.id, sz)}
                              className="py-1.5 rounded-full bg-[#F5ECEB] hover:bg-[#1A1718] hover:text-[#FCF9F8] font-mono text-[10px] font-medium text-[#1A1718] transition-colors cursor-pointer"
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#1A1718]/20 shrink-0"
                            style={{ backgroundColor: product.swatchHex }}
                          />
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E6061] truncate">
                            {product.colorName}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl text-[#1A1718] group-hover:text-[#9E5657] transition-colors mt-0.5 truncate font-normal">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#6E6061] truncate font-light">
                          {product.subtitle}
                        </p>
                      </div>

                      <div className="text-right shrink-0 pt-1">
                        <div className="font-mono text-sm font-semibold text-[#1A1718]">
                          ₹{product.price}
                        </div>
                        {product.mrp && (
                          <div className="font-mono text-[11px] text-[#6E6061] line-through">
                            ₹{product.mrp}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
