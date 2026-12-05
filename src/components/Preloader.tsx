import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrandLogo } from './BrandLogo';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const botPanelRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHidden(true);
      onCompleteRef.current();
      return;
    }

    if (!centerRef.current || !topPanelRef.current || !botPanelRef.current) {
      setHidden(true);
      onCompleteRef.current();
      return;
    }

    const ctx = gsap.context(() => {
      // Continuous orbital ring rotation & flowing silk thread strokes
      gsap.to('.loader-ring-outer', {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 14,
        repeat: -1,
        ease: 'none',
      });
      gsap.to('.loader-ring-inner', {
        rotation: -360,
        transformOrigin: '50% 50%',
        duration: 10,
        repeat: -1,
        ease: 'none',
      });
      gsap.fromTo(
        '.loader-draw-ring',
        { strokeDashoffset: 660 },
        { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut' }
      );
      gsap.fromTo(
        '.loader-silk-wave',
        { strokeDashoffset: 320, opacity: 0.2 },
        { strokeDashoffset: 0, opacity: 0.85, duration: 1.3, stagger: 0.12, ease: 'power2.out' }
      );
      gsap.from('.loader-wordmark', {
        y: 22,
        opacity: 0,
        scale: 0.94,
        duration: 0.75,
        ease: 'power3.out',
      });

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onCompleteRef.current();
        },
      });

      tl.to(counter, {
        val: 100,
        duration: 1.35,
        ease: 'power2.inOut',
        onUpdate: () => setPercent(Math.round(counter.val)),
      })
        .to(
          centerRef.current!,
          {
            opacity: 0,
            scale: 1.06,
            y: -16,
            duration: 0.4,
            ease: 'power2.in',
          },
          '+=0.1'
        )
        .to(
          [topPanelRef.current!, botPanelRef.current!],
          {
            scaleY: 0,
            duration: 0.78,
            ease: 'expo.inOut',
            stagger: 0.05,
          },
          '-=0.12'
        );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-auto flex flex-col justify-center items-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={topPanelRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#1A1718] origin-top"
      />
      <div
        ref={botPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1A1718] origin-bottom"
      />

      {/* Soft Warm Radial Aura */}
      <div
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(158,86,87,0.55) 0%, rgba(215,157,150,0.3) 45%, transparent 72%)',
        }}
      />

      {/* Motion Graphics Centerpiece */}
      <div
        ref={centerRef}
        className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* SVG Orbital Rings & Flowing Silk Thread Waves */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-0 w-full h-full overflow-visible"
            fill="none"
          >
            {/* Outer Orbital Draw Ring */}
            <circle
              cx="120"
              cy="120"
              r="105"
              stroke="rgba(215, 157, 150, 0.25)"
              strokeWidth="1"
            />
            <circle
              className="loader-draw-ring loader-ring-outer"
              cx="120"
              cy="120"
              r="105"
              stroke="#D79D96"
              strokeWidth="1.2"
              strokeDasharray="660"
              strokeLinecap="round"
            />

            {/* Inner Counter-Rotating Zari Dotted Halo */}
            <circle
              className="loader-ring-inner"
              cx="120"
              cy="120"
              r="86"
              stroke="rgba(158, 86, 87, 0.45)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />

            {/* Orbiting Pearl Dot */}
            <g className="loader-ring-outer">
              <circle cx="120" cy="15" r="3" fill="#D79D96" />
              <circle cx="120" cy="225" r="2.2" fill="#D79D96" />
            </g>

            {/* Symmetrical Flowing Silk Threads */}
            <path
              className="loader-silk-wave"
              d="M 10 120 C 55 75, 105 165, 150 120 C 180 90, 210 135, 230 120"
              stroke="rgba(215, 157, 150, 0.45)"
              strokeWidth="1.2"
              strokeDasharray="320"
              strokeLinecap="round"
            />
            <path
              className="loader-silk-wave"
              d="M 10 126 C 65 165, 115 78, 165 126 C 195 152, 215 110, 230 126"
              stroke="rgba(158, 86, 87, 0.4)"
              strokeWidth="1"
              strokeDasharray="320"
              strokeLinecap="round"
            />
          </svg>

          {/* Center Emblem & Brand Crest */}
          <div className="loader-wordmark relative z-10 flex flex-col items-center gap-3 px-4">
            <span className="font-serif italic text-[11px] tracking-[0.22em] text-[#D79D96]">
              Maison de Prêt
            </span>
            <BrandLogo tone="light" size="md" />
            <div className="font-serif italic text-3xl text-[#FCF9F8] tabular-nums leading-none mt-1">
              {String(percent).padStart(2, '0')}
              <span className="text-sm text-[#D79D96] ml-0.5 not-italic">%</span>
            </div>
          </div>
        </div>

        {/* Soft Pill Progress Track */}
        <div className="mt-2 w-48 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D79D96] via-[#D79D96] to-[#FCF9F8] transition-[width] duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-3 font-mono text-[10px] tracking-[0.26em] uppercase text-[#F5ECEB]/65">
          Weaving Capsule 01
        </div>
      </div>
    </div>
  );
}
