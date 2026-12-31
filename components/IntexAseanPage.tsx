import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Globe,
  ArrowUpRight,
  Users,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const VALUE_CHAIN_ITEMS = [
  'Fibres, Yarns & Raw Materials',
  'Knitted, Woven & Performance Fabrics',
  'Denim & Speciality Textiles',
  'Man-Made Fibres & Blends',
  'Trims, Accessories & Embellishments',
  'Textile Chemicals, Dyes & Auxiliaries',
  'Machinery, Technology & Digital Solutions',
  'Sustainable, Recycled & Circular Textiles',
];

const STRATEGIC_DRIVERS = [
  {
    num: '01',
    title: 'A Market Entering Its Next Growth Phase',
    body: 'With textile exports reaching USD 12.08 billion in 2025 and ambitious long-term export targets, Indonesia is working to strengthen its position in the global textile industry. Its evolving manufacturing landscape creates opportunities for businesses looking to participate in the sector’s next phase.',
  },
  {
    num: '02',
    title: 'A Clear Supply-Chain Opportunity',
    body: 'The reported USD 3.76 billion fabric trade deficit and 92% dependence on imported textile machinery highlight areas where international capabilities remain important to Indonesia’s manufacturing ecosystem.',
  },
  {
    num: '03',
    title: 'Modernisation and Industry Transformation',
    body: 'As Indonesian manufacturers pursue greater productivity, competitiveness and production efficiency, the demand for modern manufacturing capabilities and Industry 4.0-compatible solutions is becoming increasingly relevant. The government’s Making Indonesia 4.0 initiative provides a broader framework for industrial modernisation.',
  },
  {
    num: '04',
    title: 'A Gateway to the Wider ASEAN Region',
    body: 'Located in Jakarta, Indonesia’s principal commercial centre, Intex Indonesia offers a strategic starting point for businesses exploring the country and the wider Southeast Asian market. Its significance lies not only in access to one national market, but also in the opportunity to build connections across a broader regional manufacturing network.',
  },
  {
    num: '05',
    title: 'A Platform Built on Regional Experience',
    body: 'Intex Indonesia builds on Intex’s established presence across South Asia, extending a proven regional exhibition platform into a new geography. The expansion reflects a larger ambition: to strengthen the links between textile markets, encourage cross-border industry engagement and create more connected opportunities for global textile trade.',
    wide: true,
  },
];

