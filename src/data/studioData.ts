export const STUDIO_INFO = {
  name: 'DREAM DESIGNERS',
  principal: 'Paras Julka',
  role: 'Principal Architect & Designer',
  address: 'B4/01, Sec. 23, Vatika City Central, Ambala, Haryana 134003',
  shortAddress: 'Vatika City Central, Ambala',
  phoneDisplay: '072065 57887',
  phoneHref: 'tel:+917206557887',
  whatsappNumber: '917206557887',
  hours: 'Monday – Saturday, 10:00 AM – 6:00 PM',
  closedDay: 'Sunday Closed',
  rating: '4.9',
  reviewCount: 74,
} as const;

export type PortfolioCategory =
  | 'All'
  | 'Modern Minimalist'
  | 'Rustic & Woody'
  | 'Living & Dining'
  | 'Kitchens & Bedrooms';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Modern Minimalist',
  'Rustic & Woody',
  'Living & Dining',
  'Kitchens & Bedrooms',
];

export interface PortfolioProject {
  id: string;
  title: string;
  showcaseLabel: string;
  categories: Exclude<PortfolioCategory, 'All'>[];
  designStyleOption: string;
  location: string;
  area: string;
  image: string;
  imagePosition?: string;
  aspectClass: string;
  summary: string;
  designNotes: string;
  materials: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'warm-minimalist-residence',
    title: 'Warm Minimalist Residence — Ambala',
    showcaseLabel: 'Showcase Concept · Modern Minimalist',
    categories: ['Modern Minimalist', 'Living & Dining'],
    designStyleOption: 'Modern Minimalist',
    location: 'Model Town, Ambala',
    area: '3,400 sq. ft.',
    image: '/src/assets/images/work_minimalist_residence_1798806367534.jpg',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Calm architectural proportions anchored by hand-troweled limewash plaster, honed travertine floors, and sculpted solid oak joinery.',
    designNotes:
      'Conceived as an antidote to over-decorated interiors, this residence replaces heavy ornamentation with quiet daylight, recessed warm cove illumination, and custom timber furniture crafted to age gracefully.',
    materials: [
      'Honed Italian Travertine',
      'White Oak Joinery',
      'Alabaster Limewash',
      'Brushed Champagne Brass',
    ],
  },
  {
    id: 'rustic-woody-villa',
    title: 'Rustic Woody Villa Concept',
    showcaseLabel: 'Showcase Concept · Rustic & Woody',
    categories: ['Rustic & Woody', 'Living & Dining'],
    designStyleOption: 'Rustic & Woody',
    location: 'Ambala Cantt Outskirts',
    area: '4,800 sq. ft.',
    image: '/src/assets/images/work_rustic_woody_villa_1798806368533.jpg',
    aspectClass: 'aspect-[3/4]',
    summary:
      'Exposed reclaimed teak rafters, hand-dressed sandstone masonry, and tactile linen upholstery tuned for warm evening gatherings.',
    designNotes:
      'Designed around tactile honesty—every surface carries grain, warmth, and natural patina. Reclaimed timber trusses frame a central stone hearth while broad steel-framed glazing invites orchard light inside.',
    materials: [
      'Reclaimed Burmese Teak',
      'Dressed Sandstone',
      'Clay Mineral Plaster',
      'Saddle Leather & Jute',
    ],
  },
  {
    id: 'botanical-courtyard-home',
    title: 'Botanical Courtyard Home',
    showcaseLabel: 'Showcase Concept · Traditional & Greenery',
    categories: ['Rustic & Woody', 'Living & Dining'],
    designStyleOption: 'Botanical / Courtyard Traditional',
    location: 'Sector 23, Ambala',
    area: '4,100 sq. ft.',
    image: '/src/assets/images/work_botanical_courtyard_1798806368456.jpg',
    aspectClass: 'aspect-[4/3]',
    summary:
      'A double-height indoor botanical atrium surrounded by carved sandstone colonnades and slatted teakwood screens.',
    designNotes:
      'Rooted in traditional North Indian courtyard planning, the home breathes naturally through a skylit central garden. Mature indoor ficus trees and water-cooled stone floors keep the living quarters serene through peak summers.',
    materials: [
      'Carved Beige Sandstone',
      'Slatted Burma Teak',
      'Skylit Atrium Glass',
      'Natural Kota & Brass',
    ],
  },
  {
    id: 'contemporary-living-suite',
    title: 'Contemporary Living Suite',
    showcaseLabel: 'Showcase Concept · Living & Dining',
    categories: ['Modern Minimalist', 'Living & Dining'],
    designStyleOption: 'Contemporary Luxury',
    location: 'Sector 9, Ambala',
    area: '2,950 sq. ft.',
    image: '/src/assets/images/hero_luxury_living_1798806366933.jpg',
    imagePosition: 'object-center',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Double-height walnut millwork meets curved bouclé seating and monolithic travertine coffee tables bathed in golden-hour light.',
    designNotes:
      'Balanced acoustic walnut paneling creates a warm cocoon for family conversation while preserving open sightlines into the private garden verandah.',
    materials: [
      'Smoked American Walnut',
      'Bouclé Upholstery',
      'Monolithic Travertine',
      'Architectural Satin Brass',
    ],
  },
  {
    id: 'bespoke-modular-kitchen',
    title: 'Bespoke Modular Kitchen',
    showcaseLabel: 'Showcase Concept · Kitchens & Bedrooms',
    categories: ['Kitchens & Bedrooms', 'Modern Minimalist'],
    designStyleOption: 'Bespoke Modular Kitchen / Suite',
    location: 'Ambala City',
    area: '1,150 sq. ft. Suite',
    image: '/src/assets/images/work_bespoke_kitchen_suite_1798806368261.jpg',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Vertical fluted walnut cabinetry paired with a mitered travertine waterfall island and concealed pantry storage.',
    designNotes:
      'Engineered for high-frequency Indian cooking without sacrificing gallery-grade calm. Concealed appliances, moisture-sealed carcasses, and effortless ergonomic zoning keep every countertop uncluttered.',
    materials: [
      'Fluted Walnut Veneer',
      'Honed Travertine Slab',
      'Brushed Gold Hardware',
      'Soft-Close German Fittings',
    ],
  },
  {
    id: 'executive-studio-office',
    title: 'Executive Studio Office',
    showcaseLabel: 'Showcase Concept · Commercial Atelier',
    categories: ['Modern Minimalist', 'Rustic & Woody'],
    designStyleOption: 'Contemporary Luxury',
    location: 'Vatika City Central, Ambala',
    area: '1,800 sq. ft.',
    image: '/src/assets/images/studio_ethos_atelier_1798806367059.jpg',
    imagePosition: 'object-[50%_35%]',
    aspectClass: 'aspect-[3/4]',
    summary:
      'An intimate material library and design studio bathed in north-facing industrial window light with custom solid teak worktables.',
    designNotes:
      'Crafted to inspire tactile decision-making—clients review stone slabs, timber grains, brass hardware, and architectural blueprints side by side under true daylight.',
    materials: [
      'Solid Burma Teak',
      'Exposed Kiln Brick',
      'Brushed Brass Hardware',
      'Handwoven Linen Drapery',
    ],
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  projectTypeOption: string;
  description: string;
  deliverables: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interiors',
    number: '01',
    title: 'Residential Interiors',
    projectTypeOption: 'Residential Interiors',
    description:
      'Custom homes, villas, and apartments shaped around how your family truly lives—from serene minimalist suites to warm woody and botanical sanctuaries.',
    deliverables: 'Space Planning · Custom Millwork · Lighting & Material Palette',
  },
  {
    id: 'architectural-planning',
    number: '02',
    title: 'Architectural Planning',
    projectTypeOption: 'Architectural Planning',
    description:
      'Thoughtful ground-up architectural layouts, climate-responsive elevations, and natural light optimization rooted in structural clarity and Vastu harmony.',
    deliverables: 'Site Analysis · Elevations · Working Drawings & Structural Coordination',
  },
  {
    id: 'commercial-office',
    number: '03',
    title: 'Commercial & Office Spaces',
    projectTypeOption: 'Commercial & Office Space',
    description:
      'Distinctive studios, clinics, retail showrooms, and executive offices engineered for acoustic comfort, spatial flow, and unmistakable brand presence.',
    deliverables: 'Spatial Zoning · Brand Atmosphere · Custom Fixtures & Signage',
  },
  {
    id: 'turnkey-delivery',
    number: '04',
    title: 'Turnkey Concept-to-Delivery',
    projectTypeOption: 'Turnkey Concept-to-Delivery',
    description:
      'Single-point accountability from initial sketches and transparent budgeting through civil execution, artisan carpentry, and final handover.',
    deliverables: 'Transparent BOQs · Site Supervision · End-to-End Handover',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Budget Alignment',
    duration: 'Week 1 – 2',
    summary:
      'In-depth lifestyle conversations, site measurements, and an honest budget framework established upfront.',
    details:
      'Paras Julka meets with you personally at your site or our Vatika City Central studio to understand family routines, aesthetic inclinations, and exact financial boundaries—ensuring we design smartly within your target budget without surprise add-ons.',
    deliverable: 'Site Brief · Functional Zoning · Transparent Budget Roadmap',
  },
  {
    number: '02',
    title: 'Concept & 3D Visualization',
    duration: 'Week 3 – 5',
    summary:
      'Original architectural layouts and photorealistic 3D views tailored from scratch—never recycled templates.',
    details:
      'Whether you gravitate toward modern minimalism, rustic woody textures, or courtyard greenery, we craft bespoke spatial concepts and 3D renders so you experience proportions, daylight, and sightlines before a single wall is built.',
    deliverable: '2D Spatial Layouts · Photorealistic 3D Renders · Lighting Studies',
  },
  {
    number: '03',
    title: 'Material Curation',
    duration: 'Week 6 – 7',
    summary:
      'Tactile selection of stones, timber veneers, textiles, hardware, and fixtures in our studio library.',
    details:
      'We curate every surface sample together—comparing travertine, teakwood finishes, limewash tones, and hardware under natural light—accompanied by itemized contractor estimates for full financial clarity.',
    deliverable: 'Physical Material Board · Detailed Working Drawings · Final BOQ',
  },
  {
    number: '04',
    title: 'Precision Delivery',
    duration: 'Execution Phase',
    summary:
      'Dedicated site supervision, skilled craftsmanship checks, and seamless turnkey handover on schedule.',
    details:
      'Our team coordinates civil teams, carpenters, electrical, and finishing artisans directly on site, maintaining strict dimensional accuracy and cleanliness right through final styling and key handover.',
    deliverable: 'Weekly Site Audits · Quality Snagging · Ready-to-Move Handover',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: FaqItem[] = [
  {
    question: 'How does Dream Designers ensure designs fit my budget without hidden extras?',
    answer:
      'We establish a realistic budget envelope during our very first discovery meeting. Every material specification and joinery detail is mapped to itemized cost clarity upfront—we never push unnecessary embellishments or inflated upgrades.',
  },
  {
    question: 'Do you take on both architectural planning and full turnkey interior execution?',
    answer:
      'Yes. You can engage us for complete ground-up architectural planning, standalone interior design & 3D consultancy, or end-to-end turnkey execution where our team manages everything from civil work to final handover.',
  },
  {
    question: 'What locations do you serve beyond Ambala?',
    answer:
      'While our studio is based in Sector 23, Vatika City Central, Ambala, we regularly undertake residential and commercial commissions across Ambala Cantt, Chandigarh Tricity, Panchkula, Kurukshetra, Yamunanagar, and nearby regions.',
  },
  {
    question: 'How do I book an initial studio consultation with Paras Julka?',
    answer:
      'You can submit your project brief in the inquiry form below, call us directly at 072065 57887, or start a WhatsApp conversation during studio hours (Monday to Saturday, 10:00 AM – 6:00 PM).',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  theme: string;
  attribution: string;
  projectContext: string;
}

export const VERIFIED_REVIEWS: TestimonialItem[] = [
  {
    id: 'review-1',
    theme: 'No Copy-Paste Interiors',
    quote:
      'Paras Julka took the time to understand how our family actually lives rather than showing us generic catalogue templates. Every room feels calm, original, and unmistakably ours.',
    attribution: 'Verified Google Review',
    projectContext: 'Residential Interior · Ambala',
  },
  {
    id: 'review-2',
    theme: 'Rustic Woody & Natural Greenery',
    quote:
      'We wanted a warm woody aesthetic blended with indoor greenery and natural light. Dream Designers translated that vision seamlessly into custom timber detailing and courtyard-inspired corners.',
    attribution: 'Verified Google Review',
    projectContext: 'Bespoke Home Design · Ambala',
  },
  {
    id: 'review-3',
    theme: 'Honest Respect for Budget',
    quote:
      'What truly sets the studio apart is their integrity around budgets. Paras guided us on where to invest and where to keep things understated—never pushing unnecessary extras.',
    attribution: 'Verified Google Review',
    projectContext: 'Turnkey Residence · Haryana',
  },
  {
    id: 'review-4',
    theme: 'Seamless Concept-to-Completion',
    quote:
      'From the earliest 3D concepts to final site execution, the professionalism and attention to finish quality made the entire journey stress-free and punctual.',
    attribution: 'Verified Google Review',
    projectContext: 'Full Home Execution · Ambala',
  },
];
