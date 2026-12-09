export type ServiceCategory = 'all' | 'water-solar' | 'drains-pipes' | 'emergency';

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'all'>;
  photoKey: 'burst' | 'bathroom' | 'emergency' | 'solar' | 'borehole' | 'drains';
  photoAlt: string;
  ctaLabel: string;
  ctaVariant: 'navy' | 'royal' | 'ice';
  ctaAction: 'book' | 'whatsapp';
  featured?: boolean;
}

export interface PlumberProfile {
  id: string;
  name: string;
  specialty: string;
  city: string;
  photoIndex: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  available: boolean;
}

export interface MaintenancePlan {
  code: string;
  name: string;
  priceUsd: number;
  cadence: string;
  highlighted?: boolean;
  benefits: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  business: {
    name: 'Mugo Plumbing Solutions',
    legalName: 'Mugo Plumbing Solutions (Pvt) Ltd',
    tagline: 'Precision plumbing, trusted traditions.',
    description:
      'Reliable 24/7 residential and commercial plumbing in Harare, Zimbabwe. Emergency burst pipes, drain cleaning, leak detection, pipe installation, solar geysers, and borehole systems.',
    url: 'https://mugoplumbing.co.zw',
    domain: 'mugoplumbing.co.zw',
    phoneDisplay: '+263 776 477 958',
    phoneHref: 'tel:+263776477958',
    whatsappDigits: '263776477958',
    email: 'dispatch@mugoplumbing.co.zw',
    address: {
      streetAddress: '22 Murambaonde St',
      addressLocality: 'Harare',
      addressRegion: 'Harare',
      addressCountry: 'ZW',
      full: '22 Murambaonde St, Harare, Zimbabwe',
    },
    geo: {
      latitude: -17.8655,
      longitude: 30.9412,
    },
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=22+Murambaonde+St,+Harare,+Zimbabwe',
    workingHours: {
      weekdays: 'Mon–Fri · 8:00 AM–6:00 PM',
      saturday: 'Saturday · 9:00 AM–5:00 PM',
      sunday: 'Sunday · Closed',
    },
    priceRange: '$$',
  },