const MARKET_CHAPTERS = [
  {
    title: '1. Market Scale and Economic Contribution',
    paragraphs: [
      'Indonesia’s textile market is valued at USD 40.65 billion in 2025 and is projected to reach USD 47.36 billion by 2031, registering a CAGR of 2.79%. The textile and textile products (TPT) industry contributes nearly 1% to Indonesia’s GDP, employs approximately 4 million workers and generates around USD 12 billion in annual exports.',
      'Meanwhile, manufacturing as a whole contributes 19.07% to GDP and accounts for 84.89% of Indonesia’s total exports. These figures underline the importance of textiles to Indonesia’s industrial economy—and the scale of opportunity as the sector continues to evolve.',
    ],
  },
  {
    title: '2. Export Performance and Growth Ambitions',
    paragraphs: [
      'Indonesia’s textile and apparel exports reached USD 12.08 billion in 2025, recording year-on-year growth of 3.55% and a trade surplus of USD 3.45 billion. Ready-made garment exports rose 2.65% to USD 7.26 billion, with the United States accounting for 56.4% of apparel export volume. The industry also recorded 6.36% growth in Q2 2026, signalling a strengthening recovery.',
      'Looking ahead, the Indonesian government has set an ambitious target to increase textile exports from USD 4 billion to USD 40 billion over the next decade, supported by a planned USD 6 billion investment in midstream production capacity. Achieving this ambition will depend on strengthening domestic capabilities, modernising production and deepening international industry partnerships.',
    ],
  },
  {
    title: '3. Import Dependence and the Supply-Chain Gap',
    paragraphs: [
      'Despite its manufacturing strength, Indonesia continues to rely on international markets for significant portions of its textile requirements. Textile imports reached USD 8.57 billion in 2025, comprising USD 7.48 billion in textile fabrics and USD 1.09 billion in apparel and textile products. China remains the dominant supplier, followed by South Korea, Vietnam, Chinese Taipei, Hong Kong and India.',
      'The imbalance is particularly evident in fabrics: Indonesia imported USD 4.56 billion in fabric in 2025, while exporting only USD 801 million, leaving a reported USD 3.76 billion fabric trade deficit. This reliance on imported fabrics, combined with gaps in domestic man-made fibre and speciality material capabilities, creates significant opportunities for international textile businesses.',
      'Indonesia’s man-made fibres market was valued at USD 3.2 billion in 2024, with imports accounting for 21.3% of the total market size. Its textile machinery market, valued at USD 1.8 billion in 2024, is 92% dependent on imports, while domestic mills increasingly seek Industry 4.0-compatible equipment. Together, these figures point to a market where international supply and local manufacturing demand remain closely linked.',
    ],
  },
  {
    title: '4. A Growing Domestic Market',
    paragraphs: [
      'Indonesia’s apparel and footwear retail market reached IDR 201.2 trillion in 2025, supported by economic recovery, a growing middle-income segment and rising discretionary spending. The apparel market is projected to grow from USD 23.41 billion in 2025 to USD 31.22 billion by 2032, at a CAGR of 4.20%.',
      'Digital commerce is also reshaping consumer demand. Fashion is Indonesia’s largest e-commerce category, with live-video commerce capturing approximately 25% of gross merchandise value. For the textile industry, this evolving retail landscape creates new possibilities for product innovation, responsiveness and growth across domestic and international markets.',
    ],
  },
];

/* Strict 2-size typography tokens used consistently across the entire page */
const HEADING_SIZE = 'text-2xl sm:text-3xl';
const BODY_SIZE = 'text-base';

const IntexAseanPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-archive-cream text-archive-charcoal min-h-screen selection:bg-archive-clay selection:text-white pt-32 pb-24 overflow-hidden">

      {/* ── 1. EDITORIAL PAGE HEADER & HERO CARD ── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-16 space-y-10">
        {/* Clean Theme-Matched Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="border-b border-archive-charcoal/20 pb-8 space-y-4"
        >
          <div className="w-12 h-[3px] rounded-full bg-archive-clay" />
          <h1 className="font-sora text-4xl sm:text-5xl md:text-[62px] font-extrabold tracking-tight leading-[1.06] text-archive-charcoal">
            Intex Indonesia <span className="text-archive-clay">2027</span>
          </h1>
        </motion.div>

        {/* Master Event Overview Card */}
        <div className="bg-white rounded-3xl border border-archive-charcoal/10 p-7 sm:p-10 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Event Specs & CTA Buttons */}
            <div className="lg:col-span-7 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-archive-cream/70 border border-archive-charcoal/10 p-5 space-y-1.5">
                  <span className={`${BODY_SIZE} font-bold text-archive-clay flex items-center gap-2`}>
                    <Calendar size={16} className="shrink-0" />
                    Event Date
                  </span>
                  <p className={`${BODY_SIZE} font-extrabold text-archive-charcoal`}>
                    11-12-13 November, 2027
                  </p>
                  <p className={`${BODY_SIZE} font-medium text-archive-charcoal/75`}>
                    Jakarta International Convention Center (JICC)
                  </p>
                </div>

                <div className="rounded-2xl bg-archive-cream/70 border border-archive-charcoal/10 p-5 space-y-1.5">
                  <span className={`${BODY_SIZE} font-bold text-archive-clay flex items-center gap-2`}>
                    <Globe size={16} className="shrink-0" />
                    Sourcing Hub
                  </span>
                  <p className={`${BODY_SIZE} font-extrabold text-archive-charcoal`}>
                    Jakarta, Indonesia
                  </p>
                  <p className={`${BODY_SIZE} font-medium text-archive-charcoal/75`}>
                    ASEAN&apos;s Largest Economy
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/#enquiry-form?event=indonesia');
                    window.scrollTo(0, 0);
                  }}
                  className={`flex-1 py-3.5 px-7 bg-archive-clay hover:bg-archive-charcoal text-white transition-all duration-300 font-bold ${BODY_SIZE} rounded-full flex items-center justify-between gap-3 group shadow-sm`}
                >
                  <span>Exhibitor Enquiry</span>
                  <ArrowUpRight
                    size={18}
                    className="text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                  />
                </button>

                <Link
                  to="/buyer-registration?country=id"
                  className={`flex-1 py-3.5 px-7 bg-archive-charcoal hover:bg-archive-clay text-white transition-all duration-300 font-bold ${BODY_SIZE} rounded-full flex items-center justify-between gap-3 group shadow-sm`}
                >
                  <span>Buyer Registration</span>
                  <Users size={18} className="text-white shrink-0" />
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Exhibition Image */}
            <div className="lg:col-span-5">
              <div className="relative w-full h-[220px] sm:h-[250px] rounded-2xl overflow-hidden border border-archive-charcoal/10 shadow-sm group">
                <img
                  loading="lazy"
                  decoding="async"
                  src="https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&q=80&w=1200"
                  alt="Intex Indonesia 2027"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/intex collage.jpg.jpeg';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Motto Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-archive-charcoal text-white border-l-4 border-archive-clay relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[360px] h-[360px] bg-archive-clay/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 space-y-4">
            <h2 className={`font-sora ${HEADING_SIZE} font-bold tracking-tight text-white leading-snug`}>
              One Region. New Connections. A Bigger Future.
            </h2>
            <p className={`${BODY_SIZE} text-white/85 leading-[1.8] font-normal text-justify`}>
              Intex ASEAN is where the connections built across South Asia begin a new chapter in Southeast Asia—bringing global textile supply closer to Indonesia’s manufacturing demand and opening new possibilities across the region.
            </p>
            <p className={`pt-1 ${BODY_SIZE} font-bold text-archive-clay`}>
              Intex ASEAN — Connecting Markets. Strengthening Supply Chains. Expanding Possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. WHY INTEX INDONESIA? & VALUE CHAIN ── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 mb-20">
        <div className="space-y-10">
          <div className="border-b border-archive-charcoal/15 pb-4 space-y-2">
            <div className="w-10 h-[2px] bg-archive-clay" />
            <h2 className={`font-sora ${HEADING_SIZE} font-bold tracking-tight text-archive-charcoal leading-tight`}>
              Why <span className="text-archive-clay">Intex Indonesia?</span>
            </h2>
          </div>

          {/* 2-Column Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Full Editorial Narrative */}
            <div className={`lg:col-span-7 space-y-5 text-archive-charcoal/90 ${BODY_SIZE} leading-[1.85] font-normal text-justify`}>
              <p>
                <strong className="text-archive-charcoal font-bold">Indonesia’s textile sector presents a compelling opportunity:</strong> a substantial manufacturing base, strong export ambitions and growing domestic demand, alongside continued reliance on imported fabrics, fibres, materials and machinery. Intex Indonesia is designed to help bridge these interconnected markets and supply chains.
              </p>
              <p>
                Building on Intex’s experience across South Asia, Intex Indonesia extends the platform into Southeast Asia, creating a new meeting point for international textile businesses and Indonesia’s evolving industrial landscape. It offers a regional perspective on sourcing, manufacturing and market development—recognising that the opportunities in Indonesia extend beyond national borders into the wider ASEAN ecosystem.
              </p>
              <p>
                The platform spans the textile value chain, including fibres and yarns, woven and knitted fabrics, denim, man-made fibres and blends, sustainable textiles, trims and accessories, textile chemicals and dyes, and more. Alongside business engagement, industry forums and B2B matchmaking are intended to encourage knowledge exchange, market understanding and meaningful commercial connections.
              </p>
              <p>
                For international companies, Intex Indonesia represents an opportunity to explore Indonesia’s textile market and establish a stronger regional presence. For Indonesian businesses, it creates a platform to engage with international developments, discover new capabilities and strengthen links with the global textile supply chain.
              </p>
            </div>

            {/* Right Column: Value-Chain Card */}
            <div className="lg:col-span-5 bg-white p-7 sm:p-9 rounded-3xl border border-archive-charcoal/10 shadow-sm space-y-5">
              <h3 className={`font-sora ${HEADING_SIZE} font-bold text-archive-charcoal tracking-tight leading-snug`}>
                The Complete Textile Value Chain Under One Roof
              </h3>
              <p className={`${BODY_SIZE} text-archive-charcoal/80 leading-[1.75] text-justify`}>
                Intex Indonesia brings together international suppliers, regional manufacturers, sourcing professionals and decision-makers across the textile ecosystem.
              </p>

              <div className="space-y-2.5 pt-1">
                {VALUE_CHAIN_ITEMS.map((item) => (
                  <div
                    key={item}
                    className={`p-3.5 rounded-xl bg-archive-cream border border-archive-charcoal/10 ${BODY_SIZE} font-semibold text-archive-charcoal flex items-center gap-3`}
                  >
                    <span className="w-2 h-2 rounded-full bg-archive-clay shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FIVE STRATEGIC DRIVERS ── */}
      <section className="bg-archive-charcoal text-white py-20 px-6 md:px-12 mb-20">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="border-b border-white/15 pb-5 space-y-2">
            <div className="w-10 h-[2px] bg-archive-clay" />
            <h2 className={`font-sora ${HEADING_SIZE} font-bold tracking-tight text-white leading-tight`}>
              Five Strategic Drivers
            </h2>
            <p className={`${BODY_SIZE} font-semibold text-archive-clay`}>
              Why Global Suppliers Are Looking at Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STRATEGIC_DRIVERS.map((driver) => (
              <div
                key={driver.num}
                className={`p-7 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-archive-clay/40 hover:bg-white/[0.07] transition-all duration-300 space-y-4 ${
                  driver.wide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className={`font-mono ${BODY_SIZE} font-bold text-archive-clay shrink-0`}>
                    {driver.num}
                  </span>
                  <h3 className={`font-sora ${BODY_SIZE} font-bold text-white tracking-tight leading-snug`}>
                    {driver.title}
                  </h3>
                </div>
                <p className={`${BODY_SIZE} font-normal text-white/80 leading-[1.8] text-justify`}>
                  {driver.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. A MARKET IN NUMBERS ── */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="space-y-10">
          <div className="border-b border-archive-charcoal/15 pb-5 space-y-2">
            <div className="w-10 h-[2px] bg-archive-clay" />
            <h2 className={`font-sora ${HEADING_SIZE} font-bold tracking-tight text-archive-charcoal leading-tight`}>
              A Market in Numbers
            </h2>
            <p className={`${BODY_SIZE} font-bold text-archive-clay`}>
              Indonesia: A Textile Powerhouse in Transition
            </p>
          </div>

          <div className="space-y-6">
            {MARKET_CHAPTERS.map((chapter) => (
              <div
                key={chapter.title}
                className="bg-white rounded-3xl border border-archive-charcoal/10 p-7 sm:p-10 shadow-sm space-y-4"
              >
                <h3 className={`font-sora ${HEADING_SIZE} font-bold text-archive-charcoal tracking-tight leading-snug`}>
                  {chapter.title}
                </h3>
                <div className={`space-y-4 text-archive-charcoal/90 ${BODY_SIZE} leading-[1.85] pt-1 text-justify`}>
                  {chapter.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default IntexAseanPage;
