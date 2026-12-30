import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Clock,
  ExternalLink,
  Wifi,
  Briefcase,
  UtensilsCrossed,
  Cross,
  Car,
  Sparkles,
  Hotel,
  ArrowRight,
  Mail,
  Phone,
  ClipboardCheck,
  X,
} from 'lucide-react';

interface TimingRow {
  day: string;
  date: string;
  open: string;
  close: string;
}

interface VenueEdition {
  id: 'bangladesh' | 'srilanka' | 'indonesia' | 'india';
  country: string;
  editionTitle: string;
  regionLabel: string;
  dates: string;
  venueName: string;
  shortVenue: string;
  address: string;
  imageUrl: string;
  galleryImages: string[];
  directionsUrl?: string;
  mapEmbedUrl?: string;
  timings: TimingRow[];
  checkinNotes?: string[];
  isAnnouncingSoon?: boolean;
  buyerRegRoute: string;
}

const VENUE_EDITIONS: VenueEdition[] = [
  {
    id: 'bangladesh',
    country: 'Bangladesh',
    editionTitle: 'Intex Bangladesh',
    regionLabel: 'Intex South Asia',
    dates: '22-23-24 June, 2027',
    venueName: 'International Convention City Bashundhara (ICCB)',
    shortVenue: 'ICCB, Dhaka',
    address: 'Next to 300 ft. Purbachal Express Highway, Dhaka 1229, Bangladesh',
    imageUrl: '/assets/bangladesh.png',
    galleryImages: [
      '/assets/img/GalleryBD/2024/large/1.jpg',
      '/assets/img/GalleryBD/2024/large/2.jpg',
      '/assets/img/GalleryBD/2024/large/3.jpg',
    ],
    directionsUrl: 'https://goo.gl/maps/rQeKL8ePbKiXqc8h7',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=International+Convention+City+Bashundhara+Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed',
    timings: [
      { day: 'Day 01', date: '22nd June 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 02', date: '23rd June 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 03', date: '24th June 2027', open: '10:00 AM', close: '5:00 PM' },
    ],
    checkinNotes: [
      'Bangladesh Raw Space Booths — June 20 from 2 PM onwards.',
      'Bangladesh Shell Scheme Booths — June 21 from 10 AM onwards.',
    ],
    buyerRegRoute: '/buyer-registration?country=bd',
  },
  {
    id: 'srilanka',
    country: 'Sri Lanka',
    editionTitle: 'Intex Sri Lanka',
    regionLabel: 'Intex South Asia',
    dates: '4-5-6 August, 2027',
    venueName: 'Bandaranaike Memorial International Conference Hall (BMICH)',
    shortVenue: 'BMICH, Colombo',
    address: 'Bauddhaloka Mawatha, Colombo 00700, Sri Lanka',
    imageUrl: '/assets/sri lanka.jpg.jpeg',
    galleryImages: [
      '/assets/img/GallerySL/2023/1.png',
      '/assets/img/GallerySL/2023/2.png',
      '/assets/img/GallerySL/2023/3.png',
    ],
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bandaranaike+Memorial+International+Conference+Hall+BMICH+Colombo',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=BMICH+Colombo+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed',
    timings: [
      { day: 'Day 01', date: '4th August 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 02', date: '5th August 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 03', date: '6th August 2027', open: '10:00 AM', close: '5:00 PM' },
    ],
    checkinNotes: [
      'Sri Lanka Raw Space Booths — Monday, August 02 from 2 PM onwards.',
      'Sri Lanka Shell Scheme Booths — Tuesday, August 03 from 10 AM onwards.',
    ],
    buyerRegRoute: '/buyer-registration?country=sl',
  },
  {
    id: 'indonesia',
    country: 'Indonesia',
    editionTitle: 'Intex Indonesia',
    regionLabel: 'Intex ASEAN',
    dates: '11-12-13 November, 2027',
    venueName: 'Jakarta International Convention Center (JICC)',
    shortVenue: 'JICC, Jakarta',
    address: 'Jl. Gatot Subroto, Gelora, Tanah Abang, Central Jakarta 10270, Indonesia',
    imageUrl: '/assets/img/GalleryBD/2024/large/13.jpg',
    galleryImages: [
      '/assets/img/GalleryBD/2024/large/4.jpg',
      '/assets/img/GallerySL/2023/4.png',
      '/assets/img/GalleryBD/2024/large/5.jpg',
    ],
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jakarta+Convention+Center+JICC+Jakarta',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Jakarta+Convention+Center+JICC+Jakarta&t=&z=15&ie=UTF8&iwloc=&output=embed',
    timings: [
      { day: 'Day 01', date: '11th November 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 02', date: '12th November 2027', open: '10:00 AM', close: '6:00 PM' },
      { day: 'Day 03', date: '13th November 2027', open: '10:00 AM', close: '5:00 PM' },
    ],
    buyerRegRoute: '/buyer-registration?country=id',
  },
  {
    id: 'india',
    country: 'India',
    editionTitle: 'Intex India',
    regionLabel: 'Intex South Asia',
    dates: 'Dates & Venue Announcing Soon',
    venueName: 'Venue Announcing Soon',
    shortVenue: 'India',
    address: 'Venue details and exhibition schedule for Intex India will be announced soon.',
    imageUrl: '/assets/india.jpg.jpeg',
    galleryImages: [
      '/assets/squareImage.jpg.jpeg',
      '/assets/img/GalleryBD/2024/large/6.jpg',
      '/assets/img/GallerySL/2023/5.png',
    ],
    timings: [],
    isAnnouncingSoon: true,
    buyerRegRoute: '/buyer-registration?country=in',
  },
];

