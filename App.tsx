import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Schedule from './components/Schedule';
import ExhibitorProfile from './components/ExhibitorProfile';
import Testimonials from './components/Testimonials';
import WhatPeopleAreSaying from './components/WhatPeopleAreSaying';
import Resources from './components/Resources';
import Partners from './components/Partners';
import SocialFeed from './components/SocialFeed';
import VideoShowcase from './components/VideoShowcase';
import VideoTestimonials from './components/VideoTestimonials';
import HomeBlogs from './components/HomeBlogs';
import Footer from './components/Footer';
import { APPLICATION_FORM_PDF } from './constants/applicationForm';

// Code-split inner pages so initial Home load stays fast and lightweight
const Home2Page = lazy(() => import('./components/Home2Page'));
const FaqPage = lazy(() => import('./components/FaqPage'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage'));
const ShowProfilePage = lazy(() => import('./components/ShowProfilePage'));
const OrganiserPage = lazy(() => import('./components/OrganiserPage'));
const WhyIntexPage = lazy(() => import('./components/WhyIntexPage'));
const PromotionActivitiesPage = lazy(() => import('./components/PromotionActivitiesPage'));
const PromotionsPage = lazy(() => import('./components/PromotionsPage'));
const ExhibitorProfilePage = lazy(() => import('./components/ExhibitorProfilePage'));
const FeaturedExhibitorsPage = lazy(() => import('./components/FeaturedExhibitorsPage'));
const ExhibitorsTestimonialPage = lazy(() => import('./components/ExhibitorsTestimonialPage'));
const HotelsTravelPage = lazy(() => import('./components/HotelsTravelPage'));
const BuyerProfilePage = lazy(() => import('./components/BuyerProfilePage'));
const BuyersTestimonialPage = lazy(() => import('./components/BuyersTestimonialPage'));
const ExhibitorListPage = lazy(() => import('./components/ExhibitorListPage'));
const NewsletterPage = lazy(() => import('./components/NewsletterPage'));
const PressReleasePage = lazy(() => import('./components/PressReleasePage'));
const MediaCoveragePage = lazy(() => import('./components/MediaCoveragePage'));
const MediaPartnerPage = lazy(() => import('./components/MediaPartnerPage'));
const MediaRegistrationPage = lazy(() => import('./components/MediaRegistrationPage'));
const EnquiryFormPage = lazy(() => import('./components/EnquiryFormPage'));
const IndustryPartnersPage = lazy(() => import('./components/IndustryPartnersPage'));
const InfoKitPage = lazy(() => import('./components/InfoKitPage'));
const ShowBrochurePage = lazy(() => import('./components/ShowBrochurePage'));
const FactsheetPage = lazy(() => import('./components/FactsheetPage'));
const BrandingOpportunitiesPage = lazy(() => import('./components/BrandingOpportunitiesPage'));
const MediaCoverageReportPage = lazy(() => import('./components/MediaCoverageReportPage'));
const PostShowReportPage = lazy(() => import('./components/PostShowReportPage'));
const PostShowVideoPage = lazy(() => import('./components/PostShowVideoPage'));
const PhotoGalleryPage = lazy(() => import('./components/PhotoGalleryPage'));
const IntexTimesPage = lazy(() => import('./components/IntexTimesPage'));
const TestimonialPlaybackPage = lazy(() => import('./components/TestimonialPlaybackPage'));
const IBFDetailsPage = lazy(() => import('./components/IBFDetailsPage'));
const IBFSeminarSeriesPage = lazy(() => import('./components/IBFSeminarSeriesPage'));
const BlogsPage = lazy(() => import('./components/BlogsPage'));
const BlogBeyond5BillionPage = lazy(() => import('./components/blogs/BlogBeyond5BillionPage'));
const BlogCottonToMmfPage = lazy(() => import('./components/blogs/BlogCottonToMmfPage'));
const BlogGlobalBuyersShiftPage = lazy(() => import('./components/blogs/BlogGlobalBuyersShiftPage'));
const BlogGlobalCottonDemandSurgePage = lazy(() => import('./components/blogs/BlogGlobalCottonDemandSurgePage'));
const BlogGlobalSupplyChainSriLankaPage = lazy(() => import('./components/blogs/BlogGlobalSupplyChainSriLankaPage'));
const BlogIBFPage = lazy(() => import('./components/blogs/BlogIBFPage'));
const BlogIntexGatewayPage = lazy(() => import('./components/blogs/BlogIntexGatewayPage'));
const BlogIntexInmacDualPowerhousesPage = lazy(() => import('./components/blogs/BlogIntexInmacDualPowerhousesPage'));
const BlogIntexInmacSourcingManufacturingPage = lazy(() => import('./components/blogs/BlogIntexInmacSourcingManufacturingPage'));
const BlogLinkdinNewsletterPage = lazy(() => import('./components/blogs/BlogLinkdinNewsletterPage'));
const BlogOpeningDayPage = lazy(() => import('./components/blogs/BlogOpeningDayPage'));
const BlogSouthAsiaExportsPage = lazy(() => import('./components/blogs/BlogSouthAsiaExportsPage'));
const BlogSustainableCottonPage = lazy(() => import('./components/blogs/BlogSustainableCottonPage'));
const BlogTextileGenesisPage = lazy(() => import('./components/blogs/BlogTextileGenesisPage'));
const BlogTop10GarmentManufacturersSriLankaPage = lazy(() => import('./components/blogs/BlogTop10GarmentManufacturersSriLankaPage'));
const BlogTopExportersPage = lazy(() => import('./components/blogs/BlogTopExportersPage'));
const BlogTopForeignBuyersPage = lazy(() => import('./components/blogs/BlogTopForeignBuyersPage'));
const BlogZaraHmSourcingPage = lazy(() => import('./components/blogs/BlogZaraHmSourcingPage'));
const EventDetailsPage = lazy(() => import('./components/EventDetailsPage'));
const IntexAseanPage = lazy(() => import('./components/IntexAseanPage'));
const VipOpeningCeremonyPage = lazy(() => import('./components/VipOpeningCeremonyPage'));
const B2BNetworkingPage = lazy(() => import('./components/B2BNetworkingPage'));
const BuyerRegistrationPage = lazy(() => import('./components/BuyerRegistrationPage'));

/** Old online-form URLs now send visitors to the PDF form. */
const ApplicationFormRedirect: React.FC = () => {
  useEffect(() => {
    window.location.replace(APPLICATION_FORM_PDF);
  }, []);
  return null;
};

import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

const App: React.FC = () => {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [isAboutVideoMuted, setIsAboutVideoMuted] = useState(true);
  const location = useLocation();
  const currentPath = (() => {
    if (location.hash && location.hash !== '#home' && location.hash !== '#' && location.hash !== '#about') {
      return location.hash;
    }
    return location.pathname === '/'
      ? (location.hash || '#home')
      : `#${location.pathname.replace(/^\/+/, '')}`;
  })();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  const renderContent = () => {
    if (currentPath === '#event/ex-id' || currentPath === '#intex-asean' || currentPath === '#asean' || currentPath === '#intex-indonesia') {
      return <IntexAseanPage />;
    }
    if (currentPath.startsWith('#event/')) {
      const eventId = currentPath.replace('#event/', '');
      return <EventDetailsPage eventId={eventId} />;
    }
    if (currentPath === '#home2') {
      return <Home2Page />;
    }
    if (currentPath === '#show-profile') {
      return <ShowProfilePage />;
    }
    if (currentPath === '#organiser') {
      return <OrganiserPage />;
    }
    if (currentPath === '#why-intex') {
      return <WhyIntexPage />;
    }
    if (currentPath === '#promotion-activities') {
      return <PromotionActivitiesPage />;
    }
    if (currentPath === '#exhibitor-profile') {
      return <ExhibitorProfilePage />;
    }
    if (currentPath === '#featured-exhibitors') {
      return <FeaturedExhibitorsPage />;
    }
    if (currentPath === '#exhibitors-testimonial') {
      return <ExhibitorsTestimonialPage />;
    }
    if (currentPath === '#hotels-travel') {
      return <HotelsTravelPage />;
    }
    if (currentPath === '#buyers-profile') {
      return <BuyerProfilePage />;
    }
    if (currentPath === '#buyers-testimonial') {
      return <BuyersTestimonialPage />;
    }
    if (
      currentPath === '#buyer-registration' ||
      currentPath.startsWith('#buyer-registration') ||
      currentPath === '#buyer-reg' ||
      currentPath.startsWith('#buyer_reg') ||
      currentPath === '#buyer-registration-indonesia' ||
      currentPath.startsWith('#buyer-registration-indonesia') ||
      currentPath === '#indonesia-buyer-registration' ||
      currentPath.startsWith('#indonesia-buyer-registration') ||
      currentPath === '#intex-indonesia/buyer-registration'
    ) {
      return <BuyerRegistrationPage />;
    }
    if (currentPath === '#exhibitor-list') {
      return <ExhibitorListPage />;
    }
    if (currentPath === '#newsletters') {
      return <NewsletterPage />;
    }
    if (currentPath === '#press-release') {
      return <PressReleasePage />;
    }
    if (currentPath === '#media-coverage') {
      return <MediaCoveragePage />;
    }
    if (currentPath === '#media-partners') {
      return <MediaPartnerPage />;
    }
    if (currentPath === '#media-registration') {
      return <MediaRegistrationPage />;
    }
    if (
      currentPath === '#booth-application' ||
      currentPath.startsWith('#booth-application') ||
      currentPath === '#exhibitor-application' ||
      currentPath.startsWith('#exhibitor-application') ||
      currentPath === '#space-application' ||
      currentPath === '#online-booth-application' ||
      currentPath === '#application-form' ||
      currentPath === '#exhibitor-space-application'
    ) {
      return <ApplicationFormRedirect />;
    }
    if (
      currentPath.startsWith('#enquiry-form') ||
      currentPath.startsWith('#booth-booking-enquiry') ||
      currentPath.startsWith('#enquiry')
    ) {
      return <EnquiryFormPage />;
    }
    if (currentPath === '#industry-partners') {
      return <IndustryPartnersPage />;
    }
    if (currentPath === '#info-kit') {
      return <InfoKitPage />;
    }
    if (currentPath === '#show-brochure' || currentPath === '#brochure') {
      return <ShowBrochurePage />;
    }
    if (currentPath === '#factsheet') {
      return <FactsheetPage />;
    }
    if (currentPath === '#branding-opportunities' || currentPath === '#branding_opportunity') {
      return <BrandingOpportunitiesPage />;
    }
    if (currentPath === '#promotions') {
      return <PromotionsPage />;
    }
    if (currentPath === '#privacy-policy') {
      return <PrivacyPolicyPage />;
    }
    if (currentPath === '#media-coverage-report') {
      return <MediaCoverageReportPage />;
    }
    if (currentPath === '#post-show-reports') {
      return <PostShowReportPage />;
    }
    if (currentPath === '#post-show-video') {
      return <PostShowVideoPage />;
    }
    if (currentPath === '#photo-gallery') {
      return <PhotoGalleryPage />;
    }
    if (currentPath === '#intex-times') {
      return <IntexTimesPage />;
    }
    if (currentPath === '#testimonial-playback') {
      return <TestimonialPlaybackPage />;
    }
    if (currentPath === '#faq') {
      return <FaqPage />;
    }
    if (currentPath === '#ibf-details') {
      return <IBFDetailsPage />;
    }
    if (currentPath === '#ibf-seminar-series') {
      return <IBFSeminarSeriesPage />;
    }
    if (currentPath === '#vip-opening-ceremony' || currentPath === '#vip_opening_caremoney' || currentPath === '#vip-opening') {
      return <VipOpeningCeremonyPage />;
    }
    if (currentPath === '#b2b-meetings-networking' || currentPath === '#b2b-networking' || currentPath === '#b2b-meetings') {
      return <B2BNetworkingPage />;
    }
    if (currentPath === '#blogs') {
      return <BlogsPage />;
    }
    if (currentPath === '#blogs/beyond-the-5-billion-milestone') {
      return <BlogBeyond5BillionPage />;
    }
    if (currentPath === '#blogs/cotton-to-mmf') {
      return <BlogCottonToMmfPage />;
    }
    if (currentPath === '#blogs/global-buyers-shift') {
      return <BlogGlobalBuyersShiftPage />;
    }
    if (currentPath === '#blogs/Global-Cotton-Demand-Surge' || currentPath === '#blogs/global-cotton-demand-surge') {
      return <BlogGlobalCottonDemandSurgePage />;
    }
    if (currentPath === '#blogs/global-textile-supply-chain-meets-sri-lanka') {
      return <BlogGlobalSupplyChainSriLankaPage />;
    }
    if (currentPath === '#blogs/IBF' || currentPath === '#blogs/ibf') {
      return <BlogIBFPage />;
    }
    if (currentPath === '#blogs/intex-gateway') {
      return <BlogIntexGatewayPage />;
    }
    if (currentPath === '#blogs/intex-inmac-dual-powerhouses') {
      return <BlogIntexInmacDualPowerhousesPage />;
    }
    if (currentPath === '#blogs/intex-inmac-sourcing-meets-manufacturing') {
      return <BlogIntexInmacSourcingManufacturingPage />;
    }
    if (currentPath === '#blogs/linkdin-newletter' || currentPath === '#blogs/linkedin-newsletter') {
      return <BlogLinkdinNewsletterPage />;
    }
    if (currentPath === '#blogs/openingDay' || currentPath === '#blogs/opening-day') {
      return <BlogOpeningDayPage />;
    }
    if (currentPath === '#blogs/south-asia-exports') {
      return <BlogSouthAsiaExportsPage />;
    }
    if (currentPath === '#blogs/sustainable-cotton') {
      return <BlogSustainableCottonPage />;
    }
    if (currentPath === '#blogs/Textile-Genesis' || currentPath === '#blogs/textile-genesis') {
      return <BlogTextileGenesisPage />;
    }
    if (currentPath === '#blogs/top-10-garment-manufacturers-sri-lanka') {
      return <BlogTop10GarmentManufacturersSriLankaPage />;
    }
    if (currentPath === '#blogs/top-exporters') {
      return <BlogTopExportersPage />;
    }
    if (currentPath === '#blogs/top-foreign-buyers') {
      return <BlogTopForeignBuyersPage />;
    }
    if (currentPath === '#blogs/zara-hm-sourcing') {
      return <BlogZaraHmSourcingPage />;
    }

    return (
      <>
        <Hero />

        <section className="bg-archive-cream py-32 border-b border-archive-charcoal/10 overflow-hidden" id="about">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-2">
                <span className="text-[14px] font-black tracking-[0.2em] text-archive-clay">About Us</span>
                <h2 className="text-2xl md:text-4xl font-black tracking-tighter leading-[0.9] text-archive-charcoal">
                  Intex South Asia
                </h2>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-black leading-tight text-archive-charcoal">
                  The Premier International Textile Sourcing Shows of South Asia.
                </h3>
                <div className="space-y-4">
                  <p className="text-archive-charcoal text-[14px] leading-relaxed tracking-wide font-medium opacity-80 text-justify">
                    Since its inception in 2015, Intex has grown into South Asia’s most influential international B2B textile and apparel sourcing platform, with a strong footprint across Sri Lanka, Bangladesh, and India. Designed to connect global suppliers with serious buyers, Intex has consistently enabled high-value sourcing, strategic partnerships, and seamless cross-border trade across the region. Recognized as a trusted industry platform, Intex brings together textile manufacturers, garment producers, sourcing heads, retailers, and global brands under one roof. The show presents a comprehensive showcase of the textile value chain—from yarns, fabrics, denim, trims, and accessories to emerging segments such as MMF (man-made fibres), performance textiles, sportswear, knitwear, and sustainable materials, reflecting the evolving demands of the global market.
                  </p>
                  <AnimatePresence>
                    {isAboutExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="overflow-hidden space-y-4"
                      >
                        <p className="text-archive-charcoal text-[14px] leading-relaxed tracking-wide font-medium opacity-80 text-justify">
                          Over the years, Intex has facilitated thousands of successful B2B engagements, strengthening regional supply chains and supporting the consistent growth of the apparel and textile industry. With a focused approach to quality exhibitors, verified buyers, and meaningful networking, it has established itself as a preferred destination for sourcing and collaboration.
                        </p>
                        <p className="text-archive-charcoal text-[14px] leading-relaxed tracking-wide font-medium opacity-80 text-justify">
                          As South Asia continues to play a pivotal role in global textile manufacturing, Intex stands at the forefront—bridging markets, build trust, and shaping the future of textile and apparel sourcing.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <button
                    onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                    className="text-[14px] font-black tracking-wider text-archive-clay hover:underline block"
                  >
                    {isAboutExpanded ? 'Read Less' : 'Read Full'}
                  </button>
                </div>
                <Link to="/post-show-reports" className="inline-block px-10 py-5 bg-archive-clay text-archive-cream font-black text-[14px] tracking-wider hover:bg-archive-charcoal hover:text-archive-cream transition-all">
                  View Reports
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex pb-4 pr-0 sm:pr-4">
              <div className="relative w-full h-full min-h-[320px] lg:min-h-0 group">
                {/* Architectural Shadow-Grid Backdrop (Theme-Matched) */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-4 left-4 -right-4 -bottom-4 rounded-2xl border border-archive-charcoal/15 bg-archive-charcoal/[0.04] pointer-events-none transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(24,24,27,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.11) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* Subtle Clay Corner Accent */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-2.5 -left-2.5 w-12 h-12 rounded-tl-2xl border-t-2 border-l-2 border-archive-clay/80 pointer-events-none"
                />

                {/* Clean YouTube-Style Borderless Theater Video Container */}
                <div className="relative w-full h-full aspect-video lg:aspect-auto rounded-2xl overflow-hidden bg-black shadow-[0_28px_65px_-16px_rgba(24,24,27,0.34),0_10px_24px_-8px_rgba(242,116,53,0.14)] ring-1 ring-white/50">
                  <video
                    autoPlay
                    muted={isAboutVideoMuted}
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  >
                    <source src="/assets/website video intex  Copy 03.mp4" type="video/mp4" />
                  </video>

                  {/* YouTube-Inspired Bottom Gradient & Minimal Control Bar */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-2 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
                        <span className="w-2 h-2 rounded-full bg-archive-clay animate-pulse" />
                        <span className="text-[12px] font-semibold tracking-wide text-white/95">
                          Intex South Asia • Official Showreel
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsAboutVideoMuted((prev) => !prev)}
                        aria-label={isAboutVideoMuted ? 'Unmute video' : 'Mute video'}
                        title={isAboutVideoMuted ? 'Unmute video' : 'Mute video'}
                        className="w-9 h-9 rounded-full bg-black/50 hover:bg-archive-clay text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
                      >
                        {isAboutVideoMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                      </button>
                    </div>

                    {/* Crisp YouTube-Style Accent Progress Track */}
                    <div className="w-full h-[3px] rounded-full bg-white/25 overflow-hidden">
                      <div className="h-full w-2/5 rounded-full bg-archive-clay shadow-[0_0_10px_rgba(242,116,53,0.85)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Stats />

        <ExhibitorProfile />

        <Schedule />

        {/* 
        <BuyerProfile />
        */}

        <Testimonials />

        <WhatPeopleAreSaying />

        <VideoTestimonials />

        <VideoShowcase />

        {/* 
        <BuyerCategories />
        */}

        <Partners />

        <SocialFeed />

        <HomeBlogs />

        <Resources />
      </>
    );
  };

  const cleanPath = currentPath.split('?')[0];
  const isInsidePage = [
    '#show-profile',
    '#organiser',
    '#why-intex',
    '#promotion-activities',
    '#exhibitor-profile',
    '#featured-exhibitors',
    '#exhibitors-testimonial',
    '#hotels-travel',
    '#buyers-profile',
    '#buyers-testimonial',
    '#buyer-registration',
    '#buyer-registration-indonesia',
    '#indonesia-buyer-registration',
    '#exhibitor-list',
    '#newsletters',
    '#press-release',
    '#faq',
    '#media-coverage',
    '#media-partners',
    '#industry-partners',
    '#info-kit',
    '#show-brochure',
    '#brochure',
    '#factsheet',
    '#branding-opportunities',
    '#branding_opportunity',
    '#promotions',
    '#privacy-policy',
    '#media-coverage-report',
    '#post-show-reports',
    '#post-show-video',
    '#photo-gallery',
    '#intex-times',
    '#testimonial-playback',
    '#ibf-details',
    '#ibf-seminar-series',
    '#vip-opening-ceremony',
    '#vip_opening_caremoney',
    '#vip-opening',
    '#b2b-meetings-networking',
    '#b2b-networking',
    '#b2b-meetings',
    '#blogs',
    '#blogs/beyond-the-5-billion-milestone',
    '#blogs/cotton-to-mmf',
    '#blogs/global-buyers-shift',
    '#blogs/Global-Cotton-Demand-Surge',
    '#blogs/global-cotton-demand-surge',
    '#blogs/global-textile-supply-chain-meets-sri-lanka',
    '#blogs/IBF',
    '#blogs/ibf',
    '#blogs/intex-gateway',
    '#blogs/intex-inmac-dual-powerhouses',
    '#blogs/intex-inmac-sourcing-meets-manufacturing',
    '#blogs/linkdin-newletter',
    '#blogs/linkedin-newsletter',
    '#blogs/openingDay',
    '#blogs/opening-day',
    '#blogs/south-asia-exports',
    '#blogs/sustainable-cotton',
    '#blogs/Textile-Genesis',
    '#blogs/textile-genesis',
    '#blogs/top-10-garment-manufacturers-sri-lanka',
    '#blogs/top-exporters',
    '#blogs/top-foreign-buyers',
    '#blogs/zara-hm-sourcing'
  ].includes(cleanPath);

  return (
    <div className="bg-archive-cream text-archive-charcoal selection:bg-archive-clay selection:text-white min-h-screen relative">
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: '-100%' }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        className="fixed inset-0 z-[200] bg-archive-charcoal flex items-center justify-center pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white text-6xl md:text-9xl font-black tracking-tighter"
        >
          Intex<span className="text-archive-clay">.</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-archive-clay z-[110] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main className={`flex flex-col relative z-10 ${isInsidePage ? 'mt-28' : ''}`}>
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-archive-cream">
              <div className="w-10 h-10 rounded-full border-4 border-archive-clay/30 border-t-archive-clay animate-spin" />
            </div>
          }
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPath}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default App;
