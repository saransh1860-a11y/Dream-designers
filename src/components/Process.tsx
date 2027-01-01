import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { PROCESS_STEPS, STUDIO_FAQS } from '../data/studioData';

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedStep, setExpandedStep] = useState<string>('01');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#F2EDE4] text-[#161513] border-y border-[#E5DDD0]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#E5DDD0]"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
              Signature Design Process
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#161513] text-balance">
              Clarity at Every Stage, From Brief to Handover.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#4A453E] max-w-md leading-relaxed">
            A disciplined four-stage studio workflow engineered to protect your timeline, material
            quality, and financial comfort.
          </p>
        </motion.div>

        {/* Scroll-Progress Timeline Bar (Desktop) */}
        <div className="hidden lg:block relative mt-14 mb-6">
          <div className="h-px w-full bg-[#D8CEBC]" />
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: 'left' }}
            className="absolute top-0 left-0 h-[2px] w-full bg-[#C6A969]"
          />
        </div>

        {/* 4-Step Process Interactive Grid / Accordion */}
        <div className="mt-10 lg:mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isExpanded = expandedStep === step.number;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`bg-[#FAF8F5] border transition-colors duration-200 flex flex-col justify-between ${
                  isExpanded ? 'border-[#C6A969]' : 'border-[#E5DDD0] hover:border-[#C6A969]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedStep(isExpanded ? '' : step.number)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-6 md:p-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-2xl font-medium text-[#9A7D43] tabular-nums">
                      {step.number}.
                    </span>
                    <span className="text-xs text-[#6E675C] tabular-nums">{step.duration}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl leading-snug font-medium text-[#161513]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A453E]">{step.summary}</p>

                  <div className="mt-5 flex items-center justify-between text-xs font-semibold tracking-[0.12em] uppercase text-[#9A7D43]">
                    <span>{isExpanded ? 'Hide Details' : 'View Stage Scope'}</span>
                    {isExpanded ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-7 pb-6 pt-4 border-t border-[#E5DDD0] bg-[#FAF8F5]">
                        <p className="text-xs leading-relaxed text-[#433E38]">{step.details}</p>
                        <p className="mt-3 pt-3 border-t border-[#E5DDD0]/80 text-[11px] text-[#6E675C]">
                          {step.deliverable}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Studio Frequently Asked Questions Accordion */}
        <div className="mt-20 pt-16 border-t border-[#E5DDD0] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
              Common Questions
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-[#161513] leading-tight">
              Working With Our Ambala Studio.
            </h3>
            <p className="mt-3 text-sm text-[#4A453E] leading-relaxed">
              Clear answers on budgets, project scope, and how we collaborate from first sketch to
              handover.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
            {STUDIO_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
                  >
                    <span className="font-serif text-xl md:text-2xl font-medium text-[#161513]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 w-8 h-8 border border-[#D8CEBC] flex items-center justify-center text-[#161513]">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pr-10 text-sm md:text-[15px] leading-relaxed text-[#4A453E]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
