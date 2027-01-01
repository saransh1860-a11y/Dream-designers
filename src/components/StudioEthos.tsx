import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArchitecturalImage } from './ArchitecturalImage';
import { STUDIO_INFO } from '../data/studioData';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

function AnimatedCounter({ target, decimals = 0, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp: number | null = null;
    const duration = 1100;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    const rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function StudioEthos() {
  return (
    <section id="studio" className="py-24 md:py-32 bg-[#FAF8F5] text-[#161513]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left column: Architectural atelier photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[420px] lg:min-h-[560px] border border-[#E5DDD0] p-3 bg-[#F2EDE4]">
              <ArchitecturalImage
                src="/src/assets/images/studio_ethos_atelier_1798806367059.jpg"
                alt="Dream Designers architectural studio desk with material swatches and plans"
                className="w-full h-full"
                imgClassName="transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#6E675C] tracking-wide">
              <span>Studio Atelier · {STUDIO_INFO.shortAddress}</span>
              <span>Led by {STUDIO_INFO.principal}</span>
            </div>
          </motion.div>

          {/* Right column: Narrative & animated studio counters */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
                Studio Ethos
              </p>

              <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#161513] text-balance">
                Architecture That Refuses Copy-Paste Formulas.
              </h2>

              <div className="mt-8 space-y-5 text-[15px] md:text-base leading-[1.75] text-[#433E38] max-w-2xl">
                <p>
                  At Dream Designers, Principal Architect &amp; Designer{' '}
                  <strong className="font-semibold text-[#161513]">{STUDIO_INFO.principal}</strong>{' '}
                  leads every commission with a singular conviction: a home or workspace should never
                  look lifted from a recycled catalogue.
                </p>
                <p>
                  Whether your sensibility leans toward serene{' '}
                  <span className="text-[#161513] font-medium">modern minimalism</span>, grounded{' '}
                  <span className="text-[#161513] font-medium">rustic woody textures</span>, or{' '}
                  <span className="text-[#161513] font-medium">
                    lush traditional homes woven with natural greenery
                  </span>
                  , every layout is drawn from first principles around daylight, climate, and your
                  daily rhythm.
                </p>
                <p>
                  Just as importantly, we treat your financial boundary with respect—designing
                  high-character spaces that honor your budget transparently, without ever pushing
                  unnecessary extras.
                </p>
              </div>
            </div>

            {/* Subtle animated counters */}
            <div className="mt-12 pt-10 border-t border-[#E5DDD0] grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="font-serif text-4xl md:text-5xl font-medium text-[#161513]">
                  <AnimatedCounter target={4.9} decimals={1} suffix="★" />
                </div>
                <p className="mt-2 text-xs tracking-[0.14em] uppercase text-[#6E675C]">
                  Google Rating
                </p>
              </div>

              <div>
                <div className="font-serif text-4xl md:text-5xl font-medium text-[#161513]">
                  <AnimatedCounter target={74} suffix="+" />
                </div>
                <p className="mt-2 text-xs tracking-[0.14em] uppercase text-[#6E675C]">
                  Verified Reviews
                </p>
              </div>

              <div>
                <div className="font-serif text-4xl md:text-5xl font-medium text-[#161513]">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
                <p className="mt-2 text-xs tracking-[0.14em] uppercase text-[#6E675C]">
                  Bespoke Concepts
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
