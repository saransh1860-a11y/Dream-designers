import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Studio', href: '#studio' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 48);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#E5DDD0] text-[#161513] py-3.5'
            : 'bg-gradient-to-b from-[#161513]/65 to-transparent text-[#FAF8F5] py-5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-lg md:text-xl font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
          >
            {STUDIO_INFO.name}
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className={`editorial-link text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969] ${
                  isScrolled
                    ? 'text-[#161513]/80 hover:text-[#161513]'
                    : 'text-[#FAF8F5]/90 hover:text-[#FAF8F5]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ mobile hamburger on < md) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969] ${
                isScrolled
                  ? 'bg-[#161513] text-[#FAF8F5] hover:bg-[#C6A969] hover:text-[#161513]'
                  : 'bg-[#FAF8F5] text-[#161513] hover:bg-[#C6A969] hover:text-[#161513]'
              }`}
            >
              Book Consultation
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden bg-[#161513]/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-sm bg-[#FAF8F5] text-[#161513] flex flex-col justify-between p-8 border-l border-[#E5DDD0]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E5DDD0]">
                  <span className="font-serif text-lg font-semibold tracking-[0.14em] uppercase">
                    {STUDIO_INFO.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#161513] hover:text-[#9A7D43] transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5" aria-label="Mobile Navigation">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="font-serif text-3xl font-medium text-[#161513] hover:text-[#9A7D43] transition-colors py-1"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-[#E5DDD0]">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#161513] text-[#FAF8F5] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#C6A969] hover:text-[#161513] transition-colors"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5DDD0] space-y-3 text-sm text-[#4A453E]">
                <p className="text-xs tracking-wide text-[#6E675C]">
                  {STUDIO_INFO.address}
                </p>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#161513] hover:text-[#9A7D43]"
                  >
                    <Phone className="w-4 h-4 text-[#9A7D43]" />
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#161513] hover:text-[#9A7D43]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#9A7D43]" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
