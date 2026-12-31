import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { APPLICATION_FORM_PDF } from '../constants/applicationForm';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, FileText } from 'lucide-react';
import { CATEGORIES } from '../constants';

const SLIDER_IMAGES = [
  {
    url: '/assets/img/GalleryBD/2025/1.png',
    title: 'Intex Sourcing Floor Showcase',
    caption: 'Premier Textile Exhibition Intex Archive',
  },
  {
    url: '/assets/img/GalleryBD/2025/2.png',
    title: 'Global Fabric & Yarn Innovators',
    caption: 'International Manufacturing Excellence',
  },
  {
    url: '/assets/img/GalleryBD/2025/3.png',
    title: 'Executive Trade Delegations',
    caption: 'Connecting Manufacturers & Buying Powerhouses',
  },
  {
    url: '/assets/img/GalleryBD/2025/4.png',
    title: 'High-Performance Technical Textiles',
    caption: 'Sustainable & Activewear Innovations',
  },
  {
    url: '/assets/img/GalleryBD/2025/5.png',
    title: 'B2B Matchmaking & Networking',
    caption: 'Exclusive Business Interactions',
  },
];

const ExhibitorImageSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDER_IMAGES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDER_IMAGES.length) % SLIDER_IMAGES.length);
  };

  const current = SLIDER_IMAGES[currentIndex];

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-3xl bg-archive-charcoal overflow-hidden group shadow-lg border border-archive-charcoal/10">
      <AnimatePresence mode="wait">
        <motion.img
          key={current.url}
          src={current.url}
          alt={current.title}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      {/* Caption Overlay */}
      <div className="absolute bottom-6 left-6 right-32 z-20 space-y-1">
        <p className="font-sora text-base sm:text-lg font-bold text-white leading-snug">
          {current.title}
        </p>
        <p className="text-sm font-medium text-white/80">
          {current.caption}
        </p>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-black/60 hover:bg-archive-clay text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-black/60 hover:bg-archive-clay text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Progress Bar Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/15 z-20">
        <motion.div
          key={currentIndex}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 4.5, ease: 'linear' }}
          className="h-full bg-archive-clay"
        />
      </div>
    </div>
  );
};

const ExhibitorProfilePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="border-b border-archive-charcoal/20 pb-8 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-[3px] rounded-full bg-archive-clay" />
              <span className="text-sm sm:text-base font-bold tracking-wide text-archive-clay">
                Product Showcase
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-extrabold tracking-tight leading-[1.08] text-archive-charcoal">
              Exhibitor <span className="text-archive-clay">Profiles</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white border border-archive-charcoal/10 px-6 py-4 shadow-sm shrink-0">
            <div className="font-sora text-3xl sm:text-4xl font-extrabold text-archive-clay leading-none">
              {CATEGORIES.length.toString().padStart(2, '0')}
            </div>
            <div className="border-l border-archive-charcoal/15 pl-4">
              <div className="text-sm font-bold text-archive-charcoal leading-tight">
                Exhibition Categories
              </div>
              <div className="text-xs font-medium text-archive-charcoal/65 pt-0.5">
                Complete Textile Value Chain
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              viewport={{ once: true }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-archive-charcoal/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-archive-charcoal hover:shadow-xl"
            >
              {/* Image Layer */}
              <div className="aspect-[4/3] w-full relative overflow-hidden bg-archive-charcoal shrink-0">
                <img
                  src={cat.imageUrl}
                  alt={cat.title}
                  className="w-full h-full object-cover brightness-75 group-hover:scale-105 group-hover:brightness-55 transition-all duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Category Index Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/25 backdrop-blur-md font-mono text-xs font-bold text-white">
                    {(idx + 1).toString().padStart(2, '0')}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="font-sora text-lg sm:text-xl font-bold text-white tracking-tight leading-snug group-hover:text-archive-clay transition-colors">
                    {cat.title}
                  </h2>
                </div>
              </div>

              {/* Content Layer */}
              <div className="p-6 bg-white group-hover:bg-archive-charcoal transition-colors duration-300 flex-1">
                <p className="text-sm font-medium leading-relaxed text-archive-charcoal/80 group-hover:text-white/85 text-justify">
                  {cat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Slider & Exhibitor Enquiry Section */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Image Slider */}
          <div className="w-full h-full min-h-[420px]">
            <ExhibitorImageSlider />
          </div>

          {/* Exhibitor Enquiry Box */}
          <div className="bg-archive-charcoal rounded-3xl border-l-4 border-archive-clay p-8 sm:p-12 md:p-14 text-white h-full min-h-[420px] flex flex-col justify-between relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 w-[340px] h-[340px] bg-archive-clay/15 rounded-full blur-[100px] pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[2px] rounded-full bg-archive-clay" />
                <span className="text-sm font-bold tracking-wide text-archive-clay">
                  Exhibitor Enquiry
                </span>
              </div>
              <h3 className="font-sora text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.1] tracking-tight text-white">
                Secure Your Space <br /> in Intex.
              </h3>
            </div>

            <div className="relative z-10 pt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  window.open(APPLICATION_FORM_PDF, '_blank', 'noopener,noreferrer');
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal font-bold text-sm tracking-wide transition-colors shadow-md cursor-pointer"
              >
                <FileText size={16} />
                <span>Booth Application Form (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('/#enquiry-form');
                  window.scrollTo(0, 0);
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-white/30 text-white hover:bg-white hover:text-archive-charcoal hover:border-white font-bold text-sm tracking-wide transition-colors cursor-pointer"
              >
                <span>Exhibitor Enquiry</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExhibitorProfilePage;
