import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { HIGH_COMMISSION_EVENT, FASHION_FIESTA_2025 } from '../constants/b2bImages';

type B2BCategoryId = 'trade-forum-2026' | 'fashion-fiesta-2025';

const B2B_CATEGORIES: { id: B2BCategoryId; title: string; images: string[] }[] = [
  {
    id: 'trade-forum-2026',
    title: '2026 - India - Sri Lanka Textile Trade Forum',
    images: HIGH_COMMISSION_EVENT,
  },
  {
    id: 'fashion-fiesta-2025',
    title: 'Intex Fashion Fiesta Networking Reception 2025',
    images: FASHION_FIESTA_2025,
  },
];

const B2BNetworkingPage: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<B2BCategoryId>('trade-forum-2026');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activeCategory = B2B_CATEGORIES.find((c) => c.id === activeCategoryId) ?? B2B_CATEGORIES[0];
  const visibleImages = activeCategory.images;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev !== null ? (prev + 1) % visibleImages.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev !== null ? (prev - 1 + visibleImages.length) % visibleImages.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, visibleImages.length]);

  const navigateTo = (hash: string) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-archive-cream min-h-screen selection:bg-archive-clay selection:text-white pb-24 text-archive-charcoal">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 sm:pt-12 space-y-10">

        {/* TOP BAR / BACK NAVIGATION */}
        <div className="flex items-center justify-between pb-6 border-b border-archive-charcoal/10">
          <button
            onClick={() => navigateTo('#schedule')}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-archive-charcoal/10 text-archive-charcoal hover:bg-archive-clay hover:text-white hover:border-archive-clay text-xs font-bold uppercase tracking-wider transition-all shadow-sm group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Events & Program</span>
          </button>
        </div>

        {/* CLEAN TITLE */}
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-archive-charcoal leading-none">
            B2B Meetings & <span className="text-archive-clay">Networking Session.</span>
          </h1>

          {/* 2-CATEGORY FILTER DIVISION */}
          <div className="flex flex-wrap gap-3 p-2 rounded-2xl bg-white/80 border border-archive-charcoal/10 shadow-sm w-fit max-w-full">
            {B2B_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryId(category.id);
                    setActivePhotoIndex(null);
                  }}
                  className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-all text-left ${
                    isActive
                      ? 'bg-archive-charcoal text-white shadow-sm'
                      : 'text-archive-charcoal/65 hover:text-archive-charcoal hover:bg-archive-cream/50'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* ACTIVE CATEGORY HEADING */}
        <div className="flex items-center gap-4 border-b border-archive-charcoal/10 pb-4">
          <span className="w-8 h-[3px] bg-archive-clay rounded-full shrink-0" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-archive-charcoal">
            {activeCategory.title}
          </h2>
        </div>

        {/* PURE IMAGE BOXES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleImages.map((imgUrl, index) => (
            <motion.div
              key={imgUrl}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
              onClick={() => setActivePhotoIndex(index)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-archive-charcoal/10 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-archive-charcoal/5"
            >
              <img
                src={imgUrl}
                alt={`${activeCategory.title} ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                decoding="async"
              />
            </motion.div>
          ))}
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActivePhotoIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors z-30"
            >
              <X size={22} />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActivePhotoIndex(
                  (activePhotoIndex - 1 + visibleImages.length) % visibleImages.length
                );
              }}
              aria-label="Previous photo"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors z-30"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActivePhotoIndex((activePhotoIndex + 1) % visibleImages.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors z-30"
            >
              <ChevronRight size={24} />
            </button>

            {/* Main Photo Container */}
            <div
              className="max-w-6xl max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={visibleImages[activePhotoIndex]}
                alt={`${activeCategory.title} photo ${activePhotoIndex + 1}`}
                className="max-h-[85vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default B2BNetworkingPage;