const ONSITE_FACILITIES = [
  {
    icon: Wifi,
    title: 'Wi-Fi',
    detail: 'On-site wireless internet access across the exhibition.',
  },
  {
    icon: Briefcase,
    title: 'Business Centre',
    detail: 'Dedicated access to the Business Centre for trade visitors and exhibitors.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Food Court',
    detail: 'Food court offering multiple cuisines and beverage options.',
  },
  {
    icon: Car,
    title: 'Parking',
    detail: 'Ample on-site parking space available at the exhibition venue.',
  },
  {
    icon: Cross,
    title: 'Medical Assistance',
    detail: 'On-site medical assistance available throughout exhibition hours.',
  },
  {
    icon: Sparkles,
    title: 'Prayer Room',
    detail: 'Dedicated prayer room facilities available within the venue premises.',
  },
];

const VenuePage: React.FC = () => {
  const [activeId, setActiveId] = useState<VenueEdition['id']>('bangladesh');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const activeVenue = VENUE_EDITIONS.find((v) => v.id === activeId) || VENUE_EDITIONS[0];

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header + Edition Switcher */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12">
        <div className="border-b border-archive-charcoal/20 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="w-14 h-1 rounded-full bg-archive-clay" />
            <h1 className="font-sora text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-archive-charcoal">
              Exhibition <span className="text-archive-clay">Venues</span>
            </h1>
          </div>

          {/* Chronological Edition Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            {VENUE_EDITIONS.map((edition) => {
              const isActive = edition.id === activeId;
              return (
                <button
                  key={edition.id}
                  type="button"
                  onClick={() => setActiveId(edition.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-archive-charcoal text-white shadow-md'
                      : 'bg-white/70 text-archive-charcoal hover:bg-white border border-archive-charcoal/10'
                  }`}
                >
                  {edition.country}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Venue Content */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeVenue.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="space-y-16"
          >
            {/* 1. Venue Hero Split (Clean Borderless Photo + Official Details) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-archive-clay">
                    <span>{activeVenue.regionLabel}</span>
                    <span>·</span>
                    <span>{activeVenue.editionTitle}</span>
                  </div>

                  <h2 className="font-sora text-2xl sm:text-3xl md:text-[36px] font-bold tracking-tight text-archive-charcoal leading-[1.15]">
                    {activeVenue.venueName}
                  </h2>

                  <div className="space-y-3 pt-2 border-t border-archive-charcoal/15">
                    <div className="flex items-start gap-3 pt-3">
                      <Calendar size={18} className="text-archive-clay shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-archive-charcoal">Show Dates</p>
                        <p className="text-sm md:text-base font-medium text-archive-charcoal/85">
                          {activeVenue.dates}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-archive-clay shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-archive-charcoal">Venue Address</p>
                        <p className="text-sm md:text-base font-medium text-archive-charcoal/85 leading-relaxed">
                          {activeVenue.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {activeVenue.directionsUrl && (
                    <a
                      href={activeVenue.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-archive-clay hover:bg-archive-charcoal text-white text-sm font-bold tracking-wide transition-colors"
                    >
                      Get Directions
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <Link
                    to={activeVenue.buyerRegRoute}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-archive-charcoal text-archive-charcoal hover:bg-archive-charcoal hover:text-white text-sm font-bold tracking-wide transition-colors"
                  >
                    Register as Buyer
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Location Hero Photo + 3-Photo Show Floor Highlights Strip */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setLightboxImg(activeVenue.imageUrl)}
                  className="group relative w-full h-[240px] sm:h-[300px] md:h-[340px] rounded-2xl overflow-hidden bg-archive-charcoal/5 cursor-pointer block"
                >
                  <img
                    src={activeVenue.imageUrl}
                    alt={`${activeVenue.editionTitle} — ${activeVenue.venueName}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="eager"
                    decoding="async"
                  />
                </button>

                <div className="grid grid-cols-3 gap-3">
                  {activeVenue.galleryImages.map((imgSrc, idx) => (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() => setLightboxImg(imgSrc)}
                      className="group relative w-full h-24 sm:h-28 md:h-32 rounded-xl overflow-hidden bg-archive-charcoal/5 cursor-pointer block"
                    >
                      <img
                        src={imgSrc}
                        alt={`${activeVenue.editionTitle} Show Floor ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Exhibition Timings & Exhibitor Check-In */}
            {!activeVenue.isAnnouncingSoon && activeVenue.timings.length > 0 && (
              <div className="border-t border-archive-charcoal/20 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <div className="w-10 h-[2px] bg-archive-clay" />
                  <h3 className="font-sora text-xl md:text-2xl font-bold tracking-tight text-archive-charcoal">
                    Exhibition <span className="text-archive-clay">Timings</span>
                  </h3>
                  <p className="text-sm md:text-base font-medium text-archive-charcoal/80 leading-relaxed">
                    Official visitor and exhibitor hall hours for {activeVenue.editionTitle} at{' '}
                    {activeVenue.shortVenue}.
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activeVenue.timings.map((t) => (
                      <div
                        key={t.day}
                        className="border border-archive-charcoal/15 bg-white/60 rounded-2xl p-5 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-sm font-bold text-archive-clay">
                            {t.day}
                          </span>
                          <Clock size={16} className="text-archive-charcoal/50" />
                        </div>
                        <p className="font-sora text-base font-bold text-archive-charcoal">
                          {t.date}
                        </p>
                        <p className="text-sm font-medium text-archive-charcoal/80">
                          {t.open} – {t.close}
                        </p>
                      </div>
                    ))}
                  </div>

                  {activeVenue.checkinNotes && activeVenue.checkinNotes.length > 0 && (
                    <div className="border-l-2 border-archive-clay pl-5 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-bold text-archive-charcoal">
                        <ClipboardCheck size={16} className="text-archive-clay" />
                        <span>Exhibitor Set-Up &amp; Check-In</span>
                      </div>
                      <ul className="space-y-1 text-sm md:text-base font-medium text-archive-charcoal/85">
                        {activeVenue.checkinNotes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. On-Site Facilities (Editorial Hairline Grid) */}
            <div className="border-t border-archive-charcoal/20 pt-12 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="w-10 h-[2px] bg-archive-clay" />
                  <h3 className="font-sora text-xl md:text-2xl font-bold tracking-tight text-archive-charcoal">
                    On-Site <span className="text-archive-clay">Facilities</span>
                  </h3>
                </div>
                <p className="text-sm font-medium text-archive-charcoal/75">
                  Standard exhibition facilities available for trade buyers and exhibitors.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                {ONSITE_FACILITIES.map((fac) => {
                  const Icon = fac.icon;
                  return (
                    <div
                      key={fac.title}
                      className="border-t border-archive-charcoal/15 pt-5 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-archive-clay/15 text-archive-clay flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-sora text-base font-bold text-archive-charcoal">
                          {fac.title}
                        </h4>
                        <p className="text-sm font-medium text-archive-charcoal/80 leading-relaxed">
                          {fac.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Interactive Google Map Embed + Onsite Support */}
            {activeVenue.mapEmbedUrl && (
              <div className="border-t border-archive-charcoal/20 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="w-10 h-[2px] bg-archive-clay" />
                    <h3 className="font-sora text-xl md:text-2xl font-bold tracking-tight text-archive-charcoal">
                      Location &amp; <span className="text-archive-clay">Map</span>
                    </h3>
                    <p className="text-sm md:text-base font-medium text-archive-charcoal/85 leading-relaxed">
                      {activeVenue.venueName}
                      <br />
                      {activeVenue.address}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-archive-charcoal/15 pt-5">
                    <p className="text-sm font-bold text-archive-charcoal">
                      Onsite Assistance &amp; Travel Desk
                    </p>
                    <a
                      href="mailto:intexfair@worldexindia.com"
                      className="flex items-center gap-2.5 text-sm font-medium text-archive-charcoal/85 hover:text-archive-clay transition-colors"
                    >
                      <Mail size={16} className="text-archive-clay shrink-0" />
                      intexfair@worldexindia.com
                    </a>
                    <a
                      href="tel:+912240376700"
                      className="flex items-center gap-2.5 text-sm font-medium text-archive-charcoal/85 hover:text-archive-clay transition-colors"
                    >
                      <Phone size={16} className="text-archive-clay shrink-0" />
                      +(91)-(22) 40376700 - 36
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-archive-charcoal/15 bg-white">
                    <iframe
                      title={`${activeVenue.venueName} Google Map`}
                      src={activeVenue.mapEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 5. Bridge Banner -> Official Partner Hotels & Travel */}
            <div className="bg-archive-charcoal text-white rounded-2xl px-6 py-8 md:px-10 md:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-archive-clay">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-archive-clay">
                  <Hotel size={16} />
                  <span>Accommodation &amp; Transfers</span>
                </div>
                <h3 className="font-sora text-xl md:text-2xl font-bold text-white">
                  Looking for Official Partner Hotels Near the Venue?
                </h3>
                <p className="text-sm md:text-base text-white/75 font-medium">
                  Airport &amp; Venue transfers can be arranged on request. View discounted partner
                  hotel rates for Intex visitors and exhibitors.
                </p>
              </div>
              <Link
                to="/hotels-travel"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-archive-clay hover:bg-white hover:text-archive-charcoal text-white text-sm font-bold tracking-wide transition-colors shrink-0"
              >
                Hotels &amp; Travel
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Clean Fullscreen Photo Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close preview"
              className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white text-archive-charcoal hover:bg-archive-clay hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
            <img
              src={lightboxImg}
              alt="Venue preview"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VenuePage;
