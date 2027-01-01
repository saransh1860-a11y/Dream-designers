import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Calendar } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const HEADLINE_WORDS = ['Spaces', 'Crafted', 'Beyond', 'the', 'Ordinary.'];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#161513] flex flex-col justify-end"
    >
      {/* Full-bleed parallax hero photography */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/src/assets/images/hero_luxury_living_1798806366933.jpg"
          alt="Warm minimalist luxury living room designed by Dream Designers in Ambala"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim for crisp WCAG AA readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#161513]/90 via-[#161513]/45 to-[#161513]/35"
      />

      {/* Subtle architectural top reveal curtain (compositor-only, fast & non-blocking) */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'top' }}
        className="absolute inset-0 z-20 bg-[#161513] pointer-events-none"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-[1280px] w-full mx-auto px-6 md:px-10 pt-32 pb-8 md:pb-12"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm tracking-[0.18em] uppercase text-[#C6A969] font-medium mb-5"
          >
            Architecture &amp; Interior Atelier · Ambala, Haryana
          </motion.p>

          {/* Word-by-word masked entrance */}
          <h1 className="font-serif text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.04] font-medium text-[#FAF8F5] tracking-[-0.015em] text-balance">
            {HEADLINE_WORDS.map((word, index) => (
              <span key={word} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.3 + index * 0.065,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base md:text-lg text-[#FAF8F5]/85 leading-relaxed max-w-2xl font-normal"
          >
            Bespoke architecture &amp; interior design in Ambala by {STUDIO_INFO.principal}—tailored
            to your lifestyle, aesthetic, and budget.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('#portfolio')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C6A969] text-[#161513] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#FAF8F5] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5]"
            >
              <span>Explore Selected Works</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#FAF8F5]/45 text-[#FAF8F5] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#C6A969] hover:text-[#C6A969] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Consultation</span>
            </button>
          </motion.div>
        </div>

        {/* Minimal bottom editorial trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-14 pt-6 border-t border-[#FAF8F5]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs md:text-sm text-[#FAF8F5]/80 tracking-wide"
        >
          <span className="tabular-nums font-medium text-[#FAF8F5]">
            {STUDIO_INFO.rating}★ Google Rated ({STUDIO_INFO.reviewCount} Reviews)
          </span>
          <span aria-hidden="true" className="text-[#C6A969]">
            ·
          </span>
          <span>{STUDIO_INFO.shortAddress}</span>
          <span aria-hidden="true" className="text-[#C6A969]">
            ·
          </span>
          <span>End-to-End Turnkey Execution</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
