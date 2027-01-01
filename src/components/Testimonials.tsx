import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { STUDIO_INFO, VERIFIED_REVIEWS } from '../data/studioData';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? VERIFIED_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === VERIFIED_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 md:py-32 bg-[#FAF8F5] text-[#161513]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#E5DDD0]"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
              Client Voices
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#161513] text-balance">
              Trusted Across {STUDIO_INFO.reviewCount} Google Reviews.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-left md:text-right">
              <div className="flex items-center md:justify-end gap-1 text-[#C6A969]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C6A969] text-[#C6A969]" />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-[#6E675C] tabular-nums">
                {STUDIO_INFO.rating} / 5.0 Average · Verified Google Business Profile
              </p>
            </div>
          </div>
        </motion.div>

        {/* Desktop 4-card Editorial Review Grid */}
        <div className="mt-12 hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VERIFIED_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#F2EDE4] border border-[#E5DDD0] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E5DDD0]">
                  <div className="flex items-center gap-0.5 text-[#C6A969]" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C6A969] text-[#C6A969]" />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#C6A969]" />
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium text-[#161513]">
                  {review.theme}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#433E38]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5DDD0] text-xs text-[#6E675C]">
                <p className="font-semibold text-[#161513]">{review.attribution}</p>
                <p className="mt-0.5">{review.projectContext}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Smooth Carousel */}
        <div className="mt-10 md:hidden">
          <div className="relative bg-[#F2EDE4] border border-[#E5DDD0] p-7 min-h-[280px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={VERIFIED_REVIEWS[activeIndex].id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E5DDD0]">
                  <div className="flex items-center gap-0.5 text-[#C6A969]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C6A969] text-[#C6A969]" />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#C6A969]" />
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium text-[#161513]">
                  {VERIFIED_REVIEWS[activeIndex].theme}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#433E38]">
                  &ldquo;{VERIFIED_REVIEWS[activeIndex].quote}&rdquo;
                </p>

                <div className="mt-6 pt-4 border-t border-[#E5DDD0] text-xs text-[#6E675C]">
                  <p className="font-semibold text-[#161513]">
                    {VERIFIED_REVIEWS[activeIndex].attribution}
                  </p>
                  <p className="mt-0.5">{VERIFIED_REVIEWS[activeIndex].projectContext}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[#6E675C] tabular-nums">
              {activeIndex + 1} / {VERIFIED_REVIEWS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="w-11 h-11 border border-[#E5DDD0] bg-[#FAF8F5] inline-flex items-center justify-center text-[#161513] hover:border-[#C6A969]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="w-11 h-11 border border-[#E5DDD0] bg-[#FAF8F5] inline-flex items-center justify-center text-[#161513] hover:border-[#C6A969]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
