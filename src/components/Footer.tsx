import { Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const QUICK_LINKS = [
  { label: 'Studio', href: '#studio' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#161513] text-[#FAF8F5] border-t border-[#C6A969]/25">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F5]/12">
          {/* Studio Wordmark & Ethos */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-[0.14em] uppercase text-[#FAF8F5]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-4 text-sm text-[#FAF8F5]/70 leading-relaxed max-w-sm">
              Bespoke architecture and interior design studio in Ambala, Haryana led by{' '}
              {STUDIO_INFO.principal}. Crafted for timeless clarity and budget integrity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C6A969] font-semibold">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="editorial-link text-[#FAF8F5]/80 hover:text-[#FAF8F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Contact */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C6A969] font-semibold">
              Ambala Studio
            </p>
            <address className="mt-4 not-italic text-sm text-[#FAF8F5]/80 leading-relaxed">
              {STUDIO_INFO.address}
            </address>
            <p className="mt-2 text-xs text-[#FAF8F5]/60">
              {STUDIO_INFO.hours} · {STUDIO_INFO.closedDay}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#FAF8F5] hover:text-[#C6A969] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C6A969]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FAF8F5] hover:text-[#C6A969] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A969]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF8F5]/55">
          <p>© 2027 Dream Designers. All rights reserved.</p>
          <p>Principal Architect &amp; Designer: {STUDIO_INFO.principal}</p>
        </div>
      </div>
    </footer>
  );
}
