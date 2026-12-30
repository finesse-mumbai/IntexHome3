import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Quote } from 'lucide-react';

type RegionTab = 'Bangladesh' | 'Sri Lanka';

interface VipTestimonial {
  img: string;
  name: string;
  designation: string;
  para: string;
}

const REGION_VIDEO: Record<
  RegionTab,
  { url: string; title: string; poster: string; subtitle: string }
> = {
  Bangladesh: {
    url: 'https://www.youtube.com/embed/KmkzgC3-KAQ',
    title: 'Intex Bangladesh — What People Are Saying',
    poster: '/assets/bangladesh.png',
    subtitle: 'Official Voices & Highlights · Dhaka',
  },
  'Sri Lanka': {
    url: 'https://www.youtube.com/embed/9JRq9Ur4a-E',
    title: 'Intex Sri Lanka — What People Are Saying',
    poster: '/assets/sri lanka.jpg.jpeg',
    subtitle: 'Official Voices & Highlights · Colombo',
  },
};

const TESTIMONIALS_BY_REGION: Record<RegionTab, VipTestimonial[]> = {
  Bangladesh: [
    {
      img: '/assets/intex-bangladesh/img/testinomial/Mahabub-3rd-Eye.jpg',
      name: 'Mr. Mahbubur Rahman',
      designation: 'Secretary, Ministry of Commerce, Bangladesh',
      para: 'Intex Bangladesh plays a vital role in promoting the country’s leading export sector, textiles and garments by bringing together international buyers, suppliers, and raw material providers under one roof. With its long-standing commitment over 16 editions, Intex actively supports export diversification and strengthens Bangladesh’s position in the global market. Such initiatives are instrumental in deepening and expanding the country’s export potential.',
    },
    {
      img: '/assets/intex-bangladesh/img/testinomial/Md-Anwar-Hossain.png',
      name: 'Md. Anwar Hossain',
      designation: 'Vice-Chairman & CEO, Export Promotion Bureau (EPB)',
      para: 'It is a privilege to extend the support of the Export Promotion Bureau (EPB) to Intex Bangladesh 2025. Over the years, Intex Bangladesh has established itself as a significant platform for the textile and apparel sectors. It brings together industry stakeholders, builds partnerships, and creates opportunities to access new export markets. Events like this contribute meaningfully to the growth of value-added exports and help enhance the global competitiveness of our industries. I wish Intex Bangladesh 2025 a successful and impactful edition.',
    },
    {
      img: '/assets/intex-bangladesh/img/testinomial/Mohammad-Hatem.png',
      name: 'Mohammad Hatem',
      designation: 'President, Bangladesh Knitwear Manufacturers and Exporters Association (BKMEA)',
      para: 'The Intex Bangladesh 2025 exhibition will serve as a valuable platform by showcasing the latest fibers, fabrics, trims, and technologies. Therefore, this event will surely facilitate Bangladesh’s apparel industry in maintaining its position as a leading apparel exporter through the exchange of knowledge, experience, and fostering of global partnerships in the arena of the global textile and apparel industry. I wish the grand success of Intex Bangladesh 2025.',
    },
    {
      img: '/assets/intex-bangladesh/img/testinomial/AKM-Saifur-Rahman-Forhad.png',
      name: 'AKM Saifur Rahman Farhad',
      designation: 'Vice President, Bangladesh Garment Buying House Association (BGBA)',
      para: 'I’m proud to share my thoughts on Intex, which has been making significant contributions to the industry year after year. It provides a valuable opportunity by bringing manufacturers and suppliers together under one roof, enabling buying house association members to source a wide variety of products from different countries. This platform is truly a great opportunity and plays an important role in contributing to our economy.',
    },
    {
      img: '/assets/intex-bangladesh/img/testinomial/USBCCI-Md-Liton-Ahmed-President.png',
      name: 'Md. Liton Ahmed',
      designation: 'President, US Bangladesh Chamber of Commerce & Industry (USBCCI)',
      para: 'Intex Bangladesh stands as a vital platform empowering global and local stakeholders in the textile and apparel industry—fostering innovation, sustainability, and cross-border collaboration that drive lasting economic impact.',
    },
    {
      img: '/assets/intex-bangladesh/img/testinomial/Shahab-Uddin-Khan-President-KBCCI.png',
      name: 'Shahab Uddin Khan',
      designation: 'President, Korea Bangladesh Chamber of Commerce and Industry (KBCCI)',
      para: 'INTEX Bangladesh plays a vital role in connecting global suppliers with our thriving textile and apparel sector. As Industry Partner, KBCCI is proud to support this premier platform fostering innovation, collaboration, and sustainable growth in South Asia’s textile landscape.',
    },
  ],
  'Sri Lanka': [
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/2026/sunil-haandunetti.jpg',
      name: 'Hon. Sunil Handunnetti',
      designation: 'Minister of Industry & Entrepreneurship Development, Sri Lanka',
      para: "Intex InMac Sri Lanka 2026 is far more than an exhibition. It is a catalyst for investment, technology transfer, industrial collaboration and enduring business partnerships. InMac showcases the innovations that are driving smarter, more sustainable and globally competitive manufacturing. Events such as InMac drive this transformation by connecting Sri Lanka with global technology providers and strengthening confidence in the region's manufacturing potential.",
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/2026/Yasas-Hewage.jpg',
      name: 'Mr. Yasas Hewage',
      designation: 'Chairman Industrial Development Board (IDB)',
      para: 'INTEX creates opportunities for Sri Lankan apparel exporters to source raw materials under one roof, strengthen business partnerships and create a positive platform for future business. It supports an industry recognised globally for ethical manufacturing, sustainability, innovation, quality and reliability.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/2026/GOPAL-IYER.png',
      name: 'Mr. Gopal Iyer',
      designation: 'Secretary General SLASA (Sri Lanka Apparel Sourcing Association)',
      para: 'Congratulations to INTEX and INMAC for bringing this show to Sri Lanka once again. INTEX is very important, especially in the current situation of global economic challenges, geopolitics and changing consumer behaviour. It is a great place to network, meet buyers and explore different fabrics, machinery and trims available locally and from various places. It is very important that we all participate. We welcome and thank Intex-InMac for coming to Sri Lanka, and it is great to have INTEX year after year.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/2026/felix-fernando.jpg',
      name: 'Mr. Felix Fernando',
      designation: 'Chairman Joint Apparel Association Forum',
      para: 'INTEX and INMAC are the prime platforms in Sri Lanka for the apparel industry, bringing together textiles, accessories, automation and machinery from countries including India, China, Pakistan, Taiwan and Korea. INTEX is the biggest platform in Sri Lanka created specifically for the apparel industry, offering Sri Lankan apparel manufacturers a great opportunity to explore new technologies, innovations and supply-chain solutions.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/2026/mangala.jpeg',
      name: 'Mr. Mangala Wijesinghe',
      designation: 'Chairman & Chief Executive Officer (Sri Lanka Export Development Board SLABA)',
      para: 'It is a great pleasure and privilege to address today’s opening of INTEX, one of South Asia’s premier international exhibitions for textiles, apparel and sourcing. INTEX provides an ideal opportunity for Sri Lankan apparel companies to strengthen business partnerships and create a positive platform for future business opportunities.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/Mr-K-Sakthivel.jpg',
      name: 'Sakthivel, Chairman,',
      designation: 'PDEXCIL',
      para: 'It has been happening for a decade and we love to be a part of it. Intex Sri Lanka 2025 has been a great success — we had 40+ delegates participate in the event, and they were really happy with the experience. We also take this event regularly in our calendar year, and I would like to request textile people, whoever wants to grow their business, to participate in Intex shows, grow their business, and take benefit of it.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/Sunil-hundetti.png',
      name: 'Hon. Sunil Handunnetti',
      designation: 'Minister of Industry and Entrepreneurship Development',
      para: 'Intex Sri Lanka has, over the past decade, grown into far more than just a sourcing exhibition, it is now a platform where ideas meet action, where Sri Lanka connects with the world, and where our apparel sector’s strengths are on full display. This year’s edition has shown how innovation, sustainability, and collaboration can redefine the future of manufacturing in our region. As we look ahead, the Ministry will continue to support initiatives like Intex that bring global buyers and local producers together, helping Sri Lanka maintain its position as the hub of textile sourcing in South Asia.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/Saifuddin.jpg',
      name: 'Saifuddin Jafferjee, Chairman,',
      designation: 'Joint Apparel Association Forum (JAAF)',
      para: 'Happy to be a part of Intex Sri Lanka 2025. Intex brings together exhibitors from many countries including China, Pakistan, Taiwan, and Indonesia, showcasing a wide range of products across apparel, supply chain, and machinery. This event offers a valuable platform for the industry to explore new sourcing opportunities, discover innovative sustainable products, and foster stronger, more competitive relationships that benefit the entire sector. Join us and explore what the world has to offer!',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/chaturanga.jpg',
      name: 'Hon. Chaturanga Abeysinghe,',
      designation: 'Deputy Minister of Industry and Entrepreneurship Development',
      para: 'We thank Worldex for bringing Intex Sri Lanka 2025 to Colombo for the 10th time. This event has grown into a leading regional platform, showcasing world-class suppliers of fabrics and machinery, along with innovations driving sustainability and productivity in the textile industry. The Government is fully committed to supporting Sri Lanka’s industry through global collaboration, and we are proud to host this event in our capital city.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/Yohan-Lawrence.jpg',
      name: 'Yohan Lawrence, Secretary General,',
      designation: 'Joint Apparel Association Forum (JAAF)',
      para: 'Intex is an excellent opportunity for the textile and apparel sector, with numerous visitors and exhibitors from around the world showcasing fabrics, raw materials, and machinery. The InMac show, held simultaneously, further enhances the experience — making it a complete platform for Sri Lanka’s apparel and textile industry.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/indonesia-ambassador.jpg',
      name: 'H.E. Dewi Gustina Tobing,',
      designation: 'Ambassador to Sri Lanka, Embassy of Indonesia in Colombo',
      para: 'I am delighted to have my delegation from the Indonesia Textile Association participating in Intex 2025 today. Intex offers an excellent opportunity for partnerships and collaboration with Sri Lankan companies as well as businesses from other countries. We are truly happy to be here.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/miyon-lee.jpg',
      name: 'H.E. Miyon Lee,',
      designation: 'Ambassador of the Republic of Korea to Sri Lanka',
      para: 'We are very excited to have Korean companies participating together under the Korean Pavilion, supported by the Korea Textile Trade Association. I hope this platform enables Korean companies to find strong partners to build and expand Korea–Sri Lanka textile operations and investments.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/AzminaKareem.jpeg',
      name: 'Azmina Kareem,',
      designation: 'President, SLASA',
      para: 'Intex has earned a reputation as a renowned platform bringing together the global supply base in one place. Even with the current global dynamics and changing tariffs across different retail regions, it offers an excellent opportunity for suppliers to meet diverse product requirements. Intex is truly a one-stop shop solution and presents a massive opportunity for Sri Lankan suppliers as well as the entire region.',
    },
    {
      img: '/assets/intex-srilanka/img/testimonials/vip/Raman-Dutta.jpeg',
      name: 'Raman Dutta,',
      designation: 'Founding member and a National General Secretary of Brands and Sourcing Leaders Association',
      para: 'It’s an amazing opportunity to visit Intex Sri Lanka. What brought me here is the global show – with participation from Chinese, South Asian companies, and excellent raw material sourcing opportunities. My association comprises the brand heads of leading international brands with offices in South Asia, as well as large-scale domestic brands from India and their buying offices. I have come with a delegation of brand heads, and we are excited to explore the exhibition and take this forward.',
    },
  ],
};

