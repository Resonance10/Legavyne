import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AtelierLoupeSection } from './components/AtelierLoupeSection';
import { BrandPillars } from './components/BrandPillars';
import { CartDrawer } from './components/CartDrawer';
import { CollectionGrid } from './components/CollectionGrid';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HorizontalRunway } from './components/HorizontalRunway';
import { MagneticCursor } from './components/MagneticCursor';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProductModal } from './components/ProductModal';
import { ScrollProgress } from './components/ScrollProgress';
import { SearchModal } from './components/SearchModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { ToastStack } from './components/ToastStack';
import { WhatsAppPopup } from './components/WhatsAppPopup';
import { StoreProvider } from './context/StoreContext';

gsap.registerPlugin(ScrollTrigger);

function LegavyneShell() {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(href);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: -12 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handlePreloaderComplete = useCallback(() => setReady(true), []);

  return (
    <div className="min-h-screen bg-[#FCF9F8] text-[#1A1718]">
      <Preloader onComplete={handlePreloaderComplete} />
      <ScrollProgress />
      <MagneticCursor />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero ready={ready} onExplore={handleNavigate} />
        <MarqueeStrip />
        <HorizontalRunway />
        <AtelierLoupeSection />
        <CollectionGrid />
        <BrandPillars />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal />
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <WhatsAppPopup />
      <ToastStack />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <LegavyneShell />
    </StoreProvider>
  );
}
