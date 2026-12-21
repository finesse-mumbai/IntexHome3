import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, MapPin, Calendar } from 'lucide-react';

type CountryTab = 'Sri Lanka' | 'Bangladesh';
type YearTab = '2026' | '2025';

interface ReleaseCardProps {
  badge: string;
  date?: string;
  headline: string;
  children: React.ReactNode;
}

const ReleaseCard: React.FC<ReleaseCardProps> = ({
  badge,
  date,
  headline,
  children,
}) => (
  <article className="bg-white rounded-3xl border border-archive-charcoal/10 overflow-hidden">
    {/* Dark Charcoal Theme Header Strip */}
    <div className="bg-archive-charcoal text-white px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
      <div className="flex items-center gap-3">
        <span className="w-6 h-[2px] bg-archive-clay rounded-full" />
        <span className="text-xs font-black uppercase tracking-[0.2em] text-archive-clay">
          {badge}
        </span>
      </div>
      {date && (
        <span className="text-xs font-bold tracking-wider text-white/75">
          {date}
        </span>
      )}
    </div>

    {/* Editorial Body */}
    <div className="p-6 sm:p-10 md:p-12 space-y-5 text-[15px] sm:text-base leading-[1.85] text-archive-charcoal/85 text-justify">
      <h2 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-archive-charcoal leading-snug text-left">
        {headline}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  </article>
);