const WhatPeopleAreSaying: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<RegionTab>('Bangladesh');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const items = TESTIMONIALS_BY_REGION[activeRegion];
  const current = items[activeIndex] || items[0];
  const video = REGION_VIDEO[activeRegion];

  const handleRegionChange = (region: RegionTab) => {
    setActiveRegion(region);
    setActiveIndex(0);
    setIsPlayingVideo(false);
  };

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  return (
    <section
      id="what-people-are-saying"
      className="bg-archive-cream py-14 md:py-16 border-t border-archive-charcoal/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header + Country Switcher — Architectural Chapter Header */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2.5px] rounded-full bg-archive-clay" />
                <span className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-archive-clay">
                  Dignitaries &amp; Industry Leaders
                </span>
              </div>
              <h2 className="font-sora text-[28px] sm:text-[40px] md:text-[50px] font-bold tracking-tight leading-[1.08] text-archive-charcoal">
                What People Are{' '}
                <span className="text-archive-clay">Saying</span>
              </h2>
            </div>

            <div className="flex items-center gap-1.5 bg-white/75 p-1.5 rounded-2xl border border-archive-charcoal/10 self-start md:self-auto">
              {(['Bangladesh', 'Sri Lanka'] as RegionTab[]).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => handleRegionChange(region)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-black tracking-wider transition-all ${activeRegion === region
                    ? 'bg-archive-charcoal text-white'
                    : 'text-archive-charcoal/65 hover:text-archive-charcoal hover:bg-black/5'
                    }`}
                >
                  Intex {region}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full h-px bg-archive-charcoal/15">
            <span className="absolute left-0 top-0 h-[3px] w-20 rounded-full bg-archive-clay -translate-y-[1px]" />
          </div>
        </div>

        {/* 2-Column Split: Video + VIP Testimonial Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Left: Official Show Video with Crisp HD Cover Poster */}
          <div className="bg-archive-charcoal rounded-3xl p-3 sm:p-4 border border-archive-charcoal/15 flex flex-col justify-center">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black group">
              {isPlayingVideo ? (
                <iframe
                  key={video.url}
                  src={`${video.url}?autoplay=1&rel=0&modestbranding=1`}
                  title={video.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label={`Play ${video.title}`}
                  className="relative w-full h-full block text-left focus:outline-none"
                >
                  <img
                    src={video.poster}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  {/* Sleek Editorial Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 group-hover:from-black/70 transition-colors duration-300" />

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-archive-clay group-hover:bg-white text-white group-hover:text-archive-charcoal flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-2xl">
                      <Play size={28} className="ml-1 fill-current" />
                    </div>
                  </div>

                  {/* Bottom Title Strip */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="space-y-1">
                      <span className="inline-block text-sm font-black tracking-wider text-archive-clay">
                        {video.subtitle}
                      </span>
                      <p className="text-sm sm:text-base font-black tracking-wide text-white">
                        Intex {activeRegion} Testimonial Film
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-sm font-black tracking-wider text-white">
                      Watch Video
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right: VIP Testimonial Slider Card */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="bg-white rounded-3xl border border-archive-charcoal/10 p-7 sm:p-10 flex flex-col justify-between gap-6 relative overflow-hidden min-h-[380px]"
          >
            {/* Subtle Quote Watermark */}
            <Quote
              size={84}
              className="absolute top-6 right-7 text-archive-clay/10 pointer-events-none"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeRegion}-${activeIndex}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 relative z-10 flex-1 flex flex-col justify-center"
              >
                {/* Author Header */}
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-archive-clay/35 bg-archive-cream/40 shrink-0">
                    <img
                      src={current.img}
                      alt={current.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-black text-archive-charcoal leading-snug">
                      {current.name}
                    </h3>
                    <p className="text-sm font-bold text-archive-clay leading-snug">
                      {current.designation}
                    </p>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base leading-[1.8] text-archive-charcoal/85 text-justify">
                  &ldquo;{current.para}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="relative z-10 pt-5 border-t border-archive-charcoal/10 flex items-center justify-between gap-4">
              {/* Progress Indicator Dots */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex
                      ? 'w-7 bg-archive-clay'
                      : 'w-2 bg-archive-charcoal/20 hover:bg-archive-charcoal/40'
                      }`}
                  />
                ))}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-xl border border-archive-charcoal/15 bg-archive-cream/40 hover:bg-archive-charcoal hover:text-white text-archive-charcoal flex items-center justify-center transition-all"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-xl bg-archive-clay hover:bg-archive-charcoal text-white flex items-center justify-center transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatPeopleAreSaying;
