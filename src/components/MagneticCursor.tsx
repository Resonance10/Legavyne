import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';

export function MagneticCursor() {
  const { activeProduct, isCartOpen, isSearchOpen, isSizeGuideOpen } = useStore();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const modalOpen = Boolean(activeProduct || isCartOpen || isSearchOpen || isSizeGuideOpen);

  useEffect(() => {
    if (modalOpen) setLabel(null);
  }, [modalOpen]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      // Never obscure buttons, links, inputs, modal dialogs, or card quick-action bars
      if (el?.closest('[role="dialog"], [data-no-cursor], button, a, input, select, textarea')) {
        setLabel(null);
        return;
      }
      const target = el?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(target?.dataset.cursor ?? null);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden md:flex items-center justify-center transition-[width,height,background-color] duration-200 ease-out"
      aria-hidden="true"
    >
      {label && !modalOpen ? (
        <div className="px-4 py-1.5 rounded-full bg-[#1A1718] text-[#FCF9F8] border border-[#D79D96]/45 text-[9.5px] font-mono tracking-[0.2em] uppercase whitespace-nowrap shadow-xl">
          {label}
        </div>
      ) : (
        <div className="w-3.5 h-3.5 rounded-full border border-[#1A1718]/45 bg-[#D79D96]/20 backdrop-blur-[1px]" />
      )}
    </div>
  );
}
