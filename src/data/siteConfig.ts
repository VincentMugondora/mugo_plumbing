export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  iconKey: 'emergency' | 'drain' | 'pipe' | 'bathroom' | 'kitchen' | 'leak';
  featured?: boolean;
  inOfferCatalog: boolean;
}

export interface SuburbDispatchItem {
  name: string;
  eta: string;
  focus: string;
  commonCallouts: string;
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

export interface TestimonialItem {
  name: string;
  role: string;
  suburb: string;
  quote: string;
}

export const siteConfig = {
  business: {
    name: 'Mugo Plumbing Solutions',
    legalName: 'Mugo Plumbing Solutions (Pvt) Ltd',
    tagline: 'Precision plumbing, trusted traditions.',
    description:
      '24/7 residential and commercial plumbing in Harare, Zimbabwe. Emergency burst pipes, leak detection, solar geyser repairs, borehole pumps, JoJo tanks, and blocked drains dispatched from Bank St, Harare.',
    url: 'https://mugoplumbing.co.zw',
    domain: 'mugoplumbing.co.zw',
    phoneDisplay: '+263 776 477 958',
    phoneHref: 'tel:+263776477958',
    whatsappDigits: '263776477958',
    email: 'dispatch@mugoplumbing.co.zw',
    address: {
      streetAddress: 'Bank St',
      addressLocality: 'Harare',
      addressRegion: 'Harare',
      postalCode: '',
      addressCountry: 'ZW',
      full: 'Bank St, Harare, Zimbabwe',
    },
    geo: {
      latitude: -17.8318,
      longitude: 31.0456,
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bank+St,+Harare,+Zimbabwe',
    workingHours: {
      emergency: '24/7 Emergency Dispatch (Every Day)',
      weekdays: 'Mon–Fri · 8:00 AM–6:00 PM',
      saturday: 'Saturday · 9:00 AM–5:00 PM',
      sunday: 'Sunday · 24/7 Emergency Callouts',
    },
    priceRange: '$$',
  },

  navLinks: [
    { label: 'Services', href: '#services', sectionId: 'services' },
    { label: 'Areas', href: '#areas', sectionId: 'areas' },
    { label: 'Plans', href: '#plans', sectionId: 'plans' },
    { label: 'FAQ', href: '#faq', sectionId: 'faq' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ],

  heroStats: [
    { value: '560+', label: 'Harare projects completed' },
    { value: '20–45m', label: 'Average Harare response' },
    { value: '24/7', label: 'Emergency dispatch' },
    { value: 'Upfront', label: 'Written quotes first' },
  ],

  services: [
    {
      number: '01',
      id: 'emergency-burst-pipes',
      title: 'Emergency Burst Pipes & Leak Detection',
      shortTitle: 'Emergency Burst Pipes',
      description:
        'Dispatched 24/7 from Bank St, Harare to isolate burst mains, repair ruptured copper or PPR lines, and pinpoint hidden underground leaks using acoustic and pressure diagnostics before structural water damage or council bill spikes occur.',
      iconKey: 'emergency',
      featured: true,
      inOfferCatalog: true,
    },
    {
      number: '02',
      id: 'solar-geyser-systems',
      title: 'Solar Geyser Installations & Repairs',
      shortTitle: 'Solar Geyser Systems',
      description:
        'Full installation and same-day repair of high-pressure and low-pressure evacuated-tube solar geysers across Harare. We replace cracked tubes, thermostats, electrical backup elements, pressure valves, and manifolds for dependable hot water during load shedding.',
      iconKey: 'pipe',
      inOfferCatalog: true,
    },
    {
      number: '03',
      id: 'borehole-pumps-jojo-tanks',
      title: 'Borehole Pumps & JoJo Tank Systems',
      shortTitle: 'Borehole & JoJo Tanks',
      description:
        'Engineered backup water setups combining submersible borehole pumps, JoJo storage tanks, float switches, automatic pressure booster pumps, and non-return valves so your Harare home or business keeps steady pressure during municipal cuts.',
      iconKey: 'leak',
      inOfferCatalog: true,
    },
    {
      number: '04',
      id: 'blocked-drains-sewer-lines',
      title: 'Blocked Drains & Sewer Lines',
      shortTitle: 'Blocked Drains & Sewers',
      description:
        'Fast unblocking of kitchen gullies, toilets, stormwater drains, and main sewer lines using mechanical drain rods and high-pressure water jetting. We remove tree roots, grease buildup, and silt without damaging underground pipework.',
      iconKey: 'drain',
      inOfferCatalog: true,
    },
    {
      number: '05',
      id: 'bathroom-remodeling',
      title: 'Bathroom Fixtures & Renovations',
      shortTitle: 'Bathroom Plumbing',
      description:
        'Clean installation and replacement of concealed cisterns, mixers, frameless shower valves, bathtubs, and drainage traps. Every bathroom upgrade is pressure-tested and sealed neatly for long-term daily reliability.',
      iconKey: 'bathroom',
      inOfferCatalog: false,
    },
    {
      number: '06',
      id: 'kitchen-commercial-plumbing',
      title: 'Kitchen & Commercial Plumbing',
      shortTitle: 'Kitchen & Commercial',
      description:
        'Reliable pipework for residential kitchens, restaurants, offices, and industrial premises around Harare CBD. We handle grease traps, commercial sinks, dishwasher supply lines, shut-off valves, and preventative contract maintenance.',
      iconKey: 'kitchen',
      inOfferCatalog: false,
    },
  ] satisfies ServiceItem[],

  aboutPillars: [
    {
      title: 'Tailored Harare solutions',
      description:
        'We engineer repairs around real Harare conditions—municipal pressure swings, borehole booster integration, and solar thermal efficiency.',
    },
    {
      title: 'Upfront written pricing',
      description:
        'You receive a clear, itemized cost covering labor and SABS-approved materials before any work begins, with zero surprise add-ons.',
    },
    {
      title: 'Vetted 24/7 technicians',
      description:
        'One accountable local team dispatched from Bank St for urgent night callouts, installations, and scheduled property care.',
    },
  ],

  harareSuburbs: [
    {
      name: 'Harare CBD',
      eta: '15–25 min',
      focus: 'Commercial & Office Plumbing',
      commonCallouts: 'Burst risers, office restrooms, grease traps & main shut-off valves',
      available: true,
    },
    {
      name: 'Borrowdale',
      eta: '30–45 min',
      focus: 'Borehole & Solar Geyser Care',
      commonCallouts: 'Booster pump pressure systems, JoJo tanks & pressurized solar geysers',
      available: true,
    },
    {
      name: 'Avondale',
      eta: '20–30 min',
      focus: 'Apartments & Leak Detection',
      commonCallouts: 'Hidden pipe leaks, electric/solar geysers & rapid drain unblocking',
      available: true,
    },
    {
      name: 'Mount Pleasant',
      eta: '25–40 min',
      focus: 'Residential & Backup Water',
      commonCallouts: 'JoJo tank plumbing, sewer root clearing & bathroom valve upgrades',
      available: true,
    },
    {
      name: 'Greendale',
      eta: '25–40 min',
      focus: 'Solar Thermal & Pipe Repairs',
      commonCallouts: 'Evacuated-tube replacements, galvanized-to-PPR repiping & booster pumps',
      available: true,
    },
    {
      name: 'Waterfalls',
      eta: '25–40 min',
      focus: 'Emergency Bursts & Drains',
      commonCallouts: '24/7 burst pipe repairs, septic/sewer line jetting & tank stands',
      available: true,
    },
    {
      name: 'Marlborough',
      eta: '30–45 min',
      focus: 'New Builds & Tank Setups',
      commonCallouts: 'Borehole pump integration, full house reticulation & solar geysers',
      available: true,
    },
    {
      name: 'Hatfield',
      eta: '20–35 min',
      focus: 'Home & Guesthouse Plumbing',
      commonCallouts: 'Blocked drains, geyser elements/thermostats & leak isolation',
      available: true,
    },
  ] satisfies SuburbDispatchItem[],

  testimonials: [
    {
      name: 'Gabriel Bennet',
      role: 'Homeowner',
      suburb: 'Avondale, Harare',
      quote:
        'A pressurized pipe burst behind our kitchen wall at 9 PM. Mugo Plumbing arrived from Bank St in under 30 minutes, quoted upfront, and completed a clean permanent repair the same night.',
    },
    {
      name: 'Tariro Chikwanda',
      role: 'Property Manager',
      suburb: 'Borrowdale, Harare',
      quote:
        'They re-plumbed our 5,000L JoJo tank and booster pump manifold with proper non-return valves. Water pressure across all three bathrooms has been rock solid ever since.',
    },
    {
      name: 'Tinashe Moyo',
      role: 'Operations Director',
      suburb: 'Harare CBD',
      quote:
        'Reliable commercial response whenever our restaurant drains or hot water cylinders need service. Clear invoicing and SABS fittings every single callout.',
    },
  ] satisfies TestimonialItem[],

  maintenancePlans: [
    {
      code: 'PLAN 01',
      name: 'Basic Residential',
      priceUsd: 150,
      cadence: '/ month',
      benefits: [
        'Biannual solar geyser & valve check',
        '10% discount on all repair parts',
        'Two scheduled inspections per month',
        'Priority 24/7 WhatsApp & phone dispatch',
        'Zero callout fee for diagnostic checks',
        'JoJo tank float & booster pressure test',
      ],
      ctaLabel: 'Choose Basic',
    },
    {
      code: 'PLAN 02',
      name: 'Silver Property Care',
      priceUsd: 180,
      cadence: '/ month',
      highlighted: true,
      benefits: [
        'Full borehole pump & tank maintenance',
        '15% discount on emergency repairs',
        'Two scheduled inspections per month',
        'Unlimited free diagnostic call-ins',
        'Annual high-pressure drain flush',
        'Dedicated Harare senior technician',
      ],
      ctaLabel: 'Choose Silver',
    },
    {
      code: 'PLAN 03',
      name: 'Golden Commercial',
      priceUsd: 200,
      cadence: '/ month',
      benefits: [
        'Commercial grease-trap & drain upkeep',
        '20% discount on emergency repairs',
        'Weekly or bi-weekly compliance checks',
        'Guaranteed under-30 min CBD dispatch',
        'No charge for after-hours callout checks',
        'Consolidated monthly corporate billing',
      ],
      ctaLabel: 'Choose Golden',
    },
  ] satisfies MaintenancePlan[],

  faqs: [
    {
      id: 'harare-emergency-response-time',
      question: 'How fast can Mugo Plumbing Solutions reach a plumbing emergency in Harare?',
      answer:
        'Our Bank St dispatch team reaches Harare CBD, Avondale, and Hatfield within 20 to 35 minutes, and Borrowdale, Mount Pleasant, Greendale, Waterfalls, or Marlborough within 30 to 45 minutes. Our licensed plumbers operate 24/7 with stocked vans for immediate burst-pipe isolation, stopcock replacement, and emergency leak repairs.',
    },
    {
      id: 'solar-geyser-repairs-harare',
      question: 'Do you repair and install solar geysers in Harare?',
      answer:
        'Yes. We supply, install, and repair both high-pressure and low-pressure evacuated-tube solar geysers across Harare. Our technicians replace broken glass tubes, faulty thermostats, electrical backup elements, pressure-control valves, and leaking copper manifolds, ensuring reliable hot water during ZESA load shedding and winter mornings without unnecessary full-unit replacements.',
    },
    {
      id: 'borehole-pump-jojo-tank-setup',
      question: 'Can you install borehole booster pumps and JoJo water tank systems?',
      answer:
        'Yes. We design and install complete Harare backup water systems, including submersible borehole pumps, elevated or ground-level JoJo tanks, float valves, automated booster pumps, and non-return check valves. Every installation switches smoothly between municipal council water and tank supply while protecting your household pipes from pressure spikes.',
    },
    {
      id: 'upfront-quoting-pricing',
      question: 'Do you provide upfront quotes before starting plumbing work?',
      answer:
        'Yes. Every job begins with an on-site or WhatsApp photo assessment followed by a clear, itemized written quote covering labor and SABS-approved fittings. We never start chargeable repairs without your approval, and we confirm emergency callout fees upfront before dispatching a technician to your Harare property.',
    },
    {
      id: 'blocked-drains-chemical-cleaners',
      question: 'What should I do if my drain or sewer line is blocked?',
      answer:
        'Stop running water into the affected sink, shower, or toilet to prevent sewage overflow, and avoid pouring harsh chemical cleaners that corrode PVC joints. Book a Mugo drain technician for mechanical rodding or high-pressure water jetting, which clears grease, roots, and silt safely on the first visit.',
    },
    {
      id: 'hidden-underground-water-leak',
      question: 'How can I tell if I have a hidden underground water leak?',
      answer:
        'Turn off every tap, toilet cistern, and borehole feed, then watch your municipal water meter dial for fifteen minutes. Any movement indicates a hidden leak. Other warning signs include damp perimeter walls, warm floor tiles, sudden drops in shower pressure, or unexplained spikes in your monthly Harare City water bill.',
    },
  ] satisfies FaqItem[],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ??
    'Hello Mugo Plumbing Solutions, I need plumbing assistance in Harare. Please assist with a quote or dispatch.';
  return `https://wa.me/${siteConfig.business.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
