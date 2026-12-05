import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TOP = [
  'TRADITIONAL LOOK • MODERN VIBE',
  'HAND-FINISHED CROCHET LACE',
  'BREATHABLE COTTON SILK',
  'WOVEN ZARI STRIPES',
  'ORGANZA FLORAL DUPATTAS',
  'PIN-TUCK & SEQUIN YOKES',
  'COMPLIMENTARY EXPRESS DISPATCH',
];

const MARQUEE_BOTTOM = [
  'LV-01 PEACOCK TEAL',
  'LV-04 PLUM ANARKALI',
  'LG-002 OLIVE LACE',
  'LG-006 RUST TERRACOTTA',
  'LG-003 SEAFOAM ZARI',
  'LG-004 BUTTERCREAM GOLD',
  'LV-06 TAUPE COAT SET',
];

export function MarqueeStrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !wrapRef.current || !topTrackRef.current) return;

    const ctx = gsap.context(() => {
      const qSkew = gsap.quickTo(topTrackRef.current!, 'skewX', {
        duration: 0.45,
        ease: 'power2.out',
      });

      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = Math.max(-6, Math.min(6, self.getVelocity() / 340));
          qSkew(v);
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative overflow-hidden select-none">
      {/* Primary Espresso Silk Ribbon */}
      <div className="py-4 bg-[#1A1718] text-[#FCF9F8] border-y border-[#D79D96]/35">
        <div ref={topTrackRef} className="animate-marquee items-center will-change-transform">
          {[...MARQUEE_TOP, ...MARQUEE_TOP].map((phrase, idx) => (
            <div key={idx} className="inline-flex items-center gap-8 px-4 shrink-0">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.28em] text-[#F5ECEB]/95">
                {phrase}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D79D96]" />
            </div>
          ))}
        </div>
      </div>

      {/* Counter-Flowing Champagne Linen Strip */}
      <div className="py-2.5 bg-[#F5ECEB] text-[#6E6061] border-b border-[#1A1718]/10">
        <div className="animate-marquee-reverse items-center">
          {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map((sku, idx) => (
            <div key={idx} className="inline-flex items-center gap-7 px-4 shrink-0">
              <span className="text-[9.5px] font-mono uppercase tracking-[0.26em]">
                {sku}
              </span>
              <span className="text-[#9E5657] text-[10px]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
