import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { INSTAGRAM_URL } from '../utils/whatsapp';
import { BrandLogo, InstagramIcon } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Runway', href: '#runway' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Collection', href: '#collection' },
  { label: 'Heritage', href: '#heritage' },
];

export function Navbar({ onNavigate }: { onNavigate: (href: string) => void }) {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FCF9F8]/92 backdrop-blur-xl border-b border-[#1A1718]/10 py-3 shadow-[0_10px_35px_rgba(24,21,18,0.05)]'
            : 'bg-gradient-to-b from-[#FCF9F8]/95 via-[#FCF9F8]/75 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleLink(item.href)}
                className="relative text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#1A1718]/75 hover:text-[#1A1718] transition-colors cursor-pointer group py-1.5"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D79D96] transition-all duration-400 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center shrink-0">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-1.5 -ml-1 text-[#1A1718] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Center Brand Crest */}
          <button
            onClick={() => handleLink('#top')}
            className="cursor-pointer flex items-center justify-center focus:outline-none min-w-0 shrink"
            aria-label="LEGAVYNE Home"
          >
            <BrandLogo tone="dark" size="md" />
          </button>

          {/* Couture Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 p-2 sm:px-3.5 sm:py-2 text-[10.5px] uppercase tracking-[0.2em] text-[#1A1718]/80 hover:text-[#1A1718] hover:bg-[#F5ECEB] transition-colors cursor-pointer rounded-full"
              aria-label="Search garments"
            >
              <Search size={15} strokeWidth={1.5} />
              <span className="hidden md:inline">Search</span>
            </button>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Legavyne on Instagram"
              title="Instagram @legavyne"
              className="hidden sm:inline-flex p-2 text-[#1A1718]/80 hover:text-[#9E5657] hover:bg-[#F5ECEB] transition-colors rounded-full"
            >
              <InstagramIcon size={16} />
            </a>

            <button
              onClick={() => handleLink('#collection')}
              className="hidden sm:inline-flex relative p-2 text-[#1A1718]/80 hover:text-[#9E5657] hover:bg-[#F5ECEB] transition-colors cursor-pointer rounded-full"
              aria-label={`Saved pieces (${wishlist.length})`}
              title="Saved Looks"
            >
              <Heart size={16} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#9E5657]" />
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              data-cursor="OPEN BAG"
              className="inline-flex items-center gap-2 pl-3 pr-2.5 sm:px-4 py-2 rounded-full bg-[#1A1718] text-[#FCF9F8] hover:bg-[#9E5657] border border-[#D79D96]/30 transition-colors duration-300 cursor-pointer shadow-sm"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={13} strokeWidth={1.6} />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] hidden sm:inline">
                Atelier Bag
              </span>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.75 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#D79D96] text-[#1A1718] font-mono text-[10px] font-semibold"
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-x-0 top-[58px] z-40 bg-[#FCF9F8]/98 backdrop-blur-xl border-b border-[#1A1718]/12 px-6 py-7 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleLink(item.href)}
                  className="text-left font-serif text-2xl text-[#1A1718] py-1.5 border-b border-[#1A1718]/8 cursor-pointer flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#D79D96]">→</span>
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="text-left text-[11px] font-mono uppercase tracking-[0.22em] text-[#6E6061] pt-2 cursor-pointer"
              >
                Search Archive →
              </button>
              <button
                onClick={() => handleLink('#collection')}
                className="text-left text-[11px] font-mono uppercase tracking-[0.22em] text-[#9E5657] cursor-pointer"
              >
                Saved Looks ({wishlist.length}) →
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#1A1718]/80 pt-1"
              >
                <InstagramIcon size={14} />
                <span>Instagram @legavyne →</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