const ToggleBtn: React.FC<{ expanded: boolean; onClick: () => void }> = ({
  expanded,
  onClick,
}) => (
  <div className="pt-2">
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-archive-clay/10 hover:bg-archive-clay text-archive-clay hover:text-white text-xs font-black uppercase tracking-[0.18em] transition-all"
    >
      <span>{expanded ? 'Read Less' : 'Read More'}</span>
      {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
    </button>
  </div>
);

interface QuoteBlockProps {
  quote: string;
  author: string;
  imageSrc?: string;
  imageAlt?: string;
}

const QuoteBlock: React.FC<QuoteBlockProps> = ({
  quote,
  author,
  imageSrc,
  imageAlt,
}) => (
  <div className="my-6 rounded-2xl border-l-4 border-archive-clay bg-archive-cream/40 p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5">
    <div className="flex-1 space-y-3">
      <p className="italic font-semibold text-archive-charcoal leading-relaxed">
        {quote}
      </p>
      <p className="text-sm font-black text-archive-clay tracking-wide text-left sm:text-right">
        {author}
      </p>
    </div>
    {imageSrc && (
      <img
        src={imageSrc}
        alt={imageAlt || author}
        className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-2xl border-2 border-archive-clay/40 shrink-0 self-end sm:self-center"
        loading="lazy"
        decoding="async"
      />
    )}
  </div>
);

const PressReleasePage: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryTab>('Sri Lanka');
  const [selectedYear, setSelectedYear] = useState<YearTab>('2026');

  // Sri Lanka expand states
  const [slPre2026, setSlPre2026] = useState(false);
  const [slPost2026, setSlPost2026] = useState(false);
  const [slPre2025, setSlPre2025] = useState(false);
  const [slPost2025, setSlPost2025] = useState(false);

  // Bangladesh expand states
  const [bdPost2026, setBdPost2026] = useState(false);
  const [bdPreJune2026En, setBdPreJune2026En] = useState(false);
  const [bdPreJune2026Bn, setBdPreJune2026Bn] = useState(false);
  const [bdPreMay2026En, setBdPreMay2026En] = useState(false);
  const [bdPreMay2026Bn, setBdPreMay2026Bn] = useState(false);
  const [bdPre2025, setBdPre2025] = useState(false);
  const [bdPost2025, setBdPost2025] = useState(false);

  const bannerSrc =
    selectedCountry === 'Sri Lanka'
      ? selectedYear === '2026'
        ? '/assets/intex-srilanka/img/sri-lanka-banner.png'
        : '/assets/intex-srilanka/img/sri-lanka-banner-old.webp'
      : selectedYear === '2026'
      ? '/assets/intex-bangladesh/img/banner.png'
      : '/assets/intex-bangladesh/img/Emailer-Banners-3.jpg';

  return (
    <div className="bg-archive-cream text-archive-charcoal min-h-screen pt-32 pb-24 overflow-hidden selection:bg-archive-clay selection:text-white">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-archive-charcoal/10 pb-10">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter leading-[0.85] text-archive-charcoal uppercase">
              PRESS <br />
              <span className="text-white">RELEASE.</span>
            </h1>
          </div>

          {/* Theme-Matched Country & Year Switcher */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 bg-white/70 p-1.5 rounded-2xl border border-archive-charcoal/10">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 text-[11px] font-black uppercase tracking-[0.16em] text-archive-charcoal/50">
                <MapPin size={13} className="text-archive-clay" />
                Country
              </span>
              {(['Sri Lanka', 'Bangladesh'] as CountryTab[]).map((country) => (
                <button
                  key={country}
                  type="button"
                  onClick={() => setSelectedCountry(country)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-[0.16em] transition-all ${
                    selectedCountry === country
                      ? 'bg-archive-charcoal text-white'
                      : 'text-archive-charcoal/65 hover:text-archive-charcoal hover:bg-black/5'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 bg-white/70 p-1.5 rounded-2xl border border-archive-charcoal/10">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 text-[11px] font-black uppercase tracking-[0.16em] text-archive-charcoal/50">
                <Calendar size={13} className="text-archive-clay" />
                Year
              </span>
              {(['2026', '2025'] as YearTab[]).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-[0.16em] transition-all ${
                    selectedYear === yr
                      ? 'bg-archive-clay text-white'
                      : 'text-archive-charcoal/65 hover:text-archive-charcoal hover:bg-black/5'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCountry}-${selectedYear}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="space-y-10"
          >
            {/* Theme-Framed Official Banner */}
            <div className="bg-archive-charcoal rounded-3xl p-2 sm:p-3 border border-archive-charcoal/15 overflow-hidden">
              <div className="rounded-2xl overflow-hidden bg-white">
                <img
                  src={bannerSrc}
                  alt={`Intex ${selectedCountry} ${selectedYear} Press Release Banner`}
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* ==================== SRI LANKA - 2026 ==================== */}
            {selectedCountry === 'Sri Lanka' && selectedYear === '2026' && (
              <div className="space-y-8">
                <ReleaseCard
                  badge="Pre Event Press Release"
                  headline="Intex & InMac Sri Lanka 2026: Dual Powerhouses to Drive US$8 Billion Apparel Goal"
                >
                  <p>
                    Colombo, Sri Lanka:&nbsp; As Sri Lanka&rsquo;s apparel industry targets an ambitious US$8 billion in exports by 2030, the region&rsquo;s premier trade platforms return to accelerate this growth. Intex &ndash; The Premier International Textile Sourcing Show and the co-located InMac &ndash; Smart Technology &amp; Innovation in Gar-Tex Machinery will be held from 5 to 7 August 2026 at the BMICH, Colombo, uniting global textile sourcing and garment technology under one roof.
                  </p>
                  <p>
                    Hosting over 300 international companies from 15+ countries and regions, this largest-ever edition offers a comprehensive end-to-end platform to modernize Sri Lanka&apos;s supply chain. Intex Sri Lanka will showcase upstream innovations in fibers, yarns, fabrics, accessories, and sustainable materials, connecting local manufacturers with major buyers from South Asia, ASEAN, Europe, and the Middle East. Running parallel, InMac Sri Lanka tackles the industry&rsquo;s push for automation. Global machinery leaders will debut next-generation sewing, cutting, digital printing, and eco-friendly finishing systems designed to help factories transition into high-margin, intelligent manufacturing hubs.
                  </p>

                  {!slPre2026 && (
                    <ToggleBtn expanded={false} onClick={() => setSlPre2026(true)} />
                  )}

                  {slPre2026 && (
                    <div className="space-y-4">
                      <QuoteBlock
                        quote={`"Our largest China Pavilion and strong Indian participation reflect deep global confidence in Sri Lanka," says Mrs. Arti Bhagat, Executive Director of Worldex India. "By integrating global raw materials with advanced machinery, Intex and InMac provide the definitive blueprint to power Sri Lanka’s 2030 export vision."`}
                        author="– Mrs. Arti Bhagat"
                        imageSrc="/assets/intex-srilanka/img/Arti-Bhagat.jpeg"
                        imageAlt="Arti Bhagat"
                      />
                      <p>
                        These international B2B exhibitions will also feature the Interactive Business Forum (IBF) Seminars, exploring Circularity, Sustainability and Digital transformation and Smart Manufacturing across 3 days alongside B2B Interactions &amp; Meetings for domestic and overseas trade buyers.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setSlPre2026(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="Post Event Press Release"
                  date="7 August 2026"
                  headline="Intex-InMac Sri Lanka 2026 Concludes on a High Note, Strengthening Global Textile Sourcing & Technology Connections"
                >
                  <p>
                    <strong>Colombo, Sri Lanka | 7 August 2026:</strong> Intex Sri Lanka 2026, South Asia&rsquo;s Premier International Textile Sourcing Platform, along with InMac Sri Lanka 2026, The Strategic International Garment Machinery &amp; Smart Manufacturing Show, concluded successfully at BMICH, Colombo, recording a stronger visitor response and greater footfall than the previous edition. The three-day exhibition brought together <strong>276 exhibitors across 440 booths from 14+ exhibiting countries and regions</strong>, attracting <strong>7,889 trade visitors from 18+ countries and regions</strong>.
                  </p>

                  {!slPost2026 && (
                    <ToggleBtn expanded={false} onClick={() => setSlPost2026(true)} />
                  )}

                  {slPost2026 && (
                    <div className="space-y-4">
                      <p>
                        The Opening Ceremony of <strong>Intex&ndash;InMac Sri Lanka 2026</strong> was inaugurated by our Chief Guest <strong>Hon. Sunil Handunnetti, Minister of Industry and Entrepreneurship Development, Government of Sri Lanka </strong>along with <strong>Mr. Mangala Wijesinghe, Chairman and Chief Executive, EDB; Mr. Yasas Hewage, Chairman, IDB; Mr. Felix Fernando, Chairman, JAAF; Mr. Yohan Lawrence, Secretary General, JAAF; Mr. Fazal M. Fausz, Chairman, SLABA; Mr. Husni Salieh, Chairman, FAAMA; Mr. Dhammika Fernando, Chairman, FTZMA; Mr. Fiki Oktanio, Deputy Ambassador and Minister Counsellor (Economic Section), Embassy of Indonesia in Colombo; Mr. Olivier Praz, Deputy Head of Mission (Deputy Ambassador), Embassy of Switzerland to Sri Lanka; Mr. Tang Rui, Economic &amp; Commercial Counsellor, Embassy of China to Sri Lanka; Mr. Indika Salgado, President, SLCBCC; Mr. Rajesh Satam, Joint Director, TEXPROCIL; Mrs. Prachi Bhogle, Assistant Director, MATEXIL; Mr. Bharatkumar M. Chhajer, Export Panel Convenor &amp; Past Chairman, PDEXCIL; and Mr. Akshay H. Shah, Assistant Director, FIEO &amp; other </strong>senior government officials, diplomats, industry leaders, trade associations and international trade representatives followed by a VIP tour of both Intex &amp; InMac.
                      </p>
                      <p>
                        The <strong>Incredible Textiles of India Pavilion was Inaugurated</strong> by <strong>H.E. Santosh Jha, High Commissioner of India to Sri Lanka, in the presence of all the Indian councils TEXPROCIL, MATEXIL, PDEXCIL &amp; FIEO with other Indian textile companies highlighting a very strong presence of India&apos;s participation in the show.</strong>
                      </p>
                      <p>
                        Intex-InMac created a vibrant marketplace by bringing international suppliers from India, China, Sri Lanka, Japan, Taiwan, Indonesia, Netherlands, Australia, Japan, Germany, Korea, USA, Thailand and other key markets connecting them with garment manufacturers, exporters, sourcing professionals, technical and engineering teams, buyers and industry stakeholders from Sri Lanka and beyond.
                      </p>
                      <p>
                        Another key initiative was the <strong>India - Sri Lanka</strong> <strong>Textile Trade Forum 2026 jointly organised with the High Commission of India to Sri Lanka</strong>, which brought together Indian and Sri Lankan manufacturers, suppliers, industry representatives and trade stakeholders for focused business discussions. The forum created opportunities to explore bilateral sourcing, strengthen supplier&ndash;buyer relationships, identify new areas of cooperation and build stronger connections between the textile and apparel ecosystems of India and Sri Lanka.
                      </p>
                      <p>
                        Knowledge and industry dialogue remained an important part of <strong>Intex-InMac Sri Lanka 2026</strong> through the <strong>Interactive Business Forum (IBF)</strong>. Across its seminar sessions, industry experts, manufacturers, sustainability leaders, technology professionals and business representatives explored some of the most pressing issues shaping the future of the textile and apparel industry, including <strong>green regulations and circularity, digital transformation, AI, automation, supply chain innovation and smart manufacturing</strong>. The sessions provided a platform for practical discussions and knowledge exchange beyond the exhibition floor.
                      </p>
                      <p>
                        The strong response from trade visitors throughout the three days reflected the growing demand for international sourcing &amp; technological solutions and the industry&apos;s continued focus on innovation, diversification and competitiveness. Intex-InMac Sri Lanka 2026 once again demonstrated the importance of bringing the global textile &amp; technology community closer to Sri Lanka through sourcing, business connections, knowledge exchange and international collaboration.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setSlPost2026(false)} />
                    </div>
                  )}
                </ReleaseCard>
              </div>
            )}

            {/* ==================== SRI LANKA - 2025 ==================== */}
            {selectedCountry === 'Sri Lanka' && selectedYear === '2025' && (
              <div className="space-y-8">
                <ReleaseCard
                  badge="Pre Event Press Release"
                  headline="Intex Sri Lanka 2025 Set to Ignite the Textile & Apparel World – A Decade of Impact, Innovation & Industry Leadership"
                >
                  <p>
                    Colombo, Sri Lanka &ndash; The energy is rising, the industry is watching, and the countdown has officially begun. From <strong>6&ndash;8 August 2025</strong>, Colombo will once again become the epicentre of South Asia&rsquo;s textile and apparel universe as <strong>Intex Sri Lanka</strong> returns with its most powerful edition yet. Celebrating <strong>a decade of innovation, trust, and transformation</strong>, the 17th edition of Intex Sri Lanka is more than an exhibition &mdash; it&rsquo;s a movement that has shaped the sourcing future of the region.
                  </p>
                  <p>
                    Since its debut in 2015, Intex Sri Lanka has been a game-changer &mdash; bridging Sri Lanka&rsquo;s world-renowned manufacturing strength with global textile producers and technology leaders.
                  </p>
                  <p>
                    What makes <strong>Intex Sri Lanka 2025</strong> a must-attend? Buyers will get access to curated collections across <strong>fibres, yarns, woven and knitted fabrics, sustainable textiles, trims, and accessories</strong>, with a strong emphasis on certified and traceable sourcing.
                  </p>

                  {!slPre2025 && (
                    <ToggleBtn expanded={false} onClick={() => setSlPre2025(true)} />
                  )}

                  {slPre2025 && (
                    <div className="space-y-4">
                      <QuoteBlock
                        quote="“Intex Sri Lanka 2025 offers a unique opportunity for our apparel industry to connect with global suppliers, explore new innovations, and strengthen Sri Lanka’s position as a leading sourcing destination.”"
                        author="— Yohan Lawrence, Secretary General, JAAF"
                      />
                      <p>
                        A key vertical within the show, the <strong>3rd edition of INMAC &ndash; Smart Technology and Innovation in Gar-tex Machinery</strong> &mdash; INMAC 2025 brings together next-gen gar-tex machinery from Germany, China, India, and Taiwan, each showcasing their manufacturing edge. From AI-powered inspection systems (Germany) and digital print/dyeing tech (China) to smart stitching solutions (India) and energy-efficient fabric finishers (Taiwan), the pavilion spotlights how intelligent upgrades are reshaping textile production for a smarter, greener future. As the official <strong>Sustainability Partner</strong>, <strong>Eurofins</strong> will bring global expertise in testing, compliance, and environmental certification to the show, helping manufacturers and brands implement sustainability with scientific integrity.
                      </p>
                      <p>
                        But Intex is not just about products &mdash; it&rsquo;s about people and progress. The <strong>Interactive Business Forum (IBF)</strong>, in association with <strong>Moratuwa University Textile Association (MUTA)</strong>, one of the region&rsquo;s most respected seminar platforms, returns with a powerful line-up of trendsetters, policymakers, and business architects. From conversations on <strong>Apparel 2030, bio-based fibres, circularity, and smart clothing</strong>, to critical sessions on <strong>talent development and sourcing strategies in a volatile global economy</strong> &mdash; IBF 2025 promises insight that will move minds and markets.
                      </p>
                      <p>
                        As Sri Lanka accelerates its momentum as an ethical and innovation-led sourcing destination, <strong>Intex &amp; Inmac continues to play a vital role in connecting global demand with regional excellence</strong>. By strengthening linkages, supporting digitization, promoting sustainability, and building bridges between governments, businesses, and innovators, Intex Sri Lanka 2025 is not just an event &mdash; it&rsquo;s a catalyst for economic opportunity.
                      </p>
                      <p className="text-lg font-bold text-archive-clay">
                        The future of sourcing &amp; tech is being written in Colombo this August. Will you be there?
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setSlPre2025(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="Post Event Press Release"
                  headline="Intex Sri Lanka 2025 Marks a Decade of Textile Excellence – Connecting Global Industry at the Heart of South Asia"
                >
                  <p>
                    The 10th edition of Intex Sri Lanka 2025 concluded on a resounding high, celebrating a decade of connecting global textile and apparel stakeholders. Held from 6th to 8th August 2025 at BMICH, Colombo, the event reaffirmed Sri Lanka&rsquo;s position as South Asia&rsquo;s textile sourcing hub.
                  </p>
                  <p>
                    The show featured over 400 booths and 210 exhibitors from 15+ countries, including India, Sri Lanka, South Korea, Pakistan, Indonesia, China, Japan, and the UK, and drew 6,944 trade visitors and buyers from more than 25 countries across South Asia, ASEAN, MENA, and Europe.
                  </p>

                  {!slPost2025 && (
                    <ToggleBtn expanded={false} onClick={() => setSlPost2025(true)} />
                  )}

                  {slPost2025 && (
                    <div className="space-y-4">
                      <p>
                        The grand opening ceremony was graced by Hon. Sunil Handunnetti, Minister of Industry &amp; Entrepreneurship Development, and Hon. Chathuranga Abeysinghe, Deputy Minister, along with ambassadors from Korea and Indonesia, and senior representatives from India&rsquo;s High Commission and JAAF. With Eurofins as Sustainability Partner, Kasturi Cotton as Traceability Partner, and Super Dry and Oritain UK as Branding Partners, the show&rsquo;s focus on sustainability, innovation, and transparency took centre stage.
                      </p>
                      <p>
                        Strategic B2B meetings proved highly successful, including the Kasturi Cotton Bharat (KCB) Programme by TEXPROCIL, fostering co-branding and sustainable fiber sourcing between India and Sri Lanka, and a special Indonesia&ndash;Sri Lanka networking session organised by the Embassy of Indonesia, enhancing regional collaboration and trade.
                      </p>
                      <p>
                        The Interactive Business Forum (IBF) continued its legacy as a knowledge powerhouse, bringing together global experts from India, Sri Lanka, USA, and UK. Discussions on &ldquo;Apparel 2030: Re-Stitching Fashion&rsquo;s Future&rdquo; and &ldquo;Trust Over Trends: Building Brands Consumers Trust&rdquo; explored sustainability, traceability, and brand transparency, with insights from industry leaders like SUPIMA, Eurofins, and Brandix.
                      </p>
                      <p>
                        Co-located with Intex, InMac &ndash; Smart Technology &amp; Innovation in Gar-Tex Machinery showcased nextgen digital, AI, and sustainable manufacturing technologies from across the world. With 98% exhibitor satisfaction, InMac 2025 established itself as a growing platform for smarter, greener garment production. The Fashion Fiesta 2025 Networking Reception at ITC Ratnadipa added a celebratory touch, honouring industry partners and associations that have supported Intex since its inception in 2015. The evening embodied Intex&rsquo;s spirit of creativity, collaboration, and community.
                      </p>
                      <p>
                        With remarkable participation, influential buyers such as PVH India (Tommy Hilfiger &amp; CK), Victoria&rsquo;s Secret, Matalan, and Cotton Egypt Association, and meaningful partnerships forged on the show floor, Intex Sri Lanka 2025 reaffirmed its stature as South Asia&rsquo;s most impactful textile and apparel sourcing platform. The journey continues with Intex Sri Lanka 2026, scheduled for 5th&ndash;7th August 2026 at BMICH, Colombo.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setSlPost2025(false)} />
                    </div>
                  )}
                </ReleaseCard>
              </div>
            )}

            {/* ==================== BANGLADESH - 2026 ==================== */}
            {selectedCountry === 'Bangladesh' && selectedYear === '2026' && (
              <div className="space-y-8">
                <ReleaseCard
                  badge="Post Event Press Release"
                  date="21 June 2026"
                  headline="Intex Bangladesh 2026 Successfully Concludes, Strengthening Bangladesh's Position as South Asia's Premier Textile Sourcing Destination"
                >
                  <p>
                    <strong>Dhaka, Bangladesh | 21 June 2026</strong>
                  </p>
                  <p>
                    <strong>Intex Bangladesh 2026</strong> successfully concluded its three-day international textile sourcing exhibition at the <strong>International Convention City Bashundhara (ICCB), Dhaka</strong>, from 18-20 June 2026, reaffirming Bangladesh&apos;s growing importance as one of the world&apos;s leading textile and apparel sourcing destinations.
                  </p>

                  {!bdPost2026 && (
                    <ToggleBtn expanded={false} onClick={() => setBdPost2026(true)} />
                  )}

                  {bdPost2026 && (
                    <div className="space-y-4">
                      <p>
                        Bringing together <strong>300+ booths from over 12 countries and regions</strong>, including <strong>India, China, Taiwan, Japan, Germany, the Netherlands, Thailand, Pakistan, Hong Kong, Uzbekistan and Bangladesh</strong>, the exhibition served as a dynamic meeting point for manufacturers, exporters, sourcing professionals, buying houses, retailers, brands, machinery solution providers, policymakers, trade bodies and sustainability experts from across the global textile value chain.
                      </p>
                      <p>
                        The exhibition was officially inaugurated by senior representatives from the Government of Bangladesh, industry associations and international textile organisations. The Opening Ceremony featured welcome remarks by <strong>Mr. Rajesh Bhagat, Chairman &amp; Managing Director, Worldex India</strong>, followed by addresses from <strong>Mr. Murali Balkrishna, Joint Director, TEXPROCIL</strong>, <strong>Mr. Md. Abdul Hamid Pintu, President, BGBA</strong>, <strong>Mr. Mohammed Hatem, President, BKMEA</strong>, and <strong>Mr. Nafis-Ud-Doula, Director, BGMEA</strong>. The ceremony also featured keynote remarks from <strong>Mr. Abdur Rahim Khan, Additional Secretary &amp; Head of the Export Wing, Ministry of Commerce, Bangladesh</strong>, who highlighted Bangladesh&apos;s continued resilience, export competitiveness, and the growing importance of international sourcing partnerships amidst evolving global trade dynamics. The inauguration concluded with a ribbon-cutting ceremony, group photograph, VIP exhibition tour, and the official opening of the <strong>Incredible Textiles of India Pavilion</strong>.
                      </p>
                      <p>
                        Held at a time when global supply chains are rapidly transforming, <strong>Intex Bangladesh 2026</strong> addressed the industry&apos;s growing demand for diversification, sustainability, traceability, innovation and resilient sourcing networks. The exhibition showcased a comprehensive range of products spanning fibres, yarns, fabrics, man-made fibres, apparel materials, trims, accessories, compliance solutions, sustainable textiles, and next-generation sourcing innovations across four dedicated exhibition halls.
                      </p>
                      <p>
                        A major attraction was the <strong>Incredible Textiles of India Pavilion</strong>, supported by <strong>TEXPROCIL, MATEXIL and PDEXCIL</strong>, bringing together more than <strong>75 leading Indian textile manufacturers</strong> showcasing cotton and organic cotton products, MMF solutions, home textiles, fashion fabrics, sustainable materials and value-added sourcing innovations. The <strong>China Fashion Textiles Pavilion</strong> featured over <strong>70 manufacturers</strong>, presenting fashion fabrics, functional textiles, polyester blends, garment accessories and advanced material innovations. Complementing these were the <strong>International Pavilion</strong>, showcasing exhibitors from Taiwan, Japan, Germany, the Netherlands, Thailand, Pakistan, Hong Kong and Uzbekistan, and the <strong>Featured Exhibitors Showcase</strong>, highlighting industry leaders specialising in fibres, yarns and innovative textile solutions for large-scale apparel manufacturing.
                      </p>
                      <p>
                        One of the defining strengths of this year&apos;s edition was the exceptional quality of its visitors and organised buyer delegations. Alongside thousands of sourcing professionals and buying houses from across Bangladesh, the exhibition welcomed a <strong>10-member buyer delegation from Sri Lanka</strong>, a <strong>25-member delegation from Chattogram</strong>, and a <strong>5-member delegation from BKMEA Dhaka</strong>, creating valuable opportunities for focused business meetings and regional trade collaboration. Buyers represented leading apparel manufacturers, exporters, sourcing teams, product developers and retail supply chains actively seeking new supplier partnerships and innovative sourcing solutions.
                      </p>
                      <p>
                        The <strong>Interactive Business Forum (IBF) Seminar Series</strong> once again emerged as one of the exhibition&apos;s knowledge highlights, bringing together global industry leaders to discuss the future of textile sourcing and apparel manufacturing.
                      </p>
                      <p>
                        The first session, organised in association with <strong>TextileGenesis</strong> on <strong>18 June 2026</strong>, focused on <strong>&ldquo;Advancing Traceability &amp; Sustainable Sourcing Across Global Supply Chains.&rdquo;</strong> The forum featured keynote and moderation by <strong>ABM Faqrul Alam</strong>, Head of Sustainability, Urmi Group, alongside distinguished speakers and panelists including <strong>Shahana Akter Kiron (TextileGenesis)</strong>, <strong>Shehan Wijethilaka (BESTSELLER Global Sourcing)</strong>, <strong>Ali Arsalan (Cotton Council International)</strong>, <strong>Tanjiul Hoque (Hohenstein Institute Bangladesh)</strong>, <strong>Iqbal Anwarul Islam (Recover)</strong> and <strong>Md. Shamimul Haque (DBL Group)</strong>. The discussions explored digital traceability, sustainable material ecosystems, recycled fibres, compliance and transparency across global supply chains.
                      </p>
                      <p>
                        The second session, organised in association with <strong>Fashion Business Journal (FBJ)</strong> on <strong>20 June 2026</strong>, examined <strong>&ldquo;From Factory Floor to Global Fashion Influence &ndash; Bridging the Branding Gap in Bangladesh.&rdquo;</strong> Moderated by <strong>Chowdhury Quaseed</strong>, the panel featured <strong>Indrapal Singh Rawat (Norp Knit Industries Ltd.)</strong>, <strong>Md Salauddin (Reaz Garments Ltd.)</strong>, <strong>Hasin Arman (MB Knit &amp; BAYLA)</strong>, <strong>Kyaw Sein Thay Dolly (Cloths &ldquo;R&rdquo; Us Ltd.)</strong>, <strong>Abdulla Al Mamun (Marks &amp; Spencer)</strong> and <strong>Shahana Akter Kiron (TextileGenesis)</strong>. The session explored Bangladesh&apos;s journey from manufacturing excellence towards global branding, innovation, sustainability and value-added product development.
                      </p>
                      <p>
                        Throughout the three-day exhibition, exhibitors reported strong buyer engagement, productive business discussions, high-quality networking and meaningful sourcing interactions. The exhibition successfully connected suppliers with decision-makers from Bangladesh&apos;s thriving apparel manufacturing ecosystem while facilitating new regional and international business partnerships.
                      </p>
                      <p>
                        Speaking on the successful conclusion of the exhibition, <strong>Mr. Rajesh Bhagat, Chairman &amp; Managing Director, Worldex India</strong>, said:
                      </p>
                      <QuoteBlock
                        quote="“Intex Bangladesh continues to demonstrate why Bangladesh remains one of the most important textile sourcing destinations in the world. Beyond the numbers, the quality of business conversations, buyer engagement and international participation this year has been exceptional. As global supply chains continue to evolve, platforms like Intex are becoming increasingly important in connecting businesses, encouraging innovation and creating long-term partnerships that drive the future of the textile and apparel industry.”"
                        author="— Mr. Rajesh Bhagat, Chairman & Managing Director, Worldex India"
                      />
                      <p>
                        With another successful edition concluded, <strong>Intex Bangladesh</strong> has once again reinforced its position as one of South Asia&apos;s most influential international B2B textile sourcing platforms, providing the industry with a powerful gateway to sourcing opportunities, market intelligence, strategic partnerships and future-ready business growth.
                      </p>
                      <div className="rounded-2xl bg-archive-cream/40 border border-archive-charcoal/10 p-5 text-sm space-y-1">
                        <p className="font-black text-archive-charcoal uppercase tracking-wider text-xs">
                          For media enquiries:
                        </p>
                        <p className="font-bold text-archive-charcoal">
                          Worldex India Exhibition &amp; Promotion Pvt. Ltd.
                        </p>
                        <p>
                          Email:{' '}
                          <a href="mailto:info@worldexindia.com" className="text-archive-clay font-semibold hover:underline">
                            info@worldexindia.com
                          </a>
                        </p>
                        <p>
                          Website:{' '}
                          <a
                            href="https://bd.intexsouthasia.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-archive-clay font-semibold hover:underline"
                          >
                            bd.intexsouthasia.com
                          </a>
                        </p>
                      </div>
                      <ToggleBtn expanded={true} onClick={() => setBdPost2026(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="Pre Event Press Release"
                  date="Date: June 11, 2026"
                  headline="The World of Textile Sourcing Comes to Dhaka: Intex Bangladesh 2026 Opens New Global Opportunities"
                >
                  <p>
                    <strong>Dhaka, Bangladesh</strong>: Bangladesh&rsquo;s standing as the world&rsquo;s second-largest apparel exporter is set to be further reinforced as the industry gears up for <strong>Intex Bangladesh 2026</strong>, one of South Asia&rsquo;s most significant textile sourcing show. Scheduled for <strong>18-19-20 June 2026 at ICCB, Purbachal Express Highway, Dhaka</strong>, the exhibition will bring together the global textile value chain under one roof, opening new doors for sourcing, investment, and cross-border partnerships.
                  </p>
                  <p>
                    Recognised as South Asia&rsquo;s premier international B2B textile sourcing platform, Intex Bangladesh 2026 will draw manufacturers and suppliers from over 12 countries and regions including India, China, Taiwan, Japan, Bangladesh, Germany, the UK, the Netherlands, Thailand, Pakistan, Hong Kong, and Uzbekistan. Exhibitors will present a broad spectrum of products spanning natural and man-made fibres, yarns, fabrics, trims, accessories, dyes, chemicals, compliance services, and sustainable supply chain innovations.
                  </p>

                  {!bdPreJune2026En && (
                    <ToggleBtn expanded={false} onClick={() => setBdPreJune2026En(true)} />
                  )}

                  {bdPreJune2026En && (
                    <div className="space-y-4">
                      <p>
                        With global brands rapidly diversifying beyond cotton, demand for MMF fabrics, performance textiles, recycled fibres, and traceable supply chains is accelerating. This edition directly responds to that shift, with dedicated showcases from leading textile-producing nations offering Bangladeshi manufacturers access to next-generation materials and innovative solutions.
                      </p>
                      <p>
                        Among the key highlights, the <strong>Incredible Textiles of India Pavilion</strong> backed by leading Export Promotion Councils such as TEXPPROCIL, MATEXIL and PDEXCIL will feature over <strong>75 Indian companies</strong>, while the <strong>China Fashion Textiles Pavilion</strong> will showcase more than <strong>70 companies</strong> from across leading Chinese provinces, presenting innovations in MMF, sustainable materials, garment accessories, and advanced fabrics for the RMG industry. Textile and Apparel Buyers from over <strong>20 countries</strong> including the USA, Canada, UK, France, Japan, Argentina, India, Brazil, and the UAE are looking forward to be a part of Intex Bangladesh 2026.
                      </p>
                      <p>
                        The exhibition will also feature the <strong>Interactive Business Forum (IBF) Seminar Series</strong> in association with Fashion Business Journal, hosting industry leaders to address sustainability, supply chain resilience, traceability, and emerging market trends. Complementing this, the <strong>B2B Connect One-to-One Matchmaking</strong> programme will facilitate targeted meetings between buyers and suppliers to forge long-term commercial relationships. <strong>TextileGenesis</strong> joins as Official Traceability Partner, elevating conversations around digital supply chain visibility and responsible sourcing.
                      </p>
                      <QuoteBlock
                        quote="“Intex Bangladesh continues to serve as an important platform connecting global textile suppliers with Bangladesh's dynamic apparel industry. Such initiatives help strengthen sourcing capabilities, encourage innovation, and create valuable opportunities for collaboration across the textile value chain.”"
                        author="— Mohammad Hatem, President, BKMEA"
                        imageSrc="/assets/intex-bangladesh/img/MohammadHatem.jpeg"
                        imageAlt="Mohammad Hatem"
                      />
                      <QuoteBlock
                        quote="“As Bangladesh continues to strengthen its position as a global apparel sourcing destination, platforms like Intex Bangladesh play a vital role in connecting international suppliers, buyers, and manufacturers. BGBA is proud to support this initiative and wishes Intex Bangladesh 2026 every success.”"
                        author="— Md. Abdul Hamid, President, BGBA"
                        imageSrc="/assets/intex-bangladesh/img/Md-Abdul-Hamid-BGBA-2.png"
                        imageAlt="Md. Abdul Hamid"
                      />
                      <p>
                        Having facilitated thousands of business meetings across Bangladesh, Sri Lanka, and India, Intex has consistently strengthened intra-regional trade across South Asia. With its international scope, forward-looking agenda, and robust networking platform, Intex Bangladesh 2026 is poised to be the definitive meeting point for Bangladesh&rsquo;s apparel industry and the global textile supply chain.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPreJune2026En(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="সংবাদ বিজ্ঞপ্তি"
                  date="তারিখ: ১১ জুন, ২০২৬"
                  headline="টেক্সটাইল সোর্সিংয়ের বিশ্ব আসছে ঢাকায়: ইন্টেক্স বাংলাদেশ ২০২৬ উন্মুক্ত করছে নতুন বৈশ্বিক সুযোগ"
                >
                  <p>
                    <strong>ঢাকা, বাংলাদেশ</strong>: বিশ্বের দ্বিতীয় বৃহত্তম পোশাক রপ্তানিকারক দেশ হিসেবে বাংলাদেশের অবস্থান আরও সুদৃঢ় করতে শিল্পখাত প্রস্তুতি নিচ্ছে দক্ষিণ এশিয়ার অন্যতম গুরুত্বপূর্ণ টেক্সটাইল সোর্সিং আয়োজনের জন্য। <strong>ইন্টেক্স বাংলাদেশ ২০২৬</strong> আগামী <strong>১৮&ndash;১৯&ndash;২০ জুন ২০২৬, আইসিসিবি, পূর্বাচল এক্সপ্রেস হাইওয়ে, ঢাকা</strong>-তে অনুষ্ঠিত হবে। এই প্রদর্শনী বৈশ্বিক টেক্সটাইল ভ্যালু চেইনকে এক ছাদের নিচে একত্রিত করবে এবং সোর্সিং, বিনিয়োগ ও আন্তর্জাতিক অংশীদারিত্বের নতুন দ্বার উন্মোচন করবে।
                  </p>
                  <p>
                    দক্ষিণ এশিয়ার শীর্ষস্থানীয় আন্তর্জাতিক বি-টু-বি টেক্সটাইল সোর্সিং প্ল্যাটফর্ম হিসেবে স্বীকৃত ইন্টেক্স বাংলাদেশ ২০২৬-এ ভারত, চীন, তাইওয়ান, জাপান, বাংলাদেশ, জার্মানি, যুক্তরাজ্য, নেদারল্যান্ডস, থাইল্যান্ড, পাকিস্তান, হংকং ও উজবেকিস্তানসহ ১২টিরও বেশি দেশ ও অঞ্চলের নির্মাতা এবং সরবরাহকারীরা অংশ নেবেন। প্রাকৃতিক ও কৃত্রিম তন্তু, সুতা, কাপড়, ট্রিমস, এক্সেসরিজ, রং, রাসায়নিক পদার্থ, কমপ্লায়েন্স সেবা এবং টেকসই সাপ্লাই চেইন উদ্ভাবনের বিস্তৃত পরিসর এখানে প্রদর্শিত হবে।
                  </p>

                  {!bdPreJune2026Bn && (
                    <ToggleBtn expanded={false} onClick={() => setBdPreJune2026Bn(true)} />
                  )}

                  {bdPreJune2026Bn && (
                    <div className="space-y-4">
                      <p>
                        বৈশ্বিক ব্র্যান্ডগুলো দ্রুতগতিতে তুলার বাইরে বিকল্প উপকরণের দিকে ঝুঁকছে &mdash; ফলে ম্যান-মেড ফাইবার (এমএমএফ), পারফরম্যান্স টেক্সটাইল, পুনর্ব্যবহারযোগ্য তন্তু এবং ট্রেসযোগ্য সাপ্লাই চেইনের চাহিদা ক্রমশ বাড়ছে। এই সংস্করণ সরাসরি সেই পরিবর্তনের সাড়া দেবে &mdash; শীর্ষ টেক্সটাইল উৎপাদনকারী দেশগুলোর বিশেষ প্যাভিলিয়নের মাধ্যমে বাংলাদেশি নির্মাতাদের সামনে পরবর্তী প্রজন্মের উপকরণ ও উদ্ভাবনী সমাধান তুলে ধরা হবে।
                      </p>
                      <p>
                        প্রধান আকর্ষণের মধ্যে রয়েছে <strong>ইনক্রেডিবল টেক্সটাইলস অব ইন্ডিয়া প্যাভিলিয়ন</strong> &mdash; টেক্সপ্রোসিল, ম্যাটেক্সিল ও পিডেক্সিলসহ শীর্ষস্থানীয় রপ্তানি উন্নয়ন পরিষদের সহায়তায় &mdash; <strong>৭৫টিরও বেশি ভারতীয় প্রতিষ্ঠান</strong> নিয়ে অংশ নেবে। পাশাপাশি <strong>চায়না ফ্যাশন টেক্সটাইলস প্যাভিলিয়নে</strong> চীনের শীর্ষ প্রদেশগুলো থেকে <strong>৭০টিরও বেশি প্রতিষ্ঠান</strong> আরএমজি শিল্পের জন্য এমএমএফ, টেকসই উপকরণ, পোশাক এক্সেসরিজ এবং উন্নত ফেব্রিক প্রযুক্তির উদ্ভাবন উপস্থাপন করবে। যুক্তরাষ্ট্র, কানাডা, যুক্তরাজ্য, ফ্রান্স, জাপান, আর্জেন্টিনা, ভারত, ব্রাজিল ও সংযুক্ত আরব আমিরাতসহ <strong>২০টিরও বেশি দেশের</strong> টেক্সটাইল ও পোশাক ক্রেতারা ইন্টেক্স বাংলাদেশ ২০২৬-এ অংশ নিতে আগ্রহী।
                      </p>
                      <p>
                        প্রদর্শনীতে আরও থাকবে <strong>ইন্টারেক্টিভ বিজনেস ফোরাম (আইবিএফ) সেমিনার সিরিজ</strong> &mdash; ফ্যাশন বিজনেস জার্নালের সহযোগিতায় &mdash; যেখানে শিল্প নেতারা টেকসইতা, সাপ্লাই চেইন স্থিতিশীলতা, ট্রেসেবিলিটি ও উদীয়মান বাজারের প্রবণতা নিয়ে আলোচনা করবেন। এর পাশাপাশি <strong>বি-টু-বি কানেক্ট ওয়ান-টু-ওয়ান ম্যাচমেকিং</strong> প্রোগ্রামের মাধ্যমে ক্রেতা ও সরবরাহকারীদের মধ্যে লক্ষ্যভিত্তিক বৈঠকের সুযোগ তৈরি হবে, যা দীর্ঘমেয়াদী বাণিজ্যিক সম্পর্ক গড়ে তুলতে সহায়তা করবে। অফিশিয়াল ট্রেসেবিলিটি পার্টনার হিসেবে <strong>টেক্সটাইলজেনেসিস</strong> ডিজিটাল সাপ্লাই চেইন স্বচ্ছতা ও দায়িত্বশীল সোর্সিংয়ের আলোচনাকে আরও এগিয়ে নিয়ে যাবে।
                      </p>
                      <QuoteBlock
                        quote="“ইন্টেক্স বাংলাদেশ বৈশ্বিক টেক্সটাইল সরবরাহকারীদের সাথে বাংলাদেশের গতিশীল পোশাক শিল্পকে সংযুক্ত করার একটি গুরুত্বপূর্ণ প্ল্যাটফর্ম হিসেবে কাজ করে চলেছে। এ ধরনের উদ্যোগ সোর্সিং সক্ষমতা বৃদ্ধি, উদ্ভাবনকে উৎসাহিত এবং টেক্সটাইল ভ্যালু চেইন জুড়ে মূল্যবান সহযোগিতার সুযোগ তৈরিতে সহায়তা করে।”"
                        author="— মোহাম্মদ হাতেম, সভাপতি, বিকেএমইএ"
                        imageSrc="/assets/intex-bangladesh/img/MohammadHatem.jpeg"
                        imageAlt="মোহাম্মদ হাতেম"
                      />
                      <QuoteBlock
                        quote="“বাংলাদেশ যখন বৈশ্বিক পোশাক সোর্সিং গন্তব্য হিসেবে তার অবস্থান আরও শক্তিশালী করছে, তখন ইন্টেক্স বাংলাদেশের মতো প্ল্যাটফর্মগুলো আন্তর্জাতিক সরবরাহকারী, ক্রেতা ও নির্মাতাদের সংযুক্ত করতে গুরুত্বপূর্ণ ভূমিকা পালন করছে। বিজিবিএ এই উদ্যোগকে সমর্থন জানাতে পেরে গর্বিত এবং ইন্টেক্স বাংলাদেশ ২০২৬-এর সার্বিক সাফল্য কামনা করে।”"
                        author="— মো. আব্দুল হামিদ, সভাপতি, বিজিবিএ"
                        imageSrc="/assets/intex-bangladesh/img/Md-Abdul-Hamid-BGBA-2.png"
                        imageAlt="মো. আব্দুল হামিদ"
                      />
                      <p>
                        বাংলাদেশ, শ্রীলঙ্কা ও ভারতে হাজার হাজার ব্যবসায়িক বৈঠক সহজতর করার ইতিহাস নিয়ে ইন্টেক্স ধারাবাহিকভাবে দক্ষিণ এশিয়াজুড়ে আঞ্চলিক বাণিজ্য ও সাপ্লাই চেইন একীকরণকে শক্তিশালী করে আসছে। আন্তর্জাতিক পরিসর, ভবিষ্যৎমুখী কর্মসূচি এবং শক্তিশালী নেটওয়ার্কিং সুযোগ নিয়ে ইন্টেক্স বাংলাদেশ ২০২৬ বাংলাদেশের পোশাক শিল্প ও বৈশ্বিক টেক্সটাইল সাপ্লাই চেইনের নির্ধারিত মিলনস্থল হয়ে উঠতে প্রস্তুত।
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPreJune2026Bn(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="Pre Event Press Release"
                  date="Date: May 07, 2026"
                  headline="Intex Bangladesh 2026 to showcase global textile sourcing solutions in Dhaka"
                >
                  <p>
                    Intex Bangladesh 2026, the Bangladesh edition of the Intex South Asia textile sourcing series, is set to return to Dhaka with wider international participation and a stronger focus on sustainable and innovative sourcing solutions. The exhibition will be held on 18-19-20 June 2026, at the International Convention City Bashundhara (ICCB). The Intex South Asia series has completed 17 editions across Bangladesh, Sri Lanka, and India over the past 11 years.
                  </p>
                  <p>
                    The event aims to connect global textile suppliers with Bangladesh&rsquo;s apparel and textile manufacturers, supporting the country&rsquo;s growing role in global apparel production. This year&rsquo;s edition is expected to attract exhibitors and industry stakeholders from countries including India, China, Thailand, Hong Kong, Taiwan, Uzbekistan, the United Kingdom, Germany, South Korea, Indonesia, and Pakistan.
                  </p>

                  {!bdPreMay2026En && (
                    <ToggleBtn expanded={false} onClick={() => setBdPreMay2026En(true)} />
                  )}

                  {bdPreMay2026En && (
                    <div className="space-y-4">
                      <p>
                        A major highlight of the exhibition will be the participation of more than 100 Indian companies, supported by leading textile export promotion councils such as The Cotton Textiles Export Promotion Council (TEXPROCIL), Powerloom Development &amp; Export Promotion Council (PDEXCIL), Manmade &amp; Technical Textiles Export Promotion Council (MATEXIL), and Federation of Indian Export Organisations (FIEO). The exhibitors will showcase fibres, yarns, fabrics, and value-added textile products.
                      </p>
                      <p>
                        The event will also introduce &lsquo;InDyChem,&rsquo; a dedicated pavilion for dyes, chemicals, and finishing solutions, organised in collaboration with the Basic Chemicals, Cosmetics &amp; Dyes Export Promotion Council (CHEMEXCIL). The pavilion will focus on sustainable and high-performance chemical innovations to improve efficiency and support responsible manufacturing practices.
                      </p>
                      <QuoteBlock
                        quote="“The Intex South Asia Show, Dhaka, organized by Worldex India, marks another important milestone in regional textile collaboration. TEXPROCIL has enjoyed a long-standing association with Worldex India for over a decade, consistently leading large delegations at Intex exhibitions across Bangladesh and Sri Lanka, with strong support from their team.”"
                        author="— Dr Siddhartha Rajagopal, Executive Director of Texprocil"
                        imageSrc="/assets/intex-bangladesh/img/dr-siddhartha.jpeg"
                        imageAlt="Dr Siddhartha Rajagopal"
                      />
                      <QuoteBlock
                        quote="“Bangladesh continues to stand at the forefront of global apparel manufacturing, and Intex has been proud to contribute to this growth journey by enabling meaningful sourcing connections and industry collaboration,”"
                        author="— Mrs Arti Bhagat, Executive Director of Worldex India"
                        imageSrc="/assets/intex-bangladesh/img/Arti-Bhagat.jpeg"
                        imageAlt="Mrs Arti Bhagat"
                      />
                      <p>
                        Besides the exhibition, the three-day event will feature business-to-business matchmaking sessions, interactive business forums, and participation from overseas delegations to encourage networking and commercial partnerships. The venue will be divided into four halls featuring international textile pavilions, India&rsquo;s textile council pavilions, the China pavilion, and premium fibres and yarns.
                      </p>
                      <p>
                        Intex Bangladesh 2026 is being supported by several industry associations and business chambers, including the Bangladesh Knitwear Manufacturers and Exporters Association (BKMEA), Bangladesh-German Chamber of Commerce &amp; Industry (BGCCI), U.S.-Bangladesh Chamber of Commerce &amp; Industry (USBCCI), Confederation of Indian Textile Industry (CITI), and Tirupur Exporters&apos; Association (TEA), among others.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPreMay2026En(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="সংবাদ বিজ্ঞপ্তি"
                  date="তারিখ: ৯ মে ২০২৬"
                  headline="ঢাকায় টেক্সটাইল সোর্সিং সমাধান নিয়ে অনুষ্ঠিত হবে ইনটেক্স বাংলাদেশ ২০২৬"
                >
                  <p>
                    ঢাকায় আবারও অনুষ্ঠিত হতে যাচ্ছে ‘ইনটেক্স সাউথ এশিয়ার’ টেক্সটাইল সোর্সিং সিরিজের বাংলাদেশ সংস্করণ ‘ইনটেক্স বাংলাদেশ ২০২৬। আয়োজনে অংশগ্রহণ করবেন বৈশ্বিক বিভিন্ন প্রতিষ্ঠানের প্রতিনিধিগণ এবং গুরুত্বারোপ করা হবে টেকসই ও উদ্ভাবনী সোর্সিং সমাধানের ওপর। আগামী ১৮ থেকে ২০ জুন ইন্টারন্যাশনাল কনভেনশন সিটি বসুন্ধরায় (আইসিসিবি) প্রদর্শনী অনুষ্ঠিত হবে। উল্লেখ্য, গত ১১ বছরে বাংলাদেশ, শ্রীলঙ্কা ও ভারতে ইনটেক্স সাউথ এশিয়া সিরিজের ১৭টি প্রদর্শনী অনুষ্ঠিত হয়েছে।
                  </p>
                  <p>
                    এবারের প্রদর্শনী বৈশ্বিক টেক্সটাইল সরবরাহকারী প্রতিষ্ঠানগুলোর সাথে বাংলাদেশের পোশাক ও টেক্সটাইল প্রস্তুতকারকদের মধ্যে যোগাযোগ তৈরিতে গুরুত্বপূর্ণ ভূমিকা রাখবে বলে প্রত্যাশা করা হচ্ছে। একইসাথে, এ আয়োজন বৈশ্বিক পোশাক উৎপাদনে বাংলাদেশের অবস্থানকে আরও শক্তিশালী করতে সহায়তা করবে। এবারের প্রদর্শনীতে ভারত, চীন, থাইল্যান্ড, হংকং, তাইওয়ান, উজবেকিস্তান, যুক্তরাজ্য, জার্মানি, দক্ষিণ কোরিয়া, ইন্দোনেশিয়া ও পাকিস্তানসহ বিভিন্ন দেশের সংশ্লিষ্ট খাতের অগ্রণী প্রতিষ্ঠান ও খাতসংশ্লিষ্ট প্রতিনিধিরা অংশগ্রহণ করবেন।
                  </p>

                  {!bdPreMay2026Bn && (
                    <ToggleBtn expanded={false} onClick={() => setBdPreMay2026Bn(true)} />
                  )}

                  {bdPreMay2026Bn && (
                    <div className="space-y-4">
                      <p>
                        ভারতের শীর্ষ টেক্সটাইল রপ্তানি উন্নয়ন সংস্থা দ্য কটন টেক্সটাইলস এক্সপোর্ট প্রোমোশন কাউন্সিল (টেক্সপ্রসিল), পাওয়ারলুম ডেভেলপমেন্ট অ্যান্ড এক্সপোর্ট প্রোমোশন কাউন্সিল (পেডেক্সিল), ম্যানমেড অ্যান্ড টেকনিক্যাল টেক্সটাইলস এক্সপোর্ট প্রোমোশন কাউন্সিল (ম্যাটেক্সিল) এবং ফেডারেশন অব ইন্ডিয়ান এক্সপোর্ট অর্গানাইজেশনসের (এফআইইও) সহায়তায় প্রদর্শনীতে অংশ নিবে ভারতের শতাধিক প্রতিষ্ঠান। অংশগ্রহণকারী প্রতিষ্ঠানগুলো ফাইবার, সুতা, কাপড় ও মূল্য সংযোজিত টেক্সটাইল পণ্য প্রদর্শন করবে।
                      </p>
                      <p>
                        বেসিক কেমিক্যালস ও কসমেটিকস অ্যান্ড ডাইজ এক্সপোর্ট প্রোমোশন কাউন্সিলের (কেমেক্সসিল) সহযোগিতায় এবারের আয়োজনে ‘ইনডাইকেম’ নামে ডাই, কেমিক্যাল ও ফিনিশিং সল্যুশনের জন্য বিশেষ প্যাভিলিয়নও থাকছে। এ প্যাভিলিয়নে দক্ষতা বৃদ্ধি ও দায়িত্বশীল উৎপাদন ব্যবস্থাকে সহায়তা করতে টেকসই ও উচ্চক্ষমতাসম্পন্ন রাসায়নিক উদ্ভাবন সবার সামনে তুলে ধরা হবে।
                      </p>
                      <QuoteBlock
                        quote="“ওয়ার্ল্ডেক্স ইন্ডিয়া আয়োজিত ঢাকায় অনুষ্ঠাতব্য ইনটেক্স সাউথ এশিয়া শো আঞ্চলিক টেক্সটাইলের ক্ষেত্রে অংশীদারিত্বের আরেকটি গুরুত্বপূর্ণ মাইলফলক। এক দশকেরও বেশি সময় ধরে টেক্সপ্রসিল ও ওয়ার্ল্ডেক্স ইন্ডিয়ার মধ্যে ঘনিষ্ঠ সম্পর্ক রয়েছে। বাংলাদেশ ও শ্রীলঙ্কায় আয়োজিত ইনটেক্স প্রদর্শনীতে আমরা নিয়মিত বড় প্রতিনিধিদল নিয়ে অংশগ্রহণ করেছি।”"
                        author="— টেক্সপ্রসিলের নির্বাহী পরিচালক ড. সিদ্ধার্থ রাজাগোপাল বলেন"
                        imageSrc="/assets/intex-bangladesh/img/dr-siddhartha.jpeg"
                        imageAlt="ড. সিদ্ধার্থ রাজাগোপাল"
                      />
                      <QuoteBlock
                        quote="“বিশ্বের পোশাক উৎপাদন খাতে বাংলাদেশ এখন অন্যতম শীর্ষ অবস্থানে রয়েছে। সোর্সিং এর ক্ষেত্রে যোগাযোগ এবং শিল্পখাতে সহযোগিতা বাড়ানোর মাধ্যমে এই অগ্রযাত্রায় অবদান রাখতে পেরে ইনটেক্স গর্বিত।”"
                        author="— ওয়ার্ল্ডেক্স ইন্ডিয়ার নির্বাহী পরিচালক আরতি ভগত বলেন"
                        imageSrc="/assets/intex-bangladesh/img/Arti-Bhagat.jpeg"
                        imageAlt="আরতি ভগত"
                      />
                      <p>
                        তিন দিনের এ আয়োজনে প্রদর্শনীর পাশাপাশি বিজনেস-টু-বিজনেস ম্যাচমেকিং সেশন, ইন্টারঅ্যাকটিভ বিজনেস ফোরাম এবং বিদেশি প্রতিনিধিদলের অংশগ্রহণ থাকবে। বাণিজ্যিক অংশীদারিত্ব ও নেটওয়ার্কিং জোরদার করতেই এসব আয়োজন করা হচ্ছে। আয়োজনের পুরো ভেন্যু চারটি হলে ভাগ করা হবে। সেখানে আন্তর্জাতিক টেক্সটাইল প্যাভিলিয়ন, ভারতের টেক্সটাইল কাউন্সিল প্যাভিলিয়ন, চায়না প্যাভিলিয়ন এবং প্রিমিয়াম ফাইবার ও সুতা প্রদর্শিত হবে।
                      </p>
                      <p>
                        বাংলাদেশ নিটওয়্যার ম্যানুফ্যাকচারার্স অ্যান্ড এক্সপোর্টার্স অ্যাসোসিয়েশন (বিকেএমইএ), বাংলাদেশ-জার্মান চেম্বার অব কমার্স অ্যান্ড ইন্ডাস্ট্রি (বিজিসিসিআই), ইউএস-বাংলাদেশ চেম্বার অব কমার্স অ্যান্ড ইন্ডাস্ট্রি (ইউএসবিসিসিআই), কনফেডারেশন অব ইন্ডিয়ান টেক্সটাইল ইন্ডাস্ট্রি (সিআইটিআই) এবং তিরুপুর এক্সপোর্টার্স অ্যাসোসিয়েশনসহ (টিইএ) বিভিন্ন শিল্পসংগঠন ও ব্যবসায়িক চেম্বারও এ আয়োজনে সহযোগিতা প্রদান করছে।
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPreMay2026Bn(false)} />
                    </div>
                  )}
                </ReleaseCard>
              </div>
            )}

            {/* ==================== BANGLADESH - 2025 ==================== */}
            {selectedCountry === 'Bangladesh' && selectedYear === '2025' && (
              <div className="space-y-8">
                <ReleaseCard
                  badge="Pre Event Press Release"
                  date="16 June, 2025"
                  headline="Intex Bangladesh 2025 to Strengthen Industry Partnerships and Expand Global Sourcing Access"
                >
                  <p>
                    [Dhaka, Bangladesh, 16 June, 2025] As the garments sector of Bangladesh continues to move towards higher value products and more global integration, Intex Bangladesh returns to Dhaka this June with its renewed purpose and strong international backing. The three-day exhibition, scheduled for 25&ndash;27 June 2025 at the International Convention City Bashundhara (ICCB), is likely to feature Bangladesh&apos;s growing role and leadership in the global textile and apparel trade arena.
                  </p>
                  <p>
                    Organized by Worldex India Exhibition &amp; Promotion Pvt. Ltd., Intex is poised to stage a comeback in the form of the 16th edition as South Asia&apos;s most prestigious international textile sourcing fair with its foundation deeply rooted in Bangladesh. Over the last few years, the fair has played an instrumental role in driving the region&apos;s textile and apparel sector&mdash;serving as a meeting point of hundreds of exhibitors and thousands of genuine trade buyers. By facilitating high-value business deals, Intex continues to play a significant part in Bangladesh&apos;s export growth and industrialization.
                  </p>

                  {!bdPre2025 && (
                    <ToggleBtn expanded={false} onClick={() => setBdPre2025(true)} />
                  )}

                  {bdPre2025 && (
                    <div className="space-y-4">
                      <p>
                        With Bangladesh now recognised as the world&rsquo;s second-largest apparel exporter, the focus has steadily shifted from volume to value&mdash;emphasising sustainability, functionality, and product excellence. Intex Bangladesh 2025 is aligned with this transition, bringing together high-quality suppliers, manufacturers, and innovators from Asia and beyond who are ready to meet the evolving needs of Bangladesh&rsquo;s RMG sector. The show will host a diverse product portfolio from global sourcing hubs. Exhibitors from India will present cotton and blended fabrics, yarns, functional textiles, embroidery, laces, jacquards, digital prints, and sustainable fibres. From China, trade visitors and buyers can expect synthetic and technical fabrics, warp knits and embroidery fabrics, outerwear textiles, trims, and fashion accessories. South Korea will contribute seam tape, adhesive film and deco film for the garment industry. From Thailand and Japan, companies will showcase premium shirting and suiting fabrics, circular knits, innovative collagen 100% biodegradable fabrics and woven innovations. And most importantly, Bangladeshi companies will showcase performance fabrics, high quality yarns, chemicals, certifications &amp; compliance solutions and marketplace.
                      </p>
                      <p>
                        Intex Bangladesh 2025 positions itself as a strategic platform where sourcing meets strategy. It is tailored for professionals across design, merchandising, product development, and supply chain management, offering access to curated business interactions and market intelligence via Interactive Business Forum to be held alongside the exhibition. This edition will further support the country&apos;s move up the value chain with a focus on fashion-forward, eco-conscious, and innovation-led materials and practices.
                      </p>
                      <p>
                        Endorsed by some of the most influential industry and bilateral organisations, the 2025 edition enjoys the support of the Bangladesh Garment Manufacturers &amp; Exporters Association (BGMEA), Bangladesh Knitwear Manufacturers &amp; Exporters Association (BKMEA), Bangladesh-German Chamber of Commerce &amp; Industry (BGCCI), US-Bangladesh Chamber of Commerce &amp; Industry (USBCCI), Latin America Bangladesh Chamber of Commerce &amp; Industry (LABCCI), Korea-Bangladesh Chamber of Commerce &amp; Industry (KBCCI), India-Bangladesh Chamber of Commerce &amp; Industry (IBCCI), and EuroCham Bangladesh, among others. These partnerships reinforce Intex&rsquo;s role as a bridge between Bangladesh and the global textile economy, cultivating long-term sourcing relationships and collaborative growth.
                      </p>
                      <p>
                        At the core of Intex&rsquo;s growing impact is a vision that supports Bangladesh&rsquo;s rise not merely as a supplier but as a strategic manufacturing and innovation partner. &ldquo;Our focus with Intex Bangladesh is to empower the industry with access to high-quality suppliers, diverse product innovations, and long-term collaborations. This platform has grown into a trusted space where Bangladesh can confidently engage with the global market, not just as a supplier &mdash; but as a strategic partner,&rdquo; said Ms. Arti Bhagat, Executive Director of Worldex India.
                      </p>
                      <p>
                        As Bangladesh continues to elevate its export capabilities and adopt forward-looking sourcing practices, Intex Bangladesh 2025 offers the right environment to unlock new opportunities, foster regional and global partnerships, and support the country&rsquo;s ambitions in the global apparel industry.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPre2025(false)} />
                    </div>
                  )}
                </ReleaseCard>

                <ReleaseCard
                  badge="Post Event Press Release"
                  headline="16th Intex: A Resounding Success for the Textile & Apparel Industry of Bangladesh"
                >
                  <p>
                    The 16th edition of Intex was held from 25 to 27 June 2025 at the International Convention City Bashundhara (ICCB), Dhaka, Bangladesh concluded on a high note, marking yet another successful chapter in South Asia&rsquo;s premier international textile sourcing platform.
                  </p>
                  <p>
                    The Grand Opening Ceremony on 25th June welcomed esteemed dignitaries, trade associations, bilateral chambers, and international exhibitors in a celebration of Bangladesh&rsquo;s dynamic and evolving textile and apparel sector. The event began with a welcome speech by Ms. Arti Bhagat, Executive Director, Worldex India. The ceremony was inaugurated by Mr. Mahbubur Rahman, Secretary, Ministry of Commerce, as Chief Guest, along with Mr. Md. Anwar Hossain, Vice-Chairman, EPB, as Guest of Honour. Also addressing the gathering were Mr. Amal Poddar, Sr. Vice President, BKMEA; Mr. Faisal Samad, Sr. Vice President, BGMEA; Mr. A.K.M. Saifur Rahman, Vice President, BGBA; and Mr. Murali Balkrishna, Joint Director, TEXPROCIL. The inauguration was also attended by the presidents of key bilateral bodies &mdash; LABCCI, KBCCI, BGCCI, and USBCCI, and concluded with felicitation, group photography, ribbon cutting, a VIP tour of the exhibition, and closing remarks by Mr. Rajesh Bhagat, Chairman &amp; MD, Worldex India.
                  </p>

                  {!bdPost2025 && (
                    <ToggleBtn expanded={false} onClick={() => setBdPost2025(true)} />
                  )}

                  {bdPost2025 && (
                    <div className="space-y-4">
                      <p>
                        This year&rsquo;s exhibition brought together exhibitors from 10+ countries, including India, China, South Korea, Thailand, Japan, Germany and Bangladesh, showcasing a rich array of textile innovations &mdash; from sustainable yarns, performance fabrics, trims and accessories, to denim, knits and digital prints. The strong participation from Bangladesh-based companies further underscored the country&rsquo;s growing confidence as a global sourcing hub. Intex Bangladesh 2025 attracted 6,890 trade buyers and visitors, with delegations and sourcing representatives from 22+ countries, such as Canada, France, Germany, India, Indonesia, Italy, Japan, Korea, China, Bahrain, Malaysia, Mexico, Netherlands, Poland, Saudi Arabia, Spain, Sri Lanka, Sweden, Turkey, the UK, the UAE, the USA, and Uzbekistan. The show facilitated hundreds of highlevel meetings and curated buyer-seller interactions, helping create long-term, strategic sourcing partnerships across borders.
                      </p>
                      <QuoteBlock
                        quote="“Intex Bangladesh plays a pivotal role in advancing the country’s leading export sector — textiles and garments — by bringing together global buyers, suppliers, and raw material providers under one roof. With its consistent commitment across 16 successful editions, the show has become an invaluable platform supporting export diversification and enhancing Bangladesh’s presence in the global marketplace. Initiatives like Intex are essential in deepening and expanding our nation’s export potential.”"
                        author="— Mr. Mahbubur Rahman, Secretary, Ministry of Commerce, Government of Bangladesh"
                      />
                      <p>
                        The knowledge-sharing platform of the show &mdash; the Interactive Business Forum (IBF) &mdash; hosted two impactful sessions. On Day 1 (26th June), the panel on &ldquo;AI &amp; Adaptability of Technology: Reinventing the Fabric of Tomorrow&rdquo; explored how AI is transforming the textile value chain &mdash; from design and prototyping to demand forecasting, sustainability, and smart manufacturing. The panel featured Mr. Minhazul Hoque (BKMEA), Mr. Abrar Hossain Sayem (BAYLA), Mr. Ahsan Mahmood (Nordic Sourcing), Ms. Aur&eacute;lie Rob (Otto International), and Mr. Md. Mahbubur Rahman (R&amp;G 3rd Eye), moderated by Mr. Mohammad Monower Hossain (TEAM Group). The session emphasized industry-wide collaboration for AI adoption, resilience, and traceability.
                      </p>
                      <p>
                        On Day 2 (27th June), the session &ldquo;Tariffs &amp; Industry Outlook: Unlocking the Risks &amp; Opportunities&rdquo; addressed rising tariff challenges, shifting trade dynamics, and strategic responses for Bangladesh&rsquo;s RMG sector. The panel included Mr. Mohammed Sohel (BGMEA), Mr. AKM Saifur Rahman Farhad (BGBA), Mr. Mohammad Sohel Sadat (Shin Shin Group), Mr. Md Jasim Uddin (Texture BD / BAYLA), and Mr. Masud Kabir (Motex Fashion), moderated by Mr. Azam Saiful (TJS Consultants). The discussion stressed the need for export diversification, policy alignment, and smarter strategies to maintain global competitiveness.
                      </p>
                      <p>
                        Throughout the three-day event, Intex Bangladesh emerged not only as a sourcing platform but as a strategic enabler of industry transformation. From connecting global suppliers with local manufacturers to fostering dialogue on AI, sustainability, and trade dynamics, the show served as a vital bridge between vision and action.
                      </p>
                      <p>
                        As the curtains fall on yet another powerful edition of Intex in Bangladesh, we extend our heartfelt thanks to all the dignitaries, partners, chambers, exhibitors, buyers, media, and participants who made this event a resounding success. Intex Bangladesh continues to fuel the region&rsquo;s textile growth story, and we look forward to welcoming the industry back in June 2026 with even more innovation, collaboration, and global ambition.
                      </p>
                      <ToggleBtn expanded={true} onClick={() => setBdPost2025(false)} />
                    </div>
                  )}
                </ReleaseCard>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};

export default PressReleasePage;
