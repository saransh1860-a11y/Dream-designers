import { useEffect, useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface ContactSectionProps {
  preselectedProjectType?: string;
  preselectedDesignStyle?: string;
}

const PROJECT_TYPES = [
  'Residential Interiors',
  'Architectural Planning',
  'Commercial & Office Space',
  'Turnkey Concept-to-Delivery',
];

const DESIGN_STYLES = [
  'Modern Minimalist',
  'Rustic & Woody',
  'Botanical / Courtyard Traditional',
  'Contemporary Luxury',
  'Bespoke Modular Kitchen / Suite',
];

const BUDGET_RANGES = [
  '₹10L – ₹25L',
  '₹25L – ₹50L',
  '₹50L – ₹1 Cr',
  '₹1 Cr+',
  'To Be Discussed',
];

interface FormErrors {
  name?: string;
  phone?: string;
}

export function ContactSection({
  preselectedProjectType,
  preselectedDesignStyle,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [designStyle, setDesignStyle] = useState(DESIGN_STYLES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProjectType && PROJECT_TYPES.includes(preselectedProjectType)) {
      setProjectType(preselectedProjectType);
      setSubmitted(false);
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedDesignStyle && DESIGN_STYLES.includes(preselectedDesignStyle)) {
      setDesignStyle(preselectedDesignStyle);
      setSubmitted(false);
    }
  }, [preselectedDesignStyle]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildWhatsAppUrl = (withFormDetails: boolean) => {
    if (!withFormDetails) {
      const greeting = encodeURIComponent(
        `Hello Paras ji, I would like to schedule a design consultation with Dream Designers.`
      );
      return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${greeting}`;
    }

    const summaryLines = [
      `Hello Paras ji, I would like to book a consultation with Dream Designers.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Project Type: ${projectType}`,
      `Design Style: ${designStyle}`,
      `Estimated Budget: ${budget}`,
      message.trim() ? `Brief: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(summaryLines)}`;
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#F2EDE4] text-[#161513] border-t border-[#E5DDD0]"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 border-b border-[#E5DDD0]"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[#9A7D43] font-semibold">
            Studio Consultation
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-medium text-[#161513] max-w-2xl text-balance">
            Begin Your Project With {STUDIO_INFO.principal}.
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Side: Studio Coordinates & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#FAF8F5] border border-[#E5DDD0] p-8 md:p-10 flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#6E675C] font-semibold">
                  Visit Our Studio
                </p>
                <div className="mt-3 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9A7D43] shrink-0 mt-0.5" />
                  <address className="not-italic text-sm md:text-[15px] leading-relaxed text-[#161513]">
                    {STUDIO_INFO.address}
                  </address>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5DDD0]">
                <p className="text-xs tracking-[0.16em] uppercase text-[#6E675C] font-semibold">
                  Phone &amp; WhatsApp
                </p>
                <div className="mt-3 flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#9A7D43] shrink-0" />
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-serif text-2xl font-medium text-[#161513] hover:text-[#9A7D43] transition-colors tabular-nums"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5DDD0]">
                <p className="text-xs tracking-[0.16em] uppercase text-[#6E675C] font-semibold">
                  Working Hours
                </p>
                <div className="mt-3 flex items-start gap-3.5 text-sm text-[#433E38]">
                  <Clock className="w-5 h-5 text-[#9A7D43] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#161513]">{STUDIO_INFO.hours}</p>
                    <p className="mt-1 text-xs text-[#6E675C]">{STUDIO_INFO.closedDay}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E5DDD0] space-y-3">
              <a
                href={buildWhatsAppUrl(false)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#161513] text-[#FAF8F5] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#C6A969] hover:text-[#161513] transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Quick WhatsApp Inquiry</span>
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#E5DDD0] text-[#161513] text-xs font-semibold tracking-[0.12em] uppercase hover:border-[#161513] transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>Call {STUDIO_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Validated Consultation Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#FAF8F5] border border-[#E5DDD0] p-8 md:p-10"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 bg-[#FAF8F5] border text-sm text-[#161513] placeholder:text-[#8B8376] focus:outline-none focus:border-[#C6A969] transition-colors ${
                          errors.name ? 'border-[#9F2D2D]' : 'border-[#D8CEBC]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="e.g. 98765 43210"
                        className={`w-full px-4 py-3 bg-[#FAF8F5] border text-sm text-[#161513] placeholder:text-[#8B8376] tabular-nums focus:outline-none focus:border-[#C6A969] transition-colors ${
                          errors.phone ? 'border-[#9F2D2D]' : 'border-[#D8CEBC]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9F2D2D]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="project-type"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                      >
                        Project Type
                      </label>
                      <select
                        id="project-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D8CEBC] text-sm text-[#161513] focus:outline-none focus:border-[#C6A969] transition-colors"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="design-style"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                      >
                        Preferred Design Style
                      </label>
                      <select
                        id="design-style"
                        value={designStyle}
                        onChange={(e) => setDesignStyle(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D8CEBC] text-sm text-[#161513] focus:outline-none focus:border-[#C6A969] transition-colors"
                      >
                        {DESIGN_STYLES.map((style) => (
                          <option key={style} value={style}>
                            {style}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget-range"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                    >
                      Estimated Budget Range
                    </label>
                    <select
                      id="budget-range"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D8CEBC] text-sm text-[#161513] focus:outline-none focus:border-[#C6A969] transition-colors"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="project-message"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] mb-2"
                    >
                      Brief Message &amp; Site Location
                    </label>
                    <textarea
                      id="project-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your plot or residence size, location in Ambala/Haryana, and desired timeline..."
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D8CEBC] text-sm text-[#161513] placeholder:text-[#8B8376] focus:outline-none focus:border-[#C6A969] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6E675C]">
                      Consultations held in person at Vatika City Central or via video call.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#161513] text-[#FAF8F5] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#C6A969] hover:text-[#161513] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A969]"
                    >
                      <span>Confirm Consultation Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="confirmation-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="inline-flex items-center gap-2.5 text-[#9A7D43] text-xs font-semibold tracking-[0.16em] uppercase">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Consultation Brief Prepared</span>
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-medium text-[#161513]">
                      Thank you, {name.trim()}.
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#433E38] max-w-xl">
                      Your project brief is ready. Send it directly to {STUDIO_INFO.principal} on
                      WhatsApp for the fastest response during studio hours, or call us at{' '}
                      <a href={STUDIO_INFO.phoneHref} className="underline font-medium text-[#161513]">
                        {STUDIO_INFO.phoneDisplay}
                      </a>
                      .
                    </p>

                    <div className="mt-7 p-5 bg-[#F2EDE4] border border-[#E5DDD0] text-xs space-y-2 text-[#433E38]">
                      <div className="flex justify-between gap-4 border-b border-[#E5DDD0] pb-2">
                        <span className="text-[#6E675C]">Project Type</span>
                        <span className="font-medium text-[#161513]">{projectType}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E5DDD0] pb-2">
                        <span className="text-[#6E675C]">Design Style</span>
                        <span className="font-medium text-[#161513]">{designStyle}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#6E675C]">Estimated Budget</span>
                        <span className="font-medium text-[#161513] tabular-nums">{budget}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={buildWhatsAppUrl(true)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C6A969] text-[#161513] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#161513] hover:text-[#FAF8F5] transition-colors duration-200"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Inquiry via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-5 py-4 border border-[#D8CEBC] text-xs font-semibold tracking-[0.12em] uppercase text-[#433E38] hover:border-[#161513] hover:text-[#161513] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Edit Details</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
