import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppUrl,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';
import { BrandLogo, InstagramIcon } from './BrandLogo';

gsap.registerPlugin(ScrollTrigger);

export function Footer({ onNavigate }: { onNavigate: (href: string) => void }) {
  const { setSizeGuideOpen, notify } = useStore();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !footerRef.current || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { letterSpacing: '-0.06em', opacity: 0.04, scale: 0.94 },
        {
          letterSpacing: '0.02em',
          opacity: 0.12,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
    notify('Welcome to the Legavyne Atelier Dispatch');
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#1A1718] text-[#FCF9F8] pt-20 pb-10 overflow-hidden border-t border-[#D79D96]/30"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <BrandLogo tone="light" size="lg" />
            <p className="text-sm text-[#F5ECEB]/65 max-w-sm leading-relaxed font-light">
              Contemporary Indian ethnic wear designed with breathable chanderi silks, handloom
              zari cottons, and artisanal crochet finishes.
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#D79D96]">
              Traditional Look • Modern Vibe
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#D79D96] text-xs text-[#F5ECEB] hover:text-[#D79D96] transition-colors"
              >
                <InstagramIcon size={14} />
                <span>@legavyne</span>
              </a>

              <a
                href={buildWhatsAppUrl('Hello LEGAVYNE Atelier, I would like assistance with an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D79D96]/35 bg-white/[0.04] hover:bg-[#9E5657] hover:border-[#9E5657] text-xs text-[#F5ECEB] transition-colors"
              >
                <MessageCircle size={14} className="text-[#D79D96]" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3">
              Navigation
            </div>
            {[
              { label: 'Runway Lookbook', href: '#runway' },
              { label: 'LG Atelier Craft', href: '#atelier' },
              { label: 'Shop All 10 Pieces', href: '#collection' },
              { label: 'Material Heritage', href: '#heritage' },
            ].map((l) => (
              <button
                key={l.href}
                onClick={() => onNavigate(l.href)}
                className="block text-sm text-[#F5ECEB]/75 hover:text-[#D79D96] transition-colors cursor-pointer font-light"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => setSizeGuideOpen(true)}
              className="block text-sm text-[#F5ECEB]/75 hover:text-[#D79D96] transition-colors cursor-pointer font-light"
            >
              Garment Size Guide
            </button>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              Capsule Drops &amp; Atelier Notes
            </div>
            <p className="text-xs text-[#F5ECEB]/65 leading-relaxed font-light">
              Receive early invitations to upcoming seasonal lookbooks and limited LG-series colorways.
            </p>

            {joined ? (
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 text-xs text-[#D79D96]">
                <Check size={14} />
                <span>You are on the Legavyne preview list.</span>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-full bg-white/8 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#D79D96]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-11 h-11 rounded-full bg-[#9E5657] hover:bg-[#D79D96] hover:text-[#1A1718] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="py-10 select-none overflow-hidden">
          <div
            ref={wordmarkRef}
            className="font-serif text-[16vw] md:text-[12.5vw] leading-[0.82] tracking-[-0.03em] text-center text-white/[0.08] font-light will-change-transform"
          >
            LEGAVYNE
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-white/45">
          <span>© 2026 LEGAVYNE ATELIER. ALL RIGHTS RESERVED.</span>
          <span>WHATSAPP ORDERS: {WHATSAPP_DISPLAY} • @LEGAVYNE</span>
        </div>
      </div>
    </footer>
  );
}
