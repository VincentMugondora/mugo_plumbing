import type { FaqItem } from './siteConfig';

export type LandingPhotoKey =
  | 'solar'
  | 'borehole'
  | 'burst'
  | 'drains'
  | 'emergency'
  | 'dispatch'
  | 'solarRoof';

export interface SeoLandingPageData {
  slug:
    | 'solar-geysers-harare'
    | 'borehole-jojo-tanks-harare'
    | 'emergency-plumber-harare'
    | 'blocked-drains-harare'
    | 'leak-detection-harare';
  shortLabel: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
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
  proof: readonly [string, string][];
  scopeTitle: string;
  scopeIntro: string;
  rows: readonly [string, string][];
  partsTitle: string;
  partsBody: string;
  parts: readonly string[];
  faqs: readonly FaqItem[];
}

export const seoLandingPages: Record<SeoLandingPageData['slug'], SeoLandingPageData> = {
  'solar-geysers-harare': {
    slug: 'solar-geysers-harare',
    shortLabel: 'Solar geysers',
    crumb: 'Solar geysers Harare',
    metaTitle: 'Solar & Electric Geyser Repairs & Installs in Harare | Mugo Plumbing',
    metaDescription:
      '24/7 solar and electric geyser repairs, element and thermostat replacements, and installations in Harare and Zimbabwe. Union Power, Solahart, high-pressure and low-pressure units.',
    serviceType: 'Solar & Electric Geyser Installation & Repair',
    h1: 'Solar and electric geyser repairs in Harare',
    lead: 'Cold shower, leaking roof tank, or a geyser tripping your power breaker? Our Bank St crew fixes solar and electric geysers across Harare and travels nationwide across Zimbabwe with glass tubes, elements, thermostats, and copper spares on board.',
    whatsappMessage:
      'Hello Mugo Plumbing, I need help with a solar geyser repair or installation in Harare.',
    heroPhotoKey: 'solar',
    heroPhotoAlt:
      'Dual roof-mounted Union Power evacuated-tube solar geysers with copper manifold piping and brass valve in Harare',
    heroCaption: 'Dual Union Power solar geysers fitted with copper manifold in Harare',
    sidePhotoKey: 'dispatch',
    sidePhotoAlt:
      'Mugo Plumbing technician in blue hi-vis working on copper solar geyser pipework on a Harare roof',
    sideTitle: 'Harare same-day roof dispatch',
    sideBody:
      'Our vans carry 58mm vacuum tubes, 1.5kW and 2kW elements, PRVs, and copper fittings so most leaks are sorted on the first climb.',
    proof: [
      ['30-45 min', 'Harare dispatch from Bank St'],
      ['HP & LP units', 'Union Power, Solahart & standard tubes'],
      ['Pressure-tested', 'Checked live before we pack up'],
    ],
    scopeTitle: 'What our solar geyser crew fixes on site',
    scopeIntro:
      'We climb up, check the tank, tubes, valves, and controller, then hand you a written quote before replacing a single part.',
    rows: [
      [
        'Cracked tubes and leaking tank seals',
        'Hail, heat stress, or brittle silicone rings drop tank pressure fast. We swap broken evacuated tubes and replace perished seals without disturbing the rest of the manifold.',
      ],
      [
        'Cold water and geysers tripping the breaker',
        'If your electric geyser or solar backup element trips the DB board or stops heating during cloudy weeks, we test continuity, swap the burnt element or faulty thermostat, and check the sacrificial anode.',
      ],
      [
        'New high-pressure and low-pressure installs',
        'We mount roof frames squarely into rafters, run neat lagged copper piping, fit brass isolation valves and PRVs, and balance hot and cold pressure through the house.',
      ],
      [
        'Overflowing vents and noisy pipes',
        'Constant dripping from the roof overflow usually points to a stuck float valve, failed pressure-reducing valve, or missing air release. We trace the cause and swap the faulty valve.',
      ],
    ],
    partsTitle: 'Stocked on the Bank St van before we leave',
    partsBody:
      'Waiting two days for a single brass valve leaves your household without hot water. We load common Zimbabwe solar spares every morning and send crews across Harare, Ruwa, Norton, Marondera, Bulawayo, and Mutare.',
    parts: [
      'Evacuated glass vacuum tubes',
      'High-pressure PRVs & TP valves',
      'Backup elements & thermostats',
      'Copper pipe, elbows & brass valves',
      'Silicone tank grommets & seals',
      'Smart solar geyser controllers',
    ],
    faqs: [
      {
        id: 'solar-response-time',
        question: 'How quickly can you repair a leaking solar geyser in Harare?',
        answer:
          'Our crew leaves Bank St CBD and typically reaches Borrowdale, Avondale, Mount Pleasant, Greendale, Hatfield, and surrounding suburbs in 30 to 45 minutes.',
      },
      {
        id: 'solar-hp-lp',
        question: 'Do you repair both high-pressure and low-pressure solar geysers?',
        answer:
          'Yes. We service both pressurized systems connected to booster pumps and gravity-fed low-pressure roof tanks across Harare and Zimbabwe.',
      },
      {
        id: 'solar-200-300',
        question: 'Should I install a 200L or 300L solar geyser?',
        answer:
          'A 200L unit suits most 3 to 4 person Harare homes, while 300L works better for larger families, cottages sharing one line, or guest lodges.',
      },
      {
        id: 'solar-whatsapp-quote',
        question: 'Can I send a photo on WhatsApp for a rough price first?',
        answer:
          'Yes. Send a photo of the roof unit or the leaking valve to +263 776 477 958 and we will give you a clear estimate before dispatching.',
      },
    ],
  },

  'borehole-jojo-tanks-harare': {
    slug: 'borehole-jojo-tanks-harare',
    shortLabel: 'Borehole & JoJo tanks',
    crumb: 'Borehole & JoJo tanks',
    metaTitle: 'JoJo Tank & Borehole Booster Pump Installs in Harare | Mugo Plumbing',
    metaDescription:
      'JoJo, Lamasat, and Rototank water tank installations, steel stands, DAB Esybox booster pumps, float switches, and automatic borehole switchovers across Harare and Zimbabwe.',
    serviceType: 'Borehole Booster Pump & JoJo Tank Installation',
    h1: 'JoJo tank and borehole pump installs in Harare',
    lead: "Municipal cuts shouldn't leave your taps dry or rattling. We plumb single and dual JoJo, Lamasat, and Rototank storage setups, DAB Esybox booster pumps, float switches, and clean automatic switchovers across Harare and Zimbabwe.",
    whatsappMessage:
      'Hello Mugo Plumbing, I need a quote for a JoJo tank or borehole booster pump installation in Harare.',
    heroPhotoKey: 'borehole',
    heroPhotoAlt:
      'Dual green JoJo water storage tanks connected to a DAB automatic booster pump and blue PVC manifold with shutoff valves',
    heroCaption: 'Dual green JoJo tanks with DAB automatic booster pump and blue PVC manifold',
    sidePhotoKey: 'burst',
    sidePhotoAlt:
      'Neat copper pipework with brass isolation ball valves and manifold fittings installed in Harare',
    sideTitle: 'Neat manifolds built for daily switching',
    sideBody:
      'Every tank installation gets proper isolation ball valves, non-return protection, and clean pipe support so servicing stays simple.',
    proof: [
      ['Single or dual', '2,500L, 5,000L & 10,000L setups'],
      ['DAB & Pedrollo', 'Quiet automatic booster pumps'],
      ['Zero backflow', 'Heavy-duty brass non-return valves'],
    ],
    scopeTitle: 'How we plumb backup water systems properly',
    scopeIntro:
      'Poorly sized pipes and cheap plastic valves burn out booster pumps early. We size the manifold to your house pressure and test every tap before leaving.',
    rows: [
      [
        'JoJo, Lamasat, and Rototank stands and manifolds',
        'We connect 2,500L to 10,000L storage tanks on ground pads or elevated steel stands with dedicated fill lines, overflow drains, washout valves, and automatic float switches that shut off your borehole cleanly.',
      ],
      [
        'DAB Esybox and stainless booster pumps',
        'We wire and plumb variable-speed DAB Esybox units and standard booster pumps with dry-run protection so your pump never burns out if the tank runs empty.',
      ],
      [
        'Automatic council and borehole switchover',
        'Non-return valves stop your borehole water from pushing back into council mains while keeping constant pressure across showers and solar geysers.',
      ],
      [
        'Booster pump repairs and pressure drops',
        'Pump cycling every ten seconds or losing prime? We diagnose pressure switches, check air bladders, clear foot valves, and replace worn impellers.',
      ],
    ],
    partsTitle: 'Built for Zimbabwe water pressure',
    partsBody:
      "Harare homes run solar geysers, washing machines, and garden irrigation off the same backup tank. We balance pipe diameters so opening a garden tap doesn't kill shower pressure.",
    parts: [
      'Blue PVC & HDPE tank manifolds',
      'Brass ball & non-return valves',
      'Heavy-duty brass float valves',
      'Pump pressure switches & gauges',
      'Dry-run flow controllers',
      'Inline sediment filters',
    ],
    faqs: [
      {
        id: 'jojo-dual-tanks',
        question: 'Can you connect two 5,000L JoJo tanks to one booster pump?',
        answer:
          'Yes. We link dual tanks on a balanced manifold with individual shutoff valves so you can isolate and clean either tank without cutting house water.',
      },
      {
        id: 'jojo-pump-cycling',
        question: 'Why does my booster pump keep clicking on and off?',
        answer:
          'Rapid cycling usually means a small toilet or underground leak, a failed non-return valve, or a waterlogged pressure vessel. We test the line and fix the root cause.',
      },
      {
        id: 'jojo-nationwide',
        question: 'Do you install JoJo tanks and booster pumps outside Harare?',
        answer:
          'Yes. Our stocked crews travel across Zimbabwe for homes, lodges, farms, schools, and commercial estates in Bulawayo, Mutare, Gweru, Masvingo, Ruwa, and Norton.',
      },
      {
        id: 'jojo-solar-pressure',
        question: 'Will a booster pump work safely with my solar geyser?',
        answer:
          'Yes, provided your solar geyser is high-pressure rated or protected by the right pressure-reducing valve. We check your roof unit before setting pump pressure.',
      },
    ],
  },

  'emergency-plumber-harare': {
    slug: 'emergency-plumber-harare',
    shortLabel: '24/7 emergency plumber',
    crumb: '24/7 emergency plumber',
    metaTitle: '24/7 Emergency Plumber in Harare | Fast Dispatch from Bank St',
    metaDescription:
      '24/7 emergency plumbers in Harare dispatching from Bank St CBD in 20 to 45 minutes. Burst pipes, ceiling leaks, overflowing toilets, and geyser emergencies day and night.',
    serviceType: '24/7 Emergency Plumbing',
    h1: '24/7 emergency plumbers in Harare',
    lead: 'Burst main under the driveway or a geyser flooding the ceiling at midnight? Call or WhatsApp our Bank St dispatch crew right now. We leave immediately with copper, PPR, and shutoff valves on board.',
    whatsappMessage:
      'URGENT: Hello Mugo Plumbing, I need a 24/7 emergency plumber in Harare right now.',
    heroPhotoKey: 'burst',
    heroPhotoAlt:
      'Exposed copper hot and cold pipework with brass taps, isolation ball valve, and PVC waste line installed in Harare',
    heroCaption: 'Copper hot and cold line replacement with brass isolation valve in Harare',
    sidePhotoKey: 'solarRoof',
    sidePhotoAlt:
      'Mugo Plumbing technician repairing copper rooftop geyser pipework in Harare',
    sideTitle: 'Bank St CBD rapid launch',
    sideBody:
      '20 to 30 minutes to inner Harare suburbs and 30 to 45 minutes to Borrowdale, Avondale, Greendale, Hatfield, and Waterfalls.',
    proof: [
      ['24/7 live line', 'Nights, weekends & public holidays'],
      ['20-45 min ETA', 'Direct from Bank St CBD'],
      ['Written upfront', 'No surprise night fees'],
    ],
    scopeTitle: 'Emergencies we shut down fast',
    scopeIntro:
      'We walk you through turning off your main stopcock on the phone while our van is already on the road.',
    rows: [
      [
        'Burst supply pipes and driveway mains',
        'Split copper, galvanized, or PPR pipes waste thousands of litres fast. We isolate the line, cut out the damaged section, and pressure-test the repair.',
      ],
      [
        'Ceiling leaks and burst geysers',
        'Water dripping near light fittings needs fast isolation. We kill power to the element, shut the geyser feed, drain safely, and repair or replace the burst cylinder.',
      ],
      [
        'Overflowing toilets and main gullies',
        'Backed-up sewage inside the house cannot wait until Monday. We bring mechanical rodding gear to clear the main stack and sanitize the work area.',
      ],
      [
        'Hidden wall and meter leaks',
        'Spinning municipal meter with every tap closed? We isolate hot, cold, and garden zones step by step to pinpoint the leak without smashing good tiles.',
      ],
    ],
    partsTitle: 'Fixed on the first visit, even at 2 AM',
    partsBody:
      'Hardware stores close at 5 PM, so an unstocked plumber cannot help you at night. Our vans stay loaded with standard Zimbabwe copper, PPR, PVC, and brass fittings around the clock.',
    parts: [
      '15mm & 22mm copper pipe & couplers',
      '20mm & 25mm PPR fusion fittings',
      'Brass stopcocks & lever ball valves',
      'Flexible braided toilet & basin hoses',
      'Compression repair couplings',
      '110mm mechanical drain rods',
    ],
    faqs: [
      {
        id: 'emerg-nights-sundays',
        question: 'Do you really answer emergency calls at night and on Sundays?',
        answer:
          'Yes. Call or WhatsApp +263 776 477 958 any hour of the day or night, including Sundays and Zimbabwe public holidays.',
      },
      {
        id: 'emerg-suburb-eta',
        question: 'How fast can a plumber reach Borrowdale, Avondale, or Greendale?',
        answer:
          'We dispatch straight from Bank St CBD, reaching Harare CBD and inner suburbs in 20 to 30 minutes and outer suburbs in 30 to 45 minutes.',
      },
      {
        id: 'emerg-while-waiting',
        question: 'What should I do while waiting for the plumber to arrive?',
        answer:
          'Turn off your main municipal gate valve or switch off your borehole booster pump at the breaker, then open an outside tap to drop pipe pressure.',
      },
      {
        id: 'emerg-upfront-quote',
        question: 'Do you charge a call-out fee and quote before starting emergency work?',
        answer:
          'Harare call-out and diagnosis is $20 to $30, waived when you approve the repair quote on site. Once we isolate the leak and see what failed, we give you a clear written quote for labour and parts before completing the repair.',
      },
    ],
  },

  'blocked-drains-harare': {
    slug: 'blocked-drains-harare',
    shortLabel: 'Blocked drains',
    crumb: 'Blocked drains & sewers',
    metaTitle: 'Blocked Drains & Drain Unblocking in Harare | Mugo Plumbing',
    metaDescription:
      'Fast blocked drain unblocking, blocked toilet clearing, mechanical sewer rodding, root cutting, and 110mm PVC sewer line replacements in Harare and across Zimbabwe.',
    serviceType: 'Blocked Drain Unblocking & Sewer Line Repair',
    h1: 'Blocked drains and drain unblocking in Harare',
    lead: 'Slow kitchen sink, blocked toilet, or an overflowing gully trap in the yard? We handle drain unblocking cleanly without tearing up your paving, cut tree roots from main sewers, and lay new 110mm PVC lines when old clay pipes collapse.',
    whatsappMessage:
      'Hello Mugo Plumbing, I have a blocked drain or sewer line issue in Harare and need assistance.',
    heroPhotoKey: 'drains',
    heroPhotoAlt:
      'Newly laid underground 110mm PVC sewer and drainage pipework with Y-junctions in an excavated Harare trench',
    heroCaption: 'Newly laid 110mm underground PVC sewer line with Y-junctions in Harare',
    sidePhotoKey: 'emergency',
    sidePhotoAlt:
      'Mugo Plumbing technician in blue hi-vis inspecting plumbing fixtures in Harare',
    sideTitle: 'Clean work from kitchen trap to main sewer',
    sideBody:
      'We flush the line thoroughly, test every basin and toilet on the run, and wash down the yard before packing up.',
    proof: [
      ['No digging first', 'Mechanical rodding through inspection eyes'],
      ['110mm & 50mm', 'Kitchen, bath & main sewer lines'],
      ['Full trenching', 'Collapsed clay & root-damaged lines replaced'],
    ],
    scopeTitle: 'Drain and sewer work we handle across Harare',
    scopeIntro:
      'Whether it is kitchen grease in Avondale or tree roots cracking an old clay pipe in Greendale, we clear it properly instead of poking a temporary hole.',
    rows: [
      [
        'Blocked kitchen sinks and grease traps',
        'Built-up cooking fat and soap scum choke 40mm and 50mm waste lines. We strip and clean P-traps, rod the branch line, and flush hot water through to confirm free flow.',
      ],
      [
        'Overflowing gullies and main sewer lines',
        'When outside gullies flood every time someone flushes, the blockage sits in the 110mm main run. We rod from inspection chambers to push through roots, wipes, and scale.',
      ],
      [
        'Collapsed pipe and 110mm PVC trench replacements',
        'Older Harare properties still have brittle earthenware pipes crushed by tree roots. We excavate neatly, lay SABS-grade 110mm PVC at the right fall, and backfill cleanly.',
      ],
      [
        'Stormwater drains and commercial grease lines',
        'Restaurants, offices, and townhouse complexes rely on regular clearing. We schedule preventive drain maintenance so overflows never shut down your premises.',
      ],
    ],
    partsTitle: 'Proper gradients, clean joints, zero return smells',
    partsBody:
      'Most repeat drain blockages happen because a pipe was laid flat or joined with sharp 90-degree bends instead of swept Y-junctions. We fix the layout properly.',
    parts: [
      '110mm heavy-duty underground PVC',
      'Swept Y-junctions & rodding eyes',
      '40mm & 50mm sink & shower traps',
      'Gully heads & cast-iron grates',
      'Solvent cement & rubber-ring seals',
      'Mechanical spring & drain rod sets',
    ],
    faqs: [
      {
        id: 'drains-no-digging',
        question: 'Can you clear a blocked drain without breaking my driveway paving?',
        answer:
          'In most cases yes. We work through existing inspection eyes and manholes using mechanical rods, and only excavate if a pipe has physically collapsed.',
      },
      {
        id: 'drains-recurring-gully',
        question: 'Why does my outside gully keep blocking every few months?',
        answer:
          'Recurring blockages usually come from tree roots entering cracked clay joints, a sagging pipe belly, or grease build-up from the kitchen run.',
      },
      {
        id: 'drains-commercial',
        question: 'Do you handle commercial restaurant and townhouse sewer lines?',
        answer:
          'Yes. We clear and maintain main sewer lines and grease traps for Harare townhouse complexes, restaurants, lodges, and schools.',
      },
      {
        id: 'drains-new-builds',
        question: 'Do you also lay brand-new sewer lines for new builds and extensions?',
        answer:
          'Yes. We excavate, bed, lay 110mm PVC lines with proper inspection eyes, and water-test the run before trenches are closed.',
      },
    ],
  },

  'leak-detection-harare': {
    slug: 'leak-detection-harare',
    shortLabel: 'Leak detection',
    crumb: 'Leak detection Harare',
    metaTitle: 'Water Leak Detection & Pipe Repair in Harare | Mugo Plumbing',
    metaDescription:
      'Concealed water leak detection and burst pipe repairs in Harare and across Zimbabwe. Trace underground mains, damp walls, spinning meters, and slab leaks without unnecessary digging.',
    serviceType: 'Water Leak Detection & Concealed Pipe Repair',
    h1: 'Water leak detection and pipe repairs in Harare',
    lead: 'High municipal water bill, damp paint bubbling on a hallway wall, or your booster pump cycling when every tap is closed? Our Bank St crew traces concealed leaks cleanly across Harare and repairs split copper, PPR, and underground lines on site.',
    whatsappMessage:
      'Hello Mugo Plumbing, I suspect a hidden water leak in Harare and need leak detection and a written quote.',
    heroPhotoKey: 'burst',
    heroPhotoAlt:
      'Exposed copper hot and cold pipework with brass taps, isolation ball valve, and PVC waste line installed in Harare',
    heroCaption: 'Chased copper hot and cold pipe repair with brass isolation valve in Harare',
    sidePhotoKey: 'borehole',
    sidePhotoAlt:
      'Dual JoJo water storage tanks connected to a DAB automatic booster pump and blue PVC manifold in Harare',
    sideTitle: 'Pinpoint first, open only what needs fixing',
    sideBody:
      'We isolate municipal, borehole, hot, and cold zones step by step so we never smash good bathroom tiles or dig blind trenches across your yard.',
    proof: [
      ['Zone isolation', 'Hot, cold, garden & borehole lines tested'],
      ['30-45 min', 'Harare dispatch from Bank St'],
      ['Pressure-tested', 'Verified drop-free before closing up'],
    ],
    scopeTitle: 'Hidden leaks our Harare plumbers track down',
    scopeIntro:
      'Small underground and behind-wall drips waste thousands of litres every month and silently soak foundations. We find the exact pipe joint, show you the leak, and quote the repair upfront.',
    rows: [
      [
        'Spinning water meters and high council bills',
        'If your municipal meter still turns with every tap and toilet shut off, water is escaping underground. We isolate the yard main from the house feed to pinpoint the failing run fast.',
      ],
      [
        'Booster pump cycling with no tap open',
        'A DAB or borehole pump kicking on every few minutes almost always points to a weeping toilet cistern, a stuck float valve, or an underground pinhole leak on the pressure side.',
      ],
      [
        'Damp walls, peeling paint, and warm floor tiles',
        'Hot-water copper pipes chased into brick walls corrode at soldered elbows over time. We isolate the geyser line, confirm pressure loss, expose only the damaged joint, and re-pipe cleanly.',
      ],
      [
        'Underground driveway and garden main bursts',
        'Wet patches on paving or soft lawn strips during dry winter months mean a split supply line. We trace the pipe path, excavate neatly, replace with heavy-duty PPR or copper, and pressure-test before backfilling.',
      ],
    ],
    partsTitle: 'Found and repaired in the same visit',
    partsBody:
      'Tracing a leak only helps if the plumber can fix it on the spot. Our vans carry copper, PPR, HDPE compression couplers, and brass stopcocks across Harare and nationwide across Zimbabwe.',
    parts: [
      '15mm & 22mm copper pipe & brass fittings',
      '20mm & 25mm PPR fusion pipe & elbows',
      'HDPE underground compression couplers',
      'Brass isolation valves & non-return valves',
      'Pressure test gauges & isolation plugs',
      'Toilet cistern valves & braided flex hoses',
    ],
    faqs: [
      {
        id: 'leak-meter-test',
        question: 'How can I tell if I have an underground water leak in Harare?',
        answer:
          'Turn off every tap and appliance, make sure no toilet is filling, and watch the small red dial on your council meter (or listen for your borehole booster pump cycling). If it moves after 5 minutes, you have a leak.',
      },
      {
        id: 'leak-no-tile-smashing',
        question: 'Will you have to break all my bathroom tiles to find a wall leak?',
        answer:
          'No. We isolate the hot, cold, and mixer zones individually first so we narrow the fault down before opening only the smallest section needed to repair the pipe cleanly.',
      },
      {
        id: 'leak-borehole-pump',
        question: 'Can you trace leaks on borehole and JoJo tank lines too?',
        answer:
          'Yes. We test pressurized lines between your JoJo tank, DAB booster pump, house manifold, and garden taps, and swap faulty non-return or float valves causing false pressure drops.',
      },
      {
        id: 'leak-outside-harare',
        question: 'Do you handle leak detection for lodges, schools, and estates outside Harare?',
        answer:
          'Yes. While our rapid dispatch runs 24/7 across Harare, our stocked crews travel nationwide across Zimbabwe including Bulawayo, Mutare, Gweru, Masvingo, Ruwa, and Norton.',
      },
    ],
  },
};

export const seoLandingPageList = Object.values(seoLandingPages);