  navLinks: [
    { label: 'Home', href: '#top', sectionId: 'top' },
    { label: 'Services', href: '#services', sectionId: 'services' },
    { label: 'About', href: '#about', sectionId: 'about' },
    { label: 'Our plumbers', href: '#plumbers', sectionId: 'plumbers' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ],

  heroStats: [
    { value: '560+', label: 'Projects completed' },
    { value: '180+', label: 'Technicians' },
    { value: '24/7', label: 'Emergency response' },
    { value: 'Upfront', label: 'Pricing before work' },
  ],

  serviceCategories: [
    { key: 'all', label: 'All Services' },
    { key: 'water-solar', label: 'Water & Solar' },
    { key: 'drains-pipes', label: 'Drains & Pipes' },
    { key: 'emergency', label: '24/7 Emergency' },
  ] as const,

  services: [
    {
      number: '01',
      id: 'pipe-installation-repair',
      title: 'Burst Pipes & Leaks',
      description:
        'Same-hour shutoff, PPR and copper pipe replacement, and concealed leak tracing across Harare.',
      category: 'drains-pipes',
      photoKey: 'burst',
      photoAlt: 'Newly installed copper plumbing pipes and brass shutoff valves',
      ctaLabel: 'Book Now',
      ctaVariant: 'navy',
      ctaAction: 'book',
    },
    {
      number: '02',
      id: 'bathroom-remodeling',
      title: 'Bathroom & Kitchen',
      description:
        'Mixer taps, vanities, shower rough-ins, and full residential or commercial fixture installations.',
      category: 'drains-pipes',
      photoKey: 'bathroom',
      photoAlt: 'Modern white ceramic bathroom basin with chrome mixer faucet',
      ctaLabel: 'Book Now',
      ctaVariant: 'navy',
      ctaAction: 'book',
    },
    {
      number: '03',
      id: 'emergency-plumbing',
      title: '24/7 Emergency',
      description:
        'Day-and-night dispatch from Bank St CBD to Borrowdale, Avondale, Greendale, and Hatfield.',
      category: 'emergency',
      photoKey: 'emergency',
      photoAlt: 'Mugo Plumbing Solutions technician in navy uniform inspecting a bathroom tap',
      ctaLabel: 'WhatsApp Now',
      ctaVariant: 'ice',
      ctaAction: 'whatsapp',
      featured: true,
    },
    {
      number: '04',
      id: 'solar-geysers',
      title: 'Solar Geysers',
      description:
        'High-pressure and low-pressure solar geyser repairs, tube swaps, thermostats, and valves.',
      category: 'water-solar',
      photoKey: 'solar',
      photoAlt: 'Roof-mounted evacuated-tube solar geyser with copper pipework in Harare',
      ctaLabel: 'Get Quote',
      ctaVariant: 'royal',
      ctaAction: 'book',
    },
    {
      number: '05',
      id: 'borehole-jojo-tanks',
      title: 'Borehole & JoJo Tanks',
      description:
        'Booster pumps, pressure switches, float valves, and automatic borehole-to-house setups.',
      category: 'water-solar',
      photoKey: 'borehole',
      photoAlt: 'Green JoJo water storage tank connected to stainless steel booster pump with PPR piping',
      ctaLabel: 'Get Quote',
      ctaVariant: 'royal',
      ctaAction: 'book',
    },
    {
      number: '06',
      id: 'drain-pipe-cleaning',
      title: 'Blocked Drains',
      description:
        'Kitchen sinks, bathroom traps, gullies, and main sewer lines cleared cleanly without digging.',
      category: 'drains-pipes',
      photoKey: 'drains',
      photoAlt: 'Clean stainless steel under-sink P-trap and kitchen drainage pipework',
      ctaLabel: 'Get Quote',
      ctaVariant: 'ice',
      ctaAction: 'book',
    },
  ] satisfies ServiceItem[],

  aboutPillars: [
    {
      title: 'Tailored solutions',
      description: 'We recommend the work your property actually needs.',
    },
    {
      title: 'Upfront pricing',
      description: 'Know the cost before work begins.',
    },
    {
      title: 'Expert technicians',
      description: 'One team for installation, repairs, and ongoing care.',
    },
  ],

  whyChooseBento: {
    heading: 'Why Choose Mugo',
    subtitle:
      'Licensed Harare plumbers dispatched from Bank St CBD with stocked vans, written upfront quotes, and pressure-tested workmanship.',
    primaryMetric: {
      value: '45 min',
      label: 'Average Harare Dispatch',
    },
    secondaryMetric: {
      value: '10+',
      label: 'Harare Suburbs Served Daily',
    },
    supportMetric: {
      value: '24/7',
      label: 'Emergency Support',
    },
    promiseCard: {
      title: 'Upfront Written Quotes',
      quote:
        '“We diagnose every fault on site, explain the parts required, and confirm the price in writing before any work begins.”',
      attribution: 'Mugo Plumbing · Bank St, Harare',
    },
    accentMetric: {
      value: '100%',
      label: 'Pressure-Tested Work',
    },
  },

  serviceAreas: ['Harare', 'Bulawayo', 'Gweru', 'Mutare', 'Masvingo', 'Chinhoyi'] as const,

  harareSuburbsSchema: [
    'Harare CBD',
    'Borrowdale',
    'Avondale',
    'Mount Pleasant',
    'Greendale',
    'Waterfalls',
    'Marlborough',
    'Hatfield',
  ] as const,

  offerCatalogSchema: [
    'Emergency Burst Pipes & Leak Detection',
    'Solar Geyser Installations & Repairs',
    'Borehole Pumps & JoJo Tank Systems',
    'Blocked Drains & Sewer Lines',
  ] as const,

  plumbers: [
    { id: 'john-doe', name: 'John Doe', specialty: 'Residential plumbing', city: 'Harare', photoIndex: 1, available: true },
    { id: 'jane-smith', name: 'Jane Smith', specialty: 'Commercial plumbing', city: 'Harare', photoIndex: 2, available: true },
    { id: 'sam-wilson', name: 'Sam Wilson', specialty: 'Emergency plumbing', city: 'Harare', photoIndex: 3, available: true },
    { id: 'emily-johnson', name: 'Emily Johnson', specialty: 'Water heater installation', city: 'Harare', photoIndex: 4, available: true },
    { id: 'michael-brown', name: 'Michael Brown', specialty: 'Sewer line repair', city: 'Bulawayo', photoIndex: 5, available: true },
    { id: 'sarah-lee', name: 'Sarah Lee', specialty: 'Pipe inspection & leak detection', city: 'Gweru', photoIndex: 6, available: true },
    { id: 'david-white', name: 'David White', specialty: 'Drain cleaning', city: 'Mutare', photoIndex: 7, available: true },
    { id: 'anna-green', name: 'Anna Green', specialty: 'Gas fitting', city: 'Masvingo', photoIndex: 8, available: true },
    { id: 'chris-black', name: 'Chris Black', specialty: 'Leak repair', city: 'Chinhoyi', photoIndex: 9, available: true },
    { id: 'linda-brown', name: 'Linda Brown', specialty: 'Bathroom remodeling', city: 'Harare', photoIndex: 10, available: true },
  ] satisfies PlumberProfile[],

  maintenancePlans: [
    {
      code: 'PLAN 01',
      name: 'Basic Plan',
      priceUsd: 150,
      cadence: '/ month',
      benefits: [
        'Equipment maintenance',
        '10% discount on repairs',
        'Two inspections per month',
        'Unlimited free call-ins',
        'No charge for checks',
        'New coupons',
      ],
      ctaLabel: 'Choose Basic',
    },
    {
      code: 'PLAN 02',
      name: 'Silver Plan',
      priceUsd: 180,
      cadence: '/ month',
      highlighted: true,
      benefits: [
        'Equipment maintenance',
        '10% discount on repairs',
        'Two inspections per month',
        'Unlimited free call-ins',
        'No charge for checks',
        'New coupons',
      ],
      ctaLabel: 'Choose Silver',
    },
    {
      code: 'PLAN 03',
      name: 'Golden Plan',
      priceUsd: 200,
      cadence: '/ month',
      benefits: [
        'Equipment maintenance',
        '10% discount on repairs',
        'Two inspections per month',
        'Unlimited free call-ins',
        'No charge for checks',
        'New coupons',
      ],
      ctaLabel: 'Choose Golden',
    },
  ] satisfies MaintenancePlan[],

  faqs: [
    {
      id: 'clogged-drain',
      question: 'What should I do if my drain is clogged?',
      answer:
        'Stop using the affected fixture. If water is backing up or the clog keeps returning, book a drain inspection so a plumber can find the cause.',
    },
    {
      id: 'chemical-drain-cleaners',
      question: 'Can I use chemical drain cleaners?',
      answer:
        'We advise against harsh chemical drain cleaners because they corrode PVC joints, weaken older metal pipes, and rarely clear solid root or grease blockages. Mechanical rodding or high-pressure water jetting clears the line safely without damaging your plumbing.',
    },
    {
      id: 'plumbing-leak-signs',
      question: 'How can I tell if I have a plumbing leak?',
      answer:
        'Turn off every tap and cistern, then check your water meter for fifteen minutes—any movement indicates a hidden leak. Damp walls, warm floor patches, sudden pressure drops, or rising monthly water bills are also strong warning signs.',
    },
    {
      id: 'when-to-call-plumber',
      question: 'How do I know when to call a plumber?',
      answer:
        'Call a licensed plumber immediately for burst pipes, sewage backups, no hot water, recurring drain clogs, or unexplained water loss. Prompt professional repairs prevent structural water damage and give you an upfront quote before work starts.',
    },
  ] satisfies FaqItem[],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ??
    'Hello Mugo Plumbing Solutions, I need plumbing assistance in Harare. Please assist with a quote or dispatch.';
  return `https://wa.me/${siteConfig.business.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
