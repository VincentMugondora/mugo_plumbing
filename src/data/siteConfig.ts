export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  inOfferCatalog: boolean;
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
    description:
      '24/7 residential and commercial plumbers based at Bank St, Harare, Zimbabwe. Burst pipe repairs, leak detection, solar geysers, borehole pumps, JoJo tanks, and blocked drains.',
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
      addressCountry: 'ZW',
      full: 'Bank St, Harare, Zimbabwe',
    },
    geo: {
      latitude: -17.8318,
      longitude: 31.0456,
    },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bank+St,+Harare,+Zimbabwe',
    hours: {
      emergency: '24/7 Emergency Callouts (Harare)',
      weekdays: 'Mon–Fri · 8:00 AM–6:00 PM',
      saturday: 'Saturday · 9:00 AM–5:00 PM',
      sunday: 'Sunday · Emergency Dispatch Only',
    },
    priceRange: '$$',
  },

  navLinks: [
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#proof' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#quote' },
  ],

  harareSuburbs: [
    'Harare CBD',
    'Borrowdale',
    'Avondale',
    'Mount Pleasant',
    'Greendale',
    'Waterfalls',
    'Marlborough',
    'Hatfield',
  ] as const,

  services: [
    {
      id: 'emergency-burst-pipes',
      title: 'Emergency Burst Pipes & Leak Detection',
      summary:
        'Rapid stopcock shutoff, burst copper or PPR line repairs, and non-invasive underground leak tracing across Harare.',
      details:
        'Dispatched 24/7 from Bank St to stop active leaks, replace failed isolation valves, and find hidden under-slab or yard leaks before your City of Harare water bill climbs.',
      inOfferCatalog: true,
    },
    {
      id: 'solar-geyser-systems',
      title: 'Solar Geyser Installations & Repairs',
      summary:
        'High-pressure and low-pressure evacuated-tube solar geysers installed, piped in copper, and repaired same day.',
      details:
        'We replace shattered glass tubes, faulty thermostats, backup heating elements, pressure-control valves, and leaking copper manifolds so hot water stays reliable through load shedding.',
      inOfferCatalog: true,
    },
    {
      id: 'borehole-pumps-jojo-tanks',
      title: 'Borehole Pumps & JoJo Tank Systems',
      summary:
        'Complete backup water systems connecting borehole feeds, JoJo storage tanks, float switches, and automatic booster pumps.',
      details:
        'We install non-return valves and clean council-to-tank changeovers so your showers and taps keep steady pressure whenever municipal water is cut.',
      inOfferCatalog: true,
    },
    {
      id: 'blocked-drains-sewer-lines',
      title: 'Blocked Drains & Sewer Lines',
      summary:
        'Mechanical rodding and high-pressure water jetting for kitchen gullies, toilets, and root-blocked main sewer lines.',
      details:
        'Clears grease, silt, and tree-root intrusions on the first visit without pouring caustic drain chemicals that damage PVC joints.',
      inOfferCatalog: true,
    },
    {
      id: 'bathroom-kitchen-plumbing',
      title: 'Bathroom, Kitchen & Commercial Pipework',
      summary:
        'Concealed cisterns, shower mixers, tap replacements, grease traps, and full rough-in pipework for Harare properties.',
      details:
        'Pressure-tested residential renovations and commercial maintenance for offices, restaurants, and apartment blocks around Harare CBD and northern suburbs.',
      inOfferCatalog: false,
    },
  ] satisfies ServiceItem[],

  proofPoints: [
    {
      label: 'Bank St Central Base',
      detail:
        'Technicians dispatch directly from Harare CBD with stocked copper, PPR, valves, and drain equipment—cutting wait times across Avondale, Borrowdale, Greendale, Hatfield, and Waterfalls.',
    },
    {
      label: 'Written Quote Before Work Starts',
      detail:
        'Send a WhatsApp photo of the leak, geyser, or tank setup—or book an on-site check. You approve an itemized labor and SABS-parts cost before any repair begins.',
    },
    {
      label: 'Built for Harare Water Conditions',
      detail:
        'From municipal pressure surges and galvanized-to-PPR repiping to solar thermal valves during ZESA outages, every repair is engineered for local pipes and rooftops.',
    },
  ],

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
    'Hello Mugo Plumbing Solutions, I need plumbing assistance in Harare.';
  return `https://wa.me/${siteConfig.business.whatsappDigits}?text=${encodeURIComponent(text)}`;
}
