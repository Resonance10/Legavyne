import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Eye,
  Heart,
  Plus,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    primary: PRODUCTS[0], // LV-01 Peacock Teal
    secondary: PRODUCTS[7], // LG-006 Rust Terracotta Macro
    editorialTag: 'Signature Organza Drape',
    detailCaption: 'Sequin & Crochet Trim',
  },
  {
    primary: PRODUCTS[3], // LV-04 Plum Wine Anarkali
    secondary: PRODUCTS[6], // LG-002 Olive Lace
    editorialTag: 'Botanical Kali Craft',
    detailCaption: 'Knife-Pleat Yoke',
  },
  {
    primary: PRODUCTS[2], // LV-03 Blush Rose Zari
    secondary: PRODUCTS[8], // LG-003 Seafoam Zari
    editorialTag: 'Festive Zari Sheen',
    detailCaption: 'Woven Metallic Stripe',
  },
  {
    primary: PRODUCTS[4], // LV-05 Sage Mist Crushed Silk
    secondary: PRODUCTS[9], // LG-004 Buttercream
    editorialTag: 'Crushed Tissue Flare',
    detailCaption: 'Handloom Tassel Edge',
  },
];

export function Hero({
  ready,
  onExplore,
}: {
  ready: boolean;
  onExplore: (target: string) => void;
}) {
  const { openProductModal, addToCart, toggleWishlist, isWishlisted } = useStore();
  const rootRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlide = HERO_SLIDES[slideIdx];
  const featuredPrimary = activeSlide.primary;
  const featuredSecondary = activeSlide.secondary;
  const saved = isWishlisted(featuredPrimary.id);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (!ready || !rootRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (rootRef.current?.querySelector('.hero-line-inner')) {
        gsap.from('.hero-line-inner', {
          yPercent: 112,
          duration: 1.05,
          stagger: 0.1,
          ease: 'expo.out',
        });
      }
      if (rootRef.current?.querySelector('.hero-stagger')) {
        gsap.from('.hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.12,
        });
      }
      if (rootRef.current?.querySelector('.hero-frame')) {
        gsap.from('.hero-frame', {
          scale: 1.03,
          opacity: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'expo.out',
        });
      }
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [ready]);

  const stepSlide = (delta: number) => {
    setSlideIdx((prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-screen pt-24 pb-10 lg:pt-28 lg:pb-12 overflow-hidden grain-overlay flex flex-col justify-between"
    >
      {/* Ambient Silk Wash */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[640px] h-[640px] rounded-full opacity-20 blur-[125px] transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle, ${featuredPrimary.ambientHex} 0%, transparent 68%)`,
        }}
      />

      {/* Scroll-Scrubbed Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[16%] -left-[4%] whitespace-nowrap font-serif italic text-[17vw] lg:text-[12vw] leading-none text-[#1A1718]/[0.028] select-none"
      >
        MAISON LEGAVYNE — EDITION I
      </div>

      {/* 3-Zone Architectural Grid (Zero Overlapping Cards) */}
      <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch relative z-10 my-auto">
        {/* Zone 1: Left Editorial Manifesto Rail (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4 lg:pr-6 lg:border-r lg:border-[#1A1718]/10 space-y-8">
          <div className="space-y-6">
            <div className="hero-stagger flex items-center gap-4">
              <span className="w-8 h-[1px] bg-[#D79D96]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#6E6061]">
                Atelier Edition I • Jaipur &amp; Mumbai
              </span>
            </div>

            <h1 className="font-serif text-[clamp(3.2rem,6vw,5.65rem)] leading-[0.89] tracking-[-0.025em] text-[#1A1718] font-light">
              <span className="block overflow-hidden">
                <span className="hero-line-inner block">Timeless</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line-inner block italic text-[#9E5657]">Craft,</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line-inner block">Modern Poise.</span>
              </span>
            </h1>

            <p className="hero-stagger max-w-md text-[15px] leading-[1.72] text-[#6E6061] font-light">
              Contemporary Indian ethnic prêt tailored for effortless grace. Explore hand-finished
              crochet lace, luminous zari stripes, and botanical organza drapes across 10 curated
              silhouettes.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => onExplore('#collection')}
                data-cursor="SHOP NOW"
                className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#1A1718] text-[#FCF9F8] border border-[#D79D96]/35 text-[10.5px] font-mono uppercase tracking-[0.22em] hover:bg-[#9E5657] transition-colors duration-300 cursor-pointer shadow-lg shadow-[#1A1718]/12"
              >
                <span className="card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100" />
                <span>Explore Collection</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button
                onClick={() => onExplore('#atelier')}
                className="px-5 py-3.5 rounded-full border border-[#1A1718]/15 bg-[#F5ECEB]/70 hover:bg-[#F5ECEB] text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#1A1718] hover:text-[#9E5657] transition-colors cursor-pointer"
              >
                Atelier Macro Craft →
              </button>
            </div>
          </div>

          {/* Clean Plate Selector Controls */}
          <div className="hero-stagger pt-6 border-t border-[#1A1718]/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6E6061]">
                Look Plate {String(slideIdx + 1).padStart(2, '0')} /{' '}
                {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous look plate"
                  className="w-8 h-8 rounded-full border border-[#1A1718]/16 hover:border-[#1A1718] hover:bg-[#1A1718] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft size={13} />
                </button>
                <button
                  onClick={() => stepSlide(1)}
                  aria-label="Next look plate"
                  className="w-8 h-8 rounded-full border border-[#1A1718]/16 hover:border-[#1A1718] hover:bg-[#1A1718] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="grid grid-cols-4 gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIdx;
                return (
                  <button
                    key={slide.primary.id}
                    onClick={() => setSlideIdx(idx)}
                    data-cursor="SELECT PLATE"
                    className={`relative p-2.5 rounded-2xl border text-left transition-all cursor-pointer overflow-hidden ${
                      isActive
                        ? 'bg-[#1A1718] text-[#FCF9F8] border-[#D79D96]/60 shadow-md'
                        : 'bg-[#F5ECEB]/70 hover:bg-[#F5ECEB] text-[#1A1718] border-[#1A1718]/10'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                      {slide.primary.sku}
                    </div>
                    <div className="font-mono text-[11px] font-semibold mt-0.5">
                      ₹{slide.primary.price}
                    </div>
                    {isActive && (
                      <motion.span
                        layoutId="heroMoodBar"
                        className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#D79D96]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Zone 2: Center Pure Unobstructed Editorial Arch Portrait (4 Cols) */}
        <div className="lg:col-span-4 flex items-center justify-center">
          <div
            onClick={() => openProductModal(featuredPrimary)}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            data-cursor="VIEW PLATE"
            className="hero-frame relative w-full max-w-[400px] aspect-[3/4.85] rounded-t-[200px] rounded-b-3xl overflow-hidden bg-[#F5ECEB] shadow-[0_30px_75px_rgba(24,21,18,0.14)] border border-[#D79D96]/30 cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={featuredPrimary.id}
                src={featuredPrimary.primaryImage}
                alt={featuredPrimary.name}
                initial={{ opacity: 0, scale: 1.05, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.78, ease: [0.19, 1, 0.22, 1] }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Zone 3: Dedicated Side Detail & Specification Rail (3 Cols - Zero Overlap!) */}
        <div className="lg:col-span-3 flex flex-col justify-between py-2 lg:py-4 lg:pl-6 lg:border-l lg:border-[#1A1718]/10 gap-6">
          {/* Top Macro Detail Plate */}
          <div className="hero-frame space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#6E6061]">
              <span>Atelier Macro</span>
              <span className="text-[#9E5657]">{featuredSecondary.sku}</span>
            </div>

            <div
              onClick={() => openProductModal(featuredSecondary)}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              data-cursor="INSPECT MACRO"
              className="aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#F5ECEB] p-2.5 border border-[#D79D96]/30 cursor-pointer group shadow-lg"
            >
              <div className="relative w-full h-full overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={featuredSecondary.id}
                    src={featuredSecondary.secondaryImage}
                    alt={featuredSecondary.name}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </AnimatePresence>
              </div>
            </div>
            <div className="text-xs text-[#6E6061] font-light">{activeSlide.detailCaption}</div>
          </div>

          {/* Middle Active Plate Dossier & Actions */}
          <div className="hero-frame p-5 rounded-3xl bg-[#F5ECEB]/70 border border-[#1A1718]/10 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#9E5657]">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/20"
                  style={{ backgroundColor: featuredPrimary.swatchHex }}
                />
                {featuredPrimary.sku} • {featuredPrimary.colorName}
              </span>

              <button
                onClick={() => toggleWishlist(featuredPrimary.id)}
                aria-label="Save look"
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#9E5657] border-[#9E5657] text-white'
                    : 'bg-white border-[#1A1718]/15 text-[#1A1718]'
                }`}
              >
                <Heart size={13} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-[#1A1718] leading-tight font-normal">
                {featuredPrimary.name}
              </h2>
              <p className="text-[11px] text-[#6E6061] mt-1 font-light line-clamp-2">
                {featuredPrimary.fabric}
              </p>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-lg font-semibold text-[#1A1718]">
                ₹{featuredPrimary.price}
              </span>
              {featuredPrimary.mrp && (
                <span className="font-mono text-xs text-[#6E6061] line-through">
                  ₹{featuredPrimary.mrp}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  const sz = featuredPrimary.sizes.includes('M')
                    ? 'M'
                    : featuredPrimary.sizes[0];
                  addToCart(featuredPrimary, sz, true);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#1A1718] text-[#FCF9F8] hover:bg-[#9E5657] font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Plus size={11} />
                <span>Bag (M)</span>
              </button>
              <button
                onClick={() => openProductModal(featuredPrimary)}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-[#1A1718]/16 hover:border-[#1A1718] bg-white text-[#1A1718] font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Eye size={11} />
                <span>Details</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Discovery Footer Bar */}
      <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 pt-5 mt-4 border-t border-[#1A1718]/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[#6E6061] relative z-10">
        <button
          onClick={() => onExplore('#runway')}
          className="inline-flex items-center gap-3 hover:text-[#1A1718] transition-colors cursor-pointer group"
        >
          <span className="w-6 h-6 rounded-full border border-[#D79D96]/60 flex items-center justify-center group-hover:bg-[#1A1718] group-hover:text-white transition-colors">
            <ArrowDown size={11} className="animate-bounce" />
          </span>
          <span>Descend to Capsule Runway</span>
        </button>
        <span className="hidden sm:inline">Traditional Look • Modern Vibe • ₹599 – ₹1,199</span>
      </div>
    </section>
  );
}
