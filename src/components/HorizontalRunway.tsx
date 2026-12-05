import { ArrowUpRight, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS, type Product } from '../data/products';
import { useStore } from '../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalRunway() {
  const { openProductModal, addToCart } = useStore();
  const runwayItems = PRODUCTS.slice(0, 6);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mm = gsap.matchMedia();

    if (!prefersReduced) {
      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section || track.children.length === 0) return;

        const cards = track.querySelectorAll<HTMLElement>('.runway-card');
        const qSkew = gsap.quickTo(cards, 'skewX', {
          duration: 0.45,
          ease: 'power2.out',
        });

        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getScrollAmount() + 280}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                runwayItems.length - 1,
                Math.floor(self.progress * runwayItems.length)
              );
              setActiveIdx(idx);

              const v = Math.max(-3, Math.min(3, self.getVelocity() / -540));
              qSkew(v);

              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, self.progress)})`;
              }
            },
          },
        });

        return () => {
          tween.kill();
        };
      });
    }

    return () => mm.revert();
  }, [runwayItems.length]);

  const activeLook = runwayItems[activeIdx] ?? runwayItems[0];

  const handleQuickAdd = (e: React.MouseEvent, item: Product) => {
    e.stopPropagation();
    const defaultSize = item.sizes.includes('M') ? 'M' : item.sizes[0];
    addToCart(item, defaultSize, true);
  };

  return (
    <section
      id="runway"
      ref={sectionRef}
      className="relative py-16 md:py-0 md:h-screen flex flex-col justify-center overflow-hidden transition-colors duration-700"
      style={{
        background: `linear-gradient(135deg, #FCF9F8 0%, ${activeLook.ambientHex}20 100%)`,
      }}
    >
      {/* Header */}
      <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 mb-6 md:mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-6 h-[1px] bg-[#D79D96]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#9E5657]">
              Chapter I — Exhibition Runway
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1718] leading-none font-light">
            On-Model <span className="italic">Silhouettes</span>
          </h2>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <div className="text-right">
            <div className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#6E6061]">
              Active Exhibition Plate
            </div>
            <div className="font-serif text-xl text-[#1A1718] font-light">
              {activeLook.name} — <span className="font-mono text-sm">₹{activeLook.price}</span>
            </div>
          </div>
          <div className="font-mono text-xs px-4 py-1.5 rounded-full border border-[#1A1718]/14 bg-[#FCF9F8]/90 flex items-center gap-2 shadow-xs">
            <span
              className="w-2 h-2 rounded-full transition-colors duration-500"
              style={{ backgroundColor: activeLook.swatchHex }}
            />
            <span>
              {String(activeIdx + 1).padStart(2, '0')} / {String(runwayItems.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Alternating Vertical-Cadence Exhibition Rail */}
      <div
        ref={trackRef}
        className="flex gap-7 md:gap-10 px-5 md:px-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar items-center"
      >
        {runwayItems.map((item, idx) => {
          const isStaggered = idx % 2 === 1;
          return (
            <article
              key={item.id}
              onClick={() => openProductModal(item)}
              data-cursor="VIEW PLATE"
              className={`runway-card snap-center shrink-0 w-[78vw] sm:w-[46vw] md:w-[300px] lg:w-[325px] group cursor-pointer flex flex-col will-change-transform ${
                isStaggered ? 'md:translate-y-4' : 'md:-translate-y-4'
              }`}
            >
              <div className="relative aspect-[9/14.6] rounded-3xl overflow-hidden bg-[#F5ECEB] border border-[#1A1718]/10 shadow-[0_24px_60px_rgba(24,21,18,0.1)]">
                <img
                  src={item.primaryImage}
                  alt={item.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 couture-ease group-hover:scale-[1.04]"
                />
                <div className="card-sheen pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#1A1718]/80 text-[#FCF9F8] backdrop-blur-md font-mono text-[9.5px] tracking-[0.2em]">
                    LOOK {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.mrp && (
                    <span className="px-3 py-1 rounded-full bg-[#FCF9F8]/95 text-[#9E5657] border border-[#D79D96]/30 backdrop-blur-md font-mono text-[9.5px] font-semibold">
                      SAVE {Math.round(((item.mrp - item.price) / item.mrp) * 100)}%
                    </span>
                  )}
                </div>

                <div
                  data-no-cursor
                  className="absolute inset-x-3 bottom-3 p-3 rounded-2xl bg-[#FCF9F8]/95 backdrop-blur-md border border-[#1A1718]/10 shadow-lg opacity-95 md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-350 couture-ease flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[#1A1718] truncate">
                      {item.colorName}
                    </div>
                    <div className="font-mono text-[9.5px] text-[#6E6061] truncate">
                      {item.fabric}
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleQuickAdd(e, item)}
                    className="shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1A1718] text-[#FCF9F8] hover:bg-[#9E5657] text-[9.5px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    aria-label={`Quick add ${item.name}`}
                  >
                    <Plus size={11} />
                    <span>Add M</span>
                  </button>
                </div>
              </div>

              <div className="pt-3.5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl text-[#1A1718] group-hover:text-[#9E5657] transition-colors leading-snug font-normal">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#6E6061] mt-0.5 line-clamp-1 font-light">
                    {item.subtitle}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-sm font-semibold text-[#1A1718]">₹{item.price}</div>
                  {item.mrp && (
                    <div className="font-mono text-[11px] text-[#6E6061] line-through">
                      ₹{item.mrp}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {/* End Card inviting into Atelier */}
        <div className="snap-center shrink-0 w-[72vw] sm:w-[300px] flex flex-col justify-center items-center text-center p-8 rounded-3xl border border-[#D79D96]/35 bg-[#FCF9F8]/85 backdrop-blur-sm shadow-sm">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#9E5657]">
            Chapter II
          </span>
          <h3 className="font-serif text-3xl text-[#1A1718] mt-2 mb-4 font-light">
            Inspect Macro <span className="italic">Artisanry</span>
          </h3>
          <p className="text-xs text-[#6E6061] mb-6 leading-relaxed font-light">
            Explore LG-002 to LG-006 with our 2.5× brass magnifier loupe and twin colorway comparison.
          </p>
          <a
            href="#atelier"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1718] text-[#FCF9F8] text-[10.5px] font-mono uppercase tracking-[0.2em] hover:bg-[#9E5657] transition-colors"
          >
            <span>Enter Atelier</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      {/* Progress Hairline */}
      <div className="hidden md:block max-w-[1440px] w-full mx-auto px-10 mt-8">
        <div className="w-full h-[1.5px] bg-[#1A1718]/12 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#D79D96] origin-left scale-x-[0.08] transition-transform duration-100"
          />
        </div>
      </div>
    </section>
  );
}
