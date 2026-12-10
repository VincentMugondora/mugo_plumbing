import type { FaqItem } from './siteConfig';
import type { LandingPhotoKey } from './seoLandingPages';

export interface SuburbLandingPageData {
  slug:
    | 'plumber-borrowdale'
    | 'plumber-avondale'
    | 'plumber-greendale-highlands'
    | 'plumber-mount-pleasant';
  shortLabel: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  areaName: string;
  nearbyAreas: readonly string[];
  etaLabel: string;
  h1: string;
  lead: string;
  whatsappMessage: string;
  heroPhotoKey: LandingPhotoKey;
  heroPhotoAlt: string;
  heroCaption: string;
  sidePhotoKey: LandingPhotoKey;
  sidePhotoAlt: string;
  sideTitle: string;
  sideBody: string;
  scopeTitle: string;
  scopeIntro: string;
  rows: readonly [string, string][];
  localCardTitle: string;
  localCardBody: string;
  faqs: readonly FaqItem[];
}

export const suburbLandingPages: Record<SuburbLandingPageData['slug'], SuburbLandingPageData> = {
  'plumber-borrowdale': {
    slug: 'plumber-borrowdale',
    shortLabel: 'Borrowdale',
    crumb: 'Plumber Borrowdale',
    metaTitle: '24/7 Plumber in Borrowdale & Borrowdale Brooke | Mugo Plumbing',
    metaDescription:
      '24/7 plumbers serving Borrowdale, Borrowdale Brooke, Helensvale, and Vainona in 30 to 45 minutes. Dual JoJo tanks, DAB Esybox booster pumps, 300L solar geysers, and leak detection.',
    areaName: 'Borrowdale, Harare',
    nearbyAreas: [
      'Borrowdale',
      'Borrowdale Brooke',
      'Helensvale',
      'Vainona',
      'Pomona',
      'Quinnington',
      'Hogerty Hill',
      'Ballantyne Park',
    ],
    etaLabel: '30-45 min',
    h1: '24/7 plumbers in Borrowdale and Borrowdale Brooke',
    lead: 'Running a large family home or gated estate in Borrowdale means your booster pump, solar geyser, and backup tanks work hard every single day. Our Bank St vans reach Borrowdale in 30 to 45 minutes stocked with DAB spares, copper pipe, and vacuum tubes.',
    whatsappMessage:
      'Hello Mugo Plumbing, I need a plumber in Borrowdale / Borrowdale Brooke. Please assist with ETA and a quote.',
    heroPhotoKey: 'borehole',
    heroPhotoAlt:
      'Dual green JoJo water storage tanks connected to a DAB automatic booster pump and blue PVC manifold in Borrowdale Harare',
    heroCaption: 'Dual JoJo water tanks with DAB booster pump manifold built for Borrowdale homes',
    sidePhotoKey: 'solar',
    sidePhotoAlt:
      'Dual roof-mounted Union Power solar geysers with copper manifold piping in Harare',
    sideTitle: 'Stocked for multi-bathroom properties',
    sideBody:
      'We bring high-pressure solar valves, brass non-return valves, and PPR fusion fittings so Borrowdale jobs wrap up cleanly on the first visit.',
    scopeTitle: 'Common plumbing jobs we fix in Borrowdale',
    scopeIntro:
      'Most Borrowdale properties rely on boreholes and high-pressure roof solar units rather than municipal mains. That creates specific pressure and valve issues our crew solves daily.',
    rows: [
      [
        'Dual JoJo / Lamasat tanks and DAB Esybox pumps',
        'We link 5,000L and 10,000L backup tanks on balanced blue PVC manifolds with individual shutoff valves, brass float switches, and quiet variable-speed DAB booster pumps.',
      ],
      [
        '300L high-pressure solar geyser installs and repairs',
        'Burst roof tube, tripping backup element, or cold upstairs shower? We service Union Power and Solahart solar units, replace faulty PRVs, and balance hot and cold pressure.',
      ],
      [
        'Concealed driveway, garden, and wall leaks',
        'If your borehole booster pump clicks on every minute when no tap is open, we isolate house, cottage, and irrigation zones to trace the leak without lifting good paving.',
      ],
      [
        'Townhouse cluster and estate maintenance SLAs',
        'We handle routine pump checks, drain unblocking, and 24/7 priority emergency repairs for Borrowdale complexes, lodges, and schools under clear itemized billing.',
      ],
    ],
    localCardTitle: 'Covering every road around Borrowdale daily',
    localCardBody:
      'Our vans run up Borrowdale Road daily with full copper, PPR, and solar geyser spares. Send your gate pin or a quick leak photo on WhatsApp for a free estimate before we dispatch.',
    faqs: [
      {
        id: 'borr-eta',
        question: 'How fast can Mugo Plumbing reach Borrowdale or Borrowdale Brooke?',
        answer:
          'We dispatch directly from Bank St CBD up Borrowdale Road, typically reaching Borrowdale, Vainona, Pomona, Helensvale, and Borrowdale Brooke in 30 to 45 minutes day or night.',
      },
      {
        id: 'borr-jojo-dab',
        question: 'Do you repair and install DAB Esybox booster pumps in Borrowdale?',
        answer:
          'Yes. We install new DAB Esybox and stainless booster pumps, fix rapid pump cycling, clear stuck non-return valves, and plumb single or dual JoJo, Lamasat, and Rototank manifolds.',
      },
      {
        id: 'borr-callout',
        question: 'What is the call-out fee to Borrowdale?',
        answer:
          'Our Harare call-out and on-site fault diagnosis is $20 to $30, waived when you approve the written repair quote on site. WhatsApp photo estimates are always free.',
      },
      {
        id: 'borr-sunday',
        question: 'Do you take Sunday or late-night emergency calls in Borrowdale?',
        answer:
          'Yes. Call or WhatsApp +263 776 477 958 24/7, including nights, weekends, and public holidays.',
      },
    ],
  },

  'plumber-avondale': {
    slug: 'plumber-avondale',
    shortLabel: 'Avondale',
    crumb: 'Plumber Avondale',
    metaTitle: '24/7 Plumber in Avondale, Belgravia & Milton Park | Mugo Plumbing',
    metaDescription:
      'Fast 20 to 30 minute plumber dispatch to Avondale, Avondale West, Belgravia, Milton Park, and Belvedere. Burst pipes, drain unblocking, electric and solar geysers.',
    areaName: 'Avondale, Harare',
    nearbyAreas: [
      'Avondale',
      'Avondale West',
      'Belgravia',
      'Milton Park',
      'Belvedere',
      'Alexandra Park',
      'The Avenues',
      'Strathaven',
    ],
    etaLabel: '20-30 min',
    h1: '24/7 plumbers in Avondale, Belgravia, and Milton Park',
    lead: 'Because our dispatch workshop sits right on Bank St CBD, Avondale and Belgravia are our fastest response zone. We reach apartments, offices, restaurants, and family homes in 20 to 30 minutes with stocked vans.',
    whatsappMessage:
      'Hello Mugo Plumbing, I need a plumber in Avondale / Belgravia. Please assist with ETA and a quote.',
    heroPhotoKey: 'burst',
    heroPhotoAlt:
      'Chased copper hot and cold pipework with brass isolation ball valve installed in Avondale Harare by Mugo Plumbing',
    heroCaption: 'Neat copper repiping and brass shutoff valve replacement in central Harare',
    sidePhotoKey: 'drains',
    sidePhotoAlt:
      'Newly laid underground 110mm PVC sewer line with swept Y-junctions in Harare',
    sideTitle: '20 to 30 min straight from Bank St',
    sideBody:
      'Short drive up Samora Machel and King George Road means burst mains and overflowing gullies get shut down before water damages floors.',
    scopeTitle: 'What our Avondale crew fixes every week',
    scopeIntro:
      'Avondale, Milton Park, and Belgravia mix older solid-brick homes with busy garden flats and commercial offices. We keep spares on board for both.',
    rows: [
      [
        'Aging galvanized pipe bursts and low pressure',
        'Rusted galvanized pipes choke tap flow and split behind plaster. We isolate the affected zone and upgrade split sections cleanly to heavy-duty PPR or copper with brass stopcocks.',
      ],
      [
        'Blocked flat drains, toilets, and restaurant grease lines',
        'Slow kitchen sinks, backing-up shower traps, and overflowing courtyard gullies get rodded through inspection eyes cleanly without lifting paving or disrupting neighbours.',
      ],
      [
        'Electric and solar geyser element repairs',
        'Geyser tripping the breaker in an Avondale flat or leaking into the ceiling? We drain safely, replace burnt immersion elements, thermostats, and PRVs, and check drip trays.',
      ],
      [
        'Compact JoJo tank and quiet booster setups',
        'Tight yard space in garden flats and offices still needs steady backup water. We mount slimline storage tanks and quiet booster pumps with clean non-return protection.',
      ],
    ],
    localCardTitle: 'Our fastest Harare dispatch corridor',
    localCardBody:
      'Whether it is a Sunday night burst pipe in Avondale West or a blocked restaurant sink near Avondale Shopping Centre, we quote upfront and pressure-test every repair.',
    faqs: [
      {
        id: 'avon-eta',
        question: 'How quickly can a plumber get to Avondale or Milton Park?',
        answer:
          'Because we dispatch straight from Bank St in Harare CBD, our crew typically arrives in Avondale, Belgravia, Milton Park, Belvedere, and Strathaven within 20 to 30 minutes.',
      },
      {
        id: 'avon-flats',
        question: 'Do you work on garden flats, apartments, and commercial offices in Avondale?',
        answer:
          'Yes. We handle individual apartment leaks, shared main-stack drain unblocking, commercial restaurant grease traps, and monthly building maintenance contracts.',
      },
      {
        id: 'avon-geyser',
        question: 'Can you fix an electric geyser tripping the breaker today?',
        answer:
          'Yes. Our vans stock standard electric geyser elements, thermostats, flange gaskets, and pressure relief valves for same-day replacement.',
      },
      {
        id: 'avon-prices',
        question: 'How much do Avondale plumbing repairs cost?',
        answer:
          'Harare labor typically starts at $35 to $80 for drain unblocking and $40 to $95 for burst pipe or geyser element labor, with parts quoted separately. Send a WhatsApp photo for a free estimate first.',
      },
    ],
  },

  'plumber-greendale-highlands': {
    slug: 'plumber-greendale-highlands',
    shortLabel: 'Greendale & Highlands',
    crumb: 'Plumber Greendale & Highlands',
    metaTitle: '24/7 Plumber in Greendale, Highlands & Newlands | Mugo Plumbing',
    metaDescription:
      '24/7 plumbers in Greendale, Highlands, Newlands, Chisipite, and Eastlea. 110mm PVC sewer replacements, root-damaged drains, solar geysers, and borehole JoJo setups.',
    areaName: 'Greendale & Highlands, Harare',
    nearbyAreas: [
      'Greendale',
      'Highlands',
      'Newlands',
      'Chisipite',
      'Eastlea',
      'Mandara',
      'Athlone',
      'Lewisam',
    ],
    etaLabel: '25-40 min',
    h1: '24/7 plumbers in Greendale, Highlands, and Newlands',
    lead: 'Mature trees in Greendale and Highlands look great until roots crack an old clay sewer line or shift a driveway water main. Our Bank St crew reaches eastern Harare in 25 to 40 minutes with mechanical rods, 110mm PVC, copper pipe, and solar spares.',
    whatsappMessage:
      'Hello Mugo Plumbing, I need a plumber in Greendale / Highlands / Newlands. Please assist with ETA and a quote.',
    heroPhotoKey: 'drains',
    heroPhotoAlt:
      'New 110mm underground PVC sewer pipework with Y-junctions installed in a Harare trench by Mugo Plumbing',
    heroCaption: '110mm underground PVC sewer trench replacing root-cracked clay pipe in Harare',
    sidePhotoKey: 'dispatch',
    sidePhotoAlt:
      'Mugo Plumbing technician repairing copper rooftop solar geyser pipework in Harare',
    sideTitle: 'Ready for mature yards and roof geysers',
    sideBody:
      'From Newlands commercial offices to Greendale family plots, we solve recurring sewer blocks and roof solar leaks properly the first time.',
    scopeTitle: 'Plumbing problems we solve across Greendale and Highlands',
    scopeIntro:
      'Large eastern-suburb stands have long underground supply runs and older earthenware drains. Patching the symptom never lasts, so we trace and fix the root cause.',
    rows: [
      [
        'Tree-root sewer blockages and 110mm PVC replacements',
        'If your outside gully floods every few months, roots have likely cracked the old clay joints. We rod and clear the blockage fast, and excavate cleanly to lay SABS 110mm PVC when lines collapse.',
      ],
      [
        'Long-run driveway bursts and underground leak detection',
        'Wet grass in dry winter or a spinning council meter wastes thousands of litres. We isolate the yard main from the house manifold, locate the split, and replace with heavy-duty PPR.',
      ],
      [
        'Solar geyser repairs, tubes, and backup elements',
        'We climb tiled and IBR roofs across Chisipite, Highlands, and Mandara to swap cracked vacuum tubes, replace dripping pressure valves, and wire faulty backup elements.',
      ],
      [
        'Borehole tank manifolds and office plumbing',
        'We plumb JoJo and Lamasat tanks with automatic booster pumps for residential plots and handle commercial washroom maintenance around Newlands Shopping Centre and Enterprise Road.',
      ],
    ],
    localCardTitle: 'Serving Greendale, Highlands, Newlands, and Chisipite 24/7',
    localCardBody:
      'Direct Bank St dispatch along Enterprise Road and Samora Machel East. Message us a photo on WhatsApp for a free upfront quote before we roll.',
    faqs: [
      {
        id: 'green-eta',
        question: 'How long does it take a plumber to reach Greendale, Highlands, or Chisipite?',
        answer:
          'Our vans leave Bank St CBD along Enterprise Road and Samora Machel East, typically reaching Eastlea and Newlands in 20 to 30 minutes and Highlands, Greendale, and Chisipite in 30 to 40 minutes.',
      },
      {
        id: 'green-roots',
        question: 'My Greendale gully blocks every few months. Can you fix it permanently?',
        answer:
          'Yes. We rod the line to restore flow right away and inspect whether roots or a collapsed clay section are causing repeat backups, then quote a neat 110mm PVC section replacement if needed.',
      },
      {
        id: 'green-borehole',
        question: 'Do you connect borehole tanks and solar geysers together?',
        answer:
          'Yes. We check whether your solar geyser is high-pressure or low-pressure, fit the correct PRV and non-return valves, and balance booster pump pressure safely across every tap.',
      },
      {
        id: 'green-quote',
        question: 'Can you give me a written quote before digging or replacing pipes?',
        answer:
          'Always. We inspect on site or review your WhatsApp photo first and confirm labor and parts in writing before work begins.',
      },
    ],
  },

  'plumber-mount-pleasant': {
    slug: 'plumber-mount-pleasant',
    shortLabel: 'Mount Pleasant',
    crumb: 'Plumber Mount Pleasant',
    metaTitle: '24/7 Plumber in Mount Pleasant & Marlborough | Mugo Plumbing',
    metaDescription:
      '24/7 plumbers serving Mount Pleasant, Marlborough, Bluff Hill, Westgate, and Emerald Hill in 25 to 40 minutes. Leak detection, solar geysers, drain unblocking, and bathroom installs.',
    areaName: 'Mount Pleasant & Marlborough, Harare',
    nearbyAreas: [
      'Mount Pleasant',
      'Marlborough',
      'Bluff Hill',
      'Westgate',
      'Emerald Hill',
      'Arundel',
      'Vainona',
      'Northwood',
    ],
    etaLabel: '25-40 min',
    h1: '24/7 plumbers in Mount Pleasant and Marlborough',
    lead: 'Cold solar shower before work, damp plaster creeping up a bathroom wall, or a blocked kitchen drain in Mount Pleasant? Our Bank St crew arrives in 25 to 40 minutes with written quotes upfront and stocked vans.',
    whatsappMessage:
      'Hello Mugo Plumbing, I need a plumber in Mount Pleasant / Marlborough. Please assist with ETA and a quote.',
    heroPhotoKey: 'solar',
    heroPhotoAlt:
      'Dual roof-mounted Union Power evacuated-tube solar geysers installed in Mount Pleasant Harare by Mugo Plumbing',
    heroCaption: 'Solar geyser manifold and copper piping fitted in northern Harare',
    sidePhotoKey: 'emergency',
    sidePhotoAlt:
      'Mugo Plumbing technician in blue hi-vis fitting a chrome bath mixer in Harare',
    sideTitle: 'Clean residential and renovation plumbing',
    sideBody:
      'Whether it is a midnight burst pipe in Marlborough or a new bathroom vanity in Mount Pleasant, we pressure-test every joint and leave rooms spotless.',
    scopeTitle: 'Everyday plumbing work in Mount Pleasant and Marlborough',
    scopeIntro:
      'Homeowners across northern and northwestern Harare call us for fast emergency isolation as well as neat geyser, tank, and bathroom upgrades.',
    rows: [
      [
        'Solar and electric geyser repairs',
        'We troubleshoot cold water, leaking roof vents, and tripping geyser breakers, carrying replacement vacuum tubes, elements, thermostats, and PRVs on the van.',
      ],
      [
        'Hidden wall and underground leak detection',
        'Rising municipal bills or wet hallway skirting boards? We test hot, cold, and garden lines independently to pinpoint the failing elbow without tearing out undamaged tiles.',
      ],
      [
        'Kitchen drain unblocking and sewer rodding',
        'We clear stubborn kitchen grease traps, bathroom waste pipes, and 110mm backyard gullies quickly and wash down paving before packing up.',
      ],
      [
        'Bathroom renovations and JoJo backup water',
        'Upgrading a Mount Pleasant bathroom or adding a 5,000L backup tank in Westgate or Bluff Hill? We fit matte-black and chrome mixers, toilets, showers, and DAB booster manifolds.',
      ],
    ],
    localCardTitle: 'Fast 24/7 coverage across Mount Pleasant, Marlborough, and Westgate',
    localCardBody:
      'Direct dispatch from Bank St up Second Street Extension and Lomagundi Road. Send a quick photo on WhatsApp for a free estimate before we head out.',
    faqs: [
      {
        id: 'mtp-eta',
        question: 'How fast can a plumber reach Mount Pleasant or Marlborough?',
        answer:
          'We dispatch from Bank St CBD up Second Street Extension and Lomagundi Road, typically reaching Mount Pleasant, Arundel, Emerald Hill, Marlborough, Bluff Hill, and Westgate in 25 to 40 minutes.',
      },
      {
        id: 'mtp-bathroom',
        question: 'Do you handle bathroom fixture upgrades and new builds in Marlborough and Westgate?',
        answer:
          'Yes. We handle full rough-in chases and final fitting for vanity basins, concealed showers, matte-black or chrome mixers, toilets, and freestanding baths.',
      },
      {
        id: 'mtp-leak',
        question: 'Can you trace a water leak if my council bill jumped suddenly?',
        answer:
          'Yes. We isolate your municipal meter, borehole line, hot geyser feed, and toilets step by step to find the leak cleanly and repair it on the spot.',
      },
      {
        id: 'mtp-pricing',
        question: 'Are your Mount Pleasant quotes confirmed before work starts?',
        answer:
          'Yes. WhatsApp photo estimates are free, and on-site quotes break out labor and hardware parts clearly before we start any repair.',
      },
    ],
  },
};

export const suburbLandingPageList = Object.values(suburbLandingPages);
