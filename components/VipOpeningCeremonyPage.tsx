import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

type CountryKey = 'Sri Lanka' | 'Bangladesh';

interface CeremonyPhoto {
  id: string;
  url: string;
  country: CountryKey;
  year: string;
}

interface YearGroup {
  year: string;
  photos: CeremonyPhoto[];
}

interface CountrySection {
  country: CountryKey;
  years: YearGroup[];
  totalPhotos: number;
}

const buildYearPhotos = (
  country: CountryKey,
  year: string,
  basePath: string,
  files: string[],
): CeremonyPhoto[] =>
  files.map((file) => ({
    id: `${country.replace(/\s/g, '_')}_${year}_${file.replace(/\W/g, '_')}`,
    url: `${basePath}/${file}`,
    country,
    year,
  }));

const VIP_CEREMONY_DATA: CeremonyPhoto[] = [
  // Intex Sri Lanka — VIP Opening Ceremony (Year-wise)
  ...buildYearPhotos('Sri Lanka', '2026', '/assets/intex-srilanka/img/Gallery/2026', [
    '2.jpg',
    '37.jpeg',
    '5.jpg',
    '1.jpg',
    '4.jpg',
    '19.jpg',
    '31.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2025', '/assets/intex-srilanka/img/Gallery/2025', [
    '1.jpg',
    '5.jpg',
    '2.jpg',
    '7.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2024', '/assets/intex-srilanka/img/Gallery/2024', [
    '1.jpg',
    '3.jpg',
    '2.jpg',
    '15.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2023', '/assets/intex-srilanka/img/Gallery/2023', [
    '4.png',
    '1.png',
    '5.png',
    '2.png',
    '3.png',
    '9.png',
  ]),
  ...buildYearPhotos('Sri Lanka', '2019', '/assets/intex-srilanka/img/Gallery/2019/large', [
    '7.jpg',
    '9.jpg',
    '2.jpg',
    '8.jpg',
    '12.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2018', '/assets/intex-srilanka/img/Gallery/2018/large', [
    '1.jpg',
    '4.jpg',
    '5.jpg',
    '3.jpg',
    '2.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2017', '/assets/intex-srilanka/img/Gallery/2017', [
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '1.jpg',
    '2.jpg',
  ]),
  ...buildYearPhotos('Sri Lanka', '2016', '/assets/intex-srilanka/img/Gallery/2016', [
    '6.png',
    '7.png',
    '8.png',
    '9.png',
    '4.png',
  ]),

  // Intex Bangladesh — VIP Opening Ceremony (Year-wise)
  ...buildYearPhotos('Bangladesh', '2026', '/assets/intex-bangladesh/img/Gallery/2026', [
    '1.jpg',
    '2.jpg',
    '7.jpg',
    '26.jpg',
    '27.jpg',
  ]),
  ...buildYearPhotos('Bangladesh', '2025', '/assets/intex-bangladesh/img/Gallery/2025', [
    '2.png',
    '1.png',
    '8.png',
    '17.png',
  ]),
  ...buildYearPhotos('Bangladesh', '2024', '/assets/intex-bangladesh/img/Gallery/2024/large', [
    '1.jpg',
    '2.jpg',
    '3.jpg',
  ]),
  ...buildYearPhotos('Bangladesh', '2023', '/assets/intex-bangladesh/img/Gallery/2023/large', [
    '3.jpg',
    '2.jpg',
    '4.jpg',
    '10.jpg',
  ]),
  ...buildYearPhotos('Bangladesh', '2022', '/assets/intex-bangladesh/img/Gallery/2022/large', [
    '8.png',
    '6.png',
    '11.png',
  ]),
  ...buildYearPhotos('Bangladesh', '2019', '/assets/intex-bangladesh/img/Gallery/2019/large', [
    '2.jpg',
    '3.jpg',
    '1.jpg',
  ]),
];

const COUNTRY_TABS: Array<'ALL' | CountryKey> = ['ALL', 'Sri Lanka', 'Bangladesh'];

const VipOpeningCeremonyPage: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<'ALL' | CountryKey>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const availableYears = useMemo(() => {
    const source =
      selectedCountry === 'ALL'
        ? VIP_CEREMONY_DATA
        : VIP_CEREMONY_DATA.filter((item) => item.country === selectedCountry);
    const unique = Array.from(new Set(source.map((item) => item.year))).sort((a, b) =>
      b.localeCompare(a),
    );
    return ['ALL', ...unique];
  }, [selectedCountry]);

  const handleCountryChange = (country: 'ALL' | CountryKey) => {
    setSelectedCountry(country);
    setSelectedYear('ALL');
  };

  const countrySections = useMemo<CountrySection[]>(() => {
    const countriesToShow: CountryKey[] =
      selectedCountry === 'ALL' ? ['Sri Lanka', 'Bangladesh'] : [selectedCountry];

    return countriesToShow
      .map((country) => {
        const countryPhotos = VIP_CEREMONY_DATA.filter(
          (item) =>
            item.country === country &&
            (selectedYear === 'ALL' || item.year === selectedYear),
        );
        const years = Array.from(new Set(countryPhotos.map((p) => p.year)))
          .sort((a, b) => b.localeCompare(a))
          .map((year) => ({
            year,
            photos: countryPhotos.filter((p) => p.year === year),
          }));
        return {
          country,
          years,
          totalPhotos: countryPhotos.length,
        };
      })
      .filter((section) => section.totalPhotos > 0);
  }, [selectedCountry, selectedYear]);

  const visiblePhotos = useMemo(
    () =>
      countrySections.flatMap((section) =>
        section.years.flatMap((yearGroup) => yearGroup.photos),
      ),
    [countrySections],
  );

  const activePhotoIndex = useMemo(() => {
    if (!activePhotoId) return -1;
    return visiblePhotos.findIndex((p) => p.id === activePhotoId);
  }, [activePhotoId, visiblePhotos]);

  const activePhoto = activePhotoIndex >= 0 ? visiblePhotos[activePhotoIndex] : null;

  useEffect(() => {
    if (activePhotoIndex < 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhotoId(null);
      if (e.key === 'ArrowRight') {
        const nextIdx = (activePhotoIndex + 1) % visiblePhotos.length;
        setActivePhotoId(visiblePhotos[nextIdx].id);
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx = (activePhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
        setActivePhotoId(visiblePhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, visiblePhotos]);

  const navigateTo = (hash: string) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-archive-cream min-h-screen selection:bg-archive-clay selection:text-white pb-24 text-archive-charcoal">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-28 sm:pt-32 space-y-12">
        {/* TOP BAR / BACK NAVIGATION */}
        <div className="flex items-center justify-between pb-6 border-b border-archive-charcoal/10">
          <button
            onClick={() => navigateTo('#schedule')}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-archive-charcoal/10 text-archive-charcoal hover:bg-archive-clay hover:text-white hover:border-archive-clay text-xs font-bold uppercase tracking-wider transition-all shadow-sm group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Events &amp; Program</span>
          </button>

          <span className="text-xs font-mono font-bold uppercase tracking-widest text-archive-charcoal/50">
            {visiblePhotos.length} Photos
          </span>
        </div>

        {/* PAGE TITLE */}
        <div className="space-y-8">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter text-archive-charcoal leading-[0.9]">
            VIP Opening <span className="text-archive-clay">Ceremony.</span>
          </h1>

          {/* COUNTRY & YEAR FILTERS */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 py-6 border-y border-archive-charcoal/10">
            {/* Country Filter */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-archive-charcoal/45 block">
                Country Edition
              </span>
              <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-archive-charcoal/10 shadow-sm">
                {COUNTRY_TABS.map((country) => (
                  <button
                    key={country}
                    onClick={() => handleCountryChange(country)}
                    className={`px-5 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                      selectedCountry === country
                        ? 'bg-archive-clay text-white shadow'
                        : 'text-archive-charcoal/60 hover:text-archive-charcoal hover:bg-archive-cream/60'
                    }`}
                  >
                    {country === 'ALL' ? 'All Countries' : `Intex ${country}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Year Filter */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-archive-charcoal/45 block">
                Year
              </span>
              <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-archive-charcoal/10 shadow-sm">
                {availableYears.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setSelectedYear(yr)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
                      selectedYear === yr
                        ? 'bg-archive-charcoal text-white shadow'
                        : 'text-archive-charcoal/60 hover:text-archive-charcoal hover:bg-archive-cream/60'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COUNTRY-WISE & YEAR-WISE ARCHIVE */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCountry}-${selectedYear}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-20"
          >
            {countrySections.map((section) => (
              <section key={section.country} className="space-y-10">
                {/* Country Section Banner */}
                <div className="bg-archive-charcoal text-white rounded-2xl px-6 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 bg-archive-clay text-white text-[11px] font-black uppercase tracking-widest rounded-md">
                      {section.country === 'Sri Lanka' ? 'SL' : 'BD'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight">
                      Intex {section.country}
                    </h2>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-white/60">
                    <span>{section.years.length} Editions</span>
                    <span className="text-white/25">•</span>
                    <span className="text-archive-clay font-bold">{section.totalPhotos} Photos</span>
                  </div>
                </div>

                {/* Year-wise Distribution */}
                <div className="space-y-12">
                  {section.years.map((yearGroup) => (
                    <div key={`${section.country}-${yearGroup.year}`} className="space-y-5">
                      <div className="flex items-center justify-between border-b border-archive-charcoal/10 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl sm:text-3xl font-black tracking-tight text-archive-charcoal">
                            {yearGroup.year}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-widest text-archive-charcoal/50">
                            Intex {section.country} · VIP Opening Ceremony
                          </span>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white border border-archive-charcoal/10 text-[11px] font-mono font-bold text-archive-charcoal/60">
                          {yearGroup.photos.length} {yearGroup.photos.length === 1 ? 'Photo' : 'Photos'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        {yearGroup.photos.map((photo, index) => (
                          <motion.button
                            key={photo.id}
                            type="button"
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: (index % 6) * 0.03 }}
                            onClick={() => setActivePhotoId(photo.id)}
                            className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-archive-charcoal/10 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-archive-charcoal/5 text-left"
                          >
                            <img
                              src={photo.url}
                              alt={`Intex ${photo.country} ${photo.year} VIP Opening Ceremony`}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                             decoding="async"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                              <span className="text-[11px] font-black uppercase tracking-widest">
                                Intex {photo.country} · {photo.year}
                              </span>
                              <span className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <Maximize2 size={13} />
                              </span>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setActivePhotoId(null)}
          >
            {/* Top Bar */}
            <div
              className="absolute top-6 inset-x-6 flex items-center justify-between text-white z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full">
                <span className="text-xs font-black uppercase tracking-widest text-archive-clay">
                  Intex {activePhoto.country}
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs font-bold uppercase tracking-widest">
                  {activePhoto.year}
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs font-mono text-white/60">
                  {activePhotoIndex + 1} / {visiblePhotos.length}
                </span>
              </div>

              <button
                onClick={() => setActivePhotoId(null)}
                aria-label="Close photo"
                className="p-2.5 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* Prev Button */}
            {visiblePhotos.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const prevIdx =
                    (activePhotoIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
                  setActivePhotoId(visiblePhotos[prevIdx].id);
                }}
                aria-label="Previous photo"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors z-30"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Next Button */}
            {visiblePhotos.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = (activePhotoIndex + 1) % visiblePhotos.length;
                  setActivePhotoId(visiblePhotos[nextIdx].id);
                }}
                aria-label="Next photo"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-archive-clay text-white transition-colors z-30"
              >
                <ChevronRight size={24} />
              </button>
            )}

            {/* Main Photo Container */}
            <div
              className="max-w-6xl max-h-[82vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.url}
                alt={`Intex ${activePhoto.country} ${activePhoto.year} VIP Opening Ceremony`}
                className="max-h-[82vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
               loading="lazy" decoding="async"/>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VipOpeningCeremonyPage;
