import { Feather, Ruler, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Feather,
    num: '01',
    tag: 'WEIGHTLESS DRAPE',
    title: 'Lightweight Breathable Fabrics',
    desc: 'Selected chanderi blends, crushed silk-tissue, and fine cottons engineered for Indian warmth—airy all day without losing crisp silhouette structure.',
  },
  {
    icon: Sparkles,
    num: '02',
    tag: 'SOFT COMFORT',
    title: 'Skin-First Artisan Finishes',
    desc: 'Every pin-tuck sequin yoke and crochet lace sleeve cuff is backed by soft cotton seams so intricate embroidery never catches or irritates.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    tag: 'TAILORED FIT',
    title: 'Precision Graded Proportions',
    desc: 'Carefully calibrated sizes from XS to XXL with tapered trousers, balanced kurta slits, and effortless fall across every body silhouette.',
  },
];

export function BrandPillars() {
  const { setSizeGuideOpen } = useStore();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      if (!rootRef.current?.querySelector('.pillar-row')) return;
      gsap.from('.pillar-row', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="heritage"
      ref={rootRef}
      className="py-20 md:py-28 bg-[#F5ECEB] border-y border-[#1A1718]/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Manifesto Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#D79D96]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#9E5657]">
              Chapter IV — Maison Manifesto
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1718] leading-[0.98] font-light">
            Traditional Look. <br />
            <span className="italic text-[#9E5657]">Modern Vibe.</span>
          </h2>

          <p className="text-sm text-[#6E6061] max-w-md leading-relaxed font-light">
            Every Legavyne garment transitions smoothly from sunlit daytime studios to festive
            evening celebrations without compromising breathable comfort.
          </p>

          <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#1A1718]/12 max-w-md font-mono">
            <div>
              <div className="text-lg font-semibold text-[#1A1718]">10</div>
              <div className="text-[9.5px] uppercase tracking-[0.16em] text-[#6E6061]">
                Silhouettes
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#1A1718]">XS–XXL</div>
              <div className="text-[9.5px] uppercase tracking-[0.16em] text-[#6E6061]">
                Graded Fit
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#9E5657]">100%</div>
              <div className="text-[9.5px] uppercase tracking-[0.16em] text-[#6E6061]">
                Quality Checked
              </div>
            </div>
          </div>

          <button
            onClick={() => setSizeGuideOpen(true)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1A1718] text-[#FCF9F8] hover:bg-[#9E5657] text-[10.5px] font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            <Ruler size={13} />
            <span>Open Atelier Size Guide</span>
          </button>
        </div>

        {/* Right Architectural Ledger Rows */}
        <div className="lg:col-span-7 divide-y divide-[#1A1718]/12 border-y border-[#1A1718]/12">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="pillar-row py-8 sm:py-10 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-8"
              >
                <div className="flex items-center justify-between sm:block shrink-0 sm:w-28">
                  <span className="font-serif italic text-4xl sm:text-5xl text-[#D79D96]">
                    {pillar.num}
                  </span>
                  <div className="sm:mt-3 w-10 h-10 rounded-2xl bg-[#FCF9F8] border border-[#D79D96]/30 flex items-center justify-center text-[#9E5657]">
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#6E6061]">
                    {pillar.tag}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1718] font-normal">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6E6061] leading-relaxed font-light max-w-xl">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
