import { motion } from 'framer-motion';
import { Home, Compass, Building2, Layers, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';

interface ServicesProps {
  onSelectService: (projectType: string) => void;
}

const SERVICE_ICONS = [Home, Compass, Building2, Layers];

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section className="py-24 md:py-32 bg-[#161513] text-[#FAF8F5]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#C6A969]/30"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A969] font-semibold">
              Design Philosophy &amp; Capabilities
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#FAF8F5] tracking-[0.01em] text-balance">
              Four Disciplines Under One Roof.
            </h2>
          </div>
          <p className="text-sm md:text-base text-[#FAF8F5]/75 max-w-md leading-relaxed">
            Seamless continuity from architectural planning to curated interior finishes and
            turnkey handover in Ambala and across Haryana.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.projectTypeOption)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group text-left bg-[#1C1A17] border border-[#FAF8F5]/12 hover:border-[#C6A969]/80 p-7 flex flex-col justify-between transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-[#C6A969]/25">
                    <span className="font-serif text-lg text-[#C6A969] tabular-nums">
                      {service.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#C6A969] stroke-[1.4]" />
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-medium text-[#FAF8F5] group-hover:text-[#C6A969] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/75">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#FAF8F5]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] tracking-wide text-[#FAF8F5]/60">
                    {service.deliverables}
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#C6A969] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
