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

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  lead: string;
  body: string;
  spotlightQuote: string;
  date: string;
  photoKey: 'solarJob' | 'drains' | 'burst' | 'borehole';
  photoAlt: string;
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
    tagline: '24/7 plumbers based on Bank St, Harare.',
    description:
      '24/7 residential and commercial plumbers based on Bank St, Harare, serving Harare and all of Zimbabwe. We fix burst pipes, solar geysers, borehole booster pumps, JoJo tanks, and blocked drains with written quotes upfront.',
    url: 'https://www.mugoplumbing.co.zw',
    domain: 'mugoplumbing.co.zw',
    phoneDisplay: '+263 776 477 958',
    phoneHref: 'tel:+263776477958',
    whatsappDigits: '263776477958',
    email: 'mugoplumbingsolutions@gmail.com',
    address: {
      streetAddress: 'Bank St',
      addressLocality: 'Harare',
      addressRegion: 'Harare',
      addressCountry: 'ZW',
      full: 'Bank St, Harare, Zimbabwe',
    },
    geo: {
      latitude: -17.8318,
      longitude: 31.0456,
    },
    mapsUrl: 'https://share.google/SavMR4vUM9rNGuAGX',
    reviewUrl: 'https://g.page/r/CSKmp1FwcRDeEBM/review',
    googleMapsCidUrl:
      'https://www.google.com/maps/place/Mugo+Plumbing+Solutions/data=!4m2!3m1!1s0x0:0xde10717051a7a622',
    sameAs: [
      'https://www.google.com/maps/place/Mugo+Plumbing+Solutions/data=!4m2!3m1!1s0x0:0xde10717051a7a622',
      'https://www.youtube.com/@MugoPlumbingSolutions',
      'https://www.linkedin.com/company/mugo-plumbing/',
    ],
    workingHours: {
      weekdays: 'Mon–Fri · 8:00 AM–6:00 PM',
      saturday: 'Saturday · 9:00 AM–5:00 PM',
      sunday: 'Sunday · Closed',
    },
    priceRange: '$$',
  },

  navLinks: [
    { label: 'Home', href: '/', sectionId: 'top' },
    { label: 'Services', href: '/services/', sectionId: 'services' },
    { label: 'About', href: '/about/', sectionId: 'about' },
    { label: 'Coverage', href: '/coverage/', sectionId: 'plumbers' },
    { label: 'Contact', href: '/contact/', sectionId: 'contact' },
  ],

  heroStats: [
    { value: '30-45 min', label: 'Typical Harare arrival' },
    { value: 'Bank St CBD', label: 'Direct crew dispatch' },
    { value: 'Written quotes', label: 'Confirmed before we start' },
  ],

  serviceCategories: [
    { key: 'all', label: 'All services' },
    { key: 'water-solar', label: 'Water & solar' },
    { key: 'drains-pipes', label: 'Drains & pipes' },
    { key: 'emergency', label: '24/7 emergency' },
  ] as const,

  services: [
    {
      number: '01',
      id: 'pipe-installation-repair',
      title: 'Burst pipes & leaks',
      description:
        'A burst pipe can flood your yard in minutes. We shut off the line fast, replace split copper or PPR piping, and trace hidden wall leaks across Harare.',
      category: 'drains-pipes',
      photoKey: 'burst',
      photoAlt: 'Exposed copper hot and cold pipework with brass taps, isolation ball valve, and PVC waste line installed in Harare',
      ctaLabel: 'Book now',
      ctaVariant: 'navy',
      ctaAction: 'book',
    },
    {
      number: '02',
      id: 'bathroom-remodeling',
      title: 'Bathroom & kitchen',
      description:
        'We fit matte-black and chrome mixers, vanity basins, toilets, and shower lines cleanly. Works for both home upgrades and new builds.',
      category: 'drains-pipes',
      photoKey: 'bathroom',
      photoAlt: 'Modern ceramic bathroom vanity basin with matte-black mixer, toilet, and built-in tub installed by Mugo Plumbing',
      ctaLabel: 'Book now',
      ctaVariant: 'navy',
      ctaAction: 'book',
    },
    {
      number: '03',
      id: 'emergency-plumbing',
      title: '24/7 emergency callouts',
      description:
        'Leaks rarely wait for business hours. Our Bank St vans run day and night across Borrowdale, Avondale, Greendale, Hatfield, and the CBD.',
      category: 'emergency',
      photoKey: 'emergency',
      photoAlt: 'Mugo Plumbing Solutions plumber in blue hi-vis workwear fitting a chrome bath mixer in Harare',
      ctaLabel: 'WhatsApp now',
      ctaVariant: 'ice',
      ctaAction: 'whatsapp',
      featured: true,
    },
    {
      number: '04',
      id: 'solar-geysers',
      title: 'Solar geysers',
      description:
        'Cold shower this morning? We install and repair high-pressure and low-pressure solar geysers, swap cracked tubes, and replace faulty thermostats and valves.',
      category: 'water-solar',
      photoKey: 'solar',
      photoAlt: 'Dual roof-mounted Union Power evacuated-tube solar geysers with copper manifold piping and brass valve in Harare',
      ctaLabel: 'Get a quote',
      ctaVariant: 'royal',
      ctaAction: 'book',
    },
    {
      number: '05',
      id: 'borehole-jojo-tanks',
      title: 'Borehole & JoJo tanks',
      description:
        'We plumb JoJo tanks, DAB booster pumps, float valves, and pressure switches so your house keeps steady water pressure when council water cuts off.',
      category: 'water-solar',
      photoKey: 'borehole',
      photoAlt: 'Dual green JoJo water storage tanks connected to a DAB automatic booster pump and blue PVC manifold with shutoff valves',
      ctaLabel: 'Get a quote',
      ctaVariant: 'royal',
      ctaAction: 'book',
    },
    {
      number: '06',
      id: 'drain-pipe-cleaning',
      title: 'Blocked drains & sewer lines',
      description:
        'Slow sink or overflowing gully trap? We clear kitchen traps, bathroom drains, and 110mm sewer lines cleanly, and lay new PVC lines when old pipes collapse.',
      category: 'drains-pipes',
      photoKey: 'drains',
      photoAlt: 'Newly laid underground 110mm PVC sewer and drainage pipework with Y-junctions in an excavated Harare trench',
      ctaLabel: 'Get a quote',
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
    heading: 'Why homeowners call Mugo',
    subtitle:
      'Our plumbers leave straight from Bank St with stocked vans, check the fault on site, and hand you a written price before picking up a wrench.',
    primaryMetric: {
      value: '45 min',
      label: 'Typical Harare dispatch',
    },
    secondaryMetric: {
      value: '10+',
      label: 'Harare suburbs covered daily',
    },
    supportMetric: {
      value: '24/7',
      label: 'Day and night callouts',
    },
    promiseCard: {
      title: 'Written quotes upfront',
      quote:
        '"We check the problem on site, show you the exact parts needed, and give you a written price before we touch a single pipe."',
      attribution: 'Mugo Plumbing · Bank St, Harare',
    },
    accentMetric: {
      value: '100%',
      label: 'Pressure-tested before we leave',
    },
  },

  serviceAreas: [
    'Harare',
    'Bulawayo',
    'Gweru',
    'Mutare',
    'Masvingo',
    'Chinhoyi',
    'Marondera',
    'Kwekwe',
    'Kadoma',
    'Victoria Falls',
    'Ruwa',
    'Norton',
    'Chitungwiza',
  ] as const,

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
    'Emergency Burst Pipes & Concealed Leak Detection',
    'Solar Geyser Installations & Repairs',
    'Borehole Booster Pumps & JoJo Tank Systems',
    'Bathroom & Kitchen Fixture Installations',
    'Blocked Drains & 110mm Sewer Lines',
    '24/7 Emergency Plumbing & Commercial Maintenance SLAs',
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

  testimonials: [
    {
      id: 'tendai-borrowdale',
      initials: 'TM',
      name: 'Tendai M.',
      role: 'Borrowdale · Solar geyser',
      lead: '"Shut off the leak in 35 minutes."',
      body: 'Our solar geyser split on a Sunday evening in Borrowdale. Mugo isolated the roof line fast and charged the exact quote we agreed on.',
      spotlightQuote:
        '"Our solar geyser split on a Sunday evening in Borrowdale. Mugo isolated the line in 35 minutes and charged the exact quote we agreed on."',
      date: '08/12/2025',
      photoKey: 'solarJob',
      photoAlt: 'Mugo Plumbing solar geyser copper pipework installation in Harare',
    },
    {
      id: 'farai-mt-pleasant',
      initials: 'FN',
      name: 'Farai N.',
      role: 'Mount Pleasant · Drain clearing',
      lead: '"Cleared in under an hour."',
      body: 'Our kitchen gully backed up right before dinner. They rodded the line without touching the paving and washed the driveway down before leaving.',
      spotlightQuote:
        '"Our kitchen gully backed up in Mount Pleasant. They cleared it in under an hour with no digging and left the paving spotless."',
      date: '02/12/2025',
      photoKey: 'drains',
      photoAlt: 'Clean under-sink stainless steel kitchen trap pipework',
    },
    {
      id: 'chipo-greendale',
      initials: 'CT',
      name: 'Chipo T.',
      role: 'Greendale · Burst main',
      lead: '"Fixed on the first visit."',
      body: 'The main pipe under our driveway burst before work. Their Bank St van already had copper and PPR fittings on board, so we didn\'t lose half the day waiting on parts.',
      spotlightQuote:
        '"Our driveway supply pipe burst early morning in Greendale. The Bank St van already had copper and PPR spares on board and finished it in one visit."',
      date: '26/11/2025',
      photoKey: 'burst',
      photoAlt: 'Exposed copper hot and cold pipework with brass taps, isolation ball valve, and PVC waste line installed in Harare',
    },
    {
      id: 'rumbidzai-avondale',
      initials: 'RK',
      name: 'Rumbidzai K.',
      role: 'Avondale · JoJo & booster',
      lead: '"Strong pressure in every tap now."',
      body: 'They hooked up our 5,000L JoJo tank and booster pump with neat blue manifold piping. No loud rattling inside the house either.',
      spotlightQuote:
        '"They connected our 5,000L JoJo tank and booster pump in Avondale with neat piping and clean automatic switchover."',
      date: '14/11/2025',
      photoKey: 'borehole',
      photoAlt: 'Green JoJo water tank and stainless steel booster pump setup',
    },
  ] satisfies TestimonialItem[],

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
      id: 'harare-emergency-response',
      question: 'How fast can a 24/7 plumber reach Borrowdale, Avondale, or Greendale in Harare?',
      answer:
        'Our vans dispatch straight from Bank St in Harare CBD, typically reaching Harare CBD and inner suburbs in 20 to 30 minutes and Borrowdale, Avondale, Mount Pleasant, Greendale, Hatfield, or Waterfalls in 30 to 45 minutes, day or night.',
    },
    {
      id: 'solar-geyser-repairs-harare',
      question: 'Do you repair both high-pressure and low-pressure solar geysers in Harare?',
      answer:
        'Yes. We install and repair high-pressure and low-pressure evacuated-tube solar geysers across Harare and Zimbabwe, including Union Power and Solahart units. Our trucks carry replacement glass tubes, thermostats, backup electric elements, pressure valves, and copper pipework for first-visit fixes.',
    },
    {
      id: 'jojo-tank-booster-pump',
      question: 'Can you connect a JoJo tank and DAB booster pump to my borehole?',
      answer:
        'Yes. We plumb single or dual JoJo storage tanks with DAB Esybox or stainless booster pumps, heavy-duty float valves, pressure switches, and non-return valves so your home keeps strong, steady tap pressure automatically whenever council water cuts off.',
    },
    {
      id: 'upfront-quotes-nationwide',
      question: 'How does Mugo Plumbing quote jobs, and do you work outside Harare?',
      answer:
        'We inspect the fault on site or review your WhatsApp photo first, then hand you a clear written quote covering parts and labour before work starts. We run 24/7 in Harare and send stocked crews nationwide across Zimbabwe, including Bulawayo, Mutare, Gweru, Masvingo, and Ruwa.',
    },
  ] satisfies FaqItem[],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text =
    message ??
    'Hello Mugo Plumbing Solutions, I need plumbing assistance in Harare. Please assist with a quote or dispatch.';
  return `https://wa.me/${siteConfig.business.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
