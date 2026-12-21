import React, { useMemo, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Calendar, ChevronDown, MapPin, Maximize2, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';

type GalleryEvent = 'Bangladesh' | 'Sri Lanka';

interface GalleryAsset {
  id: string;
  url: string;
  year: string;
  event: GalleryEvent;
  title: string;
}

const makeAssets = (
  event: GalleryEvent,
  year: string,
  basePath: string,
  files: string[],
): GalleryAsset[] =>
  files.map((file, index) => ({
    id: `${event.replace(/\s/g, '_')}_${year}_${file.replace(/\W/g, '_')}`,
    url: `${basePath}/${file}`,
    year,
    event,
    title: `${event} ${year} Gallery ${index + 1}`,
  }));

const range = (count: number, ext: string) => Array.from({ length: count }, (_, i) => `${i + 1}.${ext}`);

const GALLERY_DATA: GalleryAsset[] = [
  ...makeAssets('Bangladesh', '2026', '/assets/intex-bangladesh/img/Gallery/2026', [
    '26.jpg', '27.jpg', '1.jpg', '2.jpg', '25.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg',
    '8.jpg', '9.jpg', '10.jpg', '11.jpg', '12.jpg', '30.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg',
    '17.jpg', '18.jpg', '19.jpg', '20.jpg', '21.jpg', '22.jpg', '23.jpg', '24.jpg', '29.jpg', '31.jpg',
    '32.jpg', '33.jpg', '34.jpg', '35.jpg',
  ]),
  ...makeAssets('Bangladesh', '2025', '/assets/intex-bangladesh/img/Gallery/2025', [
    '1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png', '8.png', '9.png', '10.png', '10A.png',
    '11.png', '12.png', '13.png', '14.png', '15.png', '16.png', '17.png', '17A.png', '18.png', '19.png',
    '20.png', '21.png', '22.png', '23.png', '24.png', '25.png', '26.png', '27.png', '28.png', '29.png',
    '30.png', '31.png', '32.png', '33.png',
  ]),
  ...makeAssets('Bangladesh', '2024', '/assets/intex-bangladesh/img/Gallery/2024/large', range(16, 'jpg')),
  ...makeAssets('Bangladesh', '2023', '/assets/intex-bangladesh/img/Gallery/2023/large', range(16, 'jpg')),
  ...makeAssets('Bangladesh', '2022', '/assets/intex-bangladesh/img/Gallery/2022/large', [
    '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.png', '7.png', '8.png', '9.jpg', '10.png', '11.png', '12.png',
  ]),
  ...makeAssets('Bangladesh', '2019', '/assets/intex-bangladesh/img/Gallery/2019/large', range(12, 'jpg')),

  ...makeAssets('Sri Lanka', '2026', '/assets/intex-srilanka/img/Gallery/2026', [
    '1.jpg', '37.jpeg', '2.jpg', '4.jpg', '5.jpg', '16.jpg', '31.jpg', '32.jpg', '19.jpg', '20.jpg',
    '6.jpg', '26.jpg', '44.jpeg', '39.jpeg', '40.jpeg', '30.jpg', '29.jpg', '25.jpg', '8.jpg', '35.jpeg',
    '33.jpg', '24.jpg', '27.jpg', '49.jpeg', '48.jpeg', '23.jpg', '21.jpg', '22.jpg', '7.jpg', '9.jpg',
    '36.jpeg', '51.jpeg', '34.jpg', '50.jpeg', '10.jpg', '3.jpg', '53.jpeg',
  ]),
  ...makeAssets('Sri Lanka', '2025', '/assets/intex-srilanka/img/Gallery/2025', range(40, 'jpg')),
  ...makeAssets('Sri Lanka', '2024', '/assets/intex-srilanka/img/Gallery/2024', range(36, 'jpg')),
  ...makeAssets('Sri Lanka', '2023', '/assets/intex-srilanka/img/Gallery/2023', range(36, 'png')),
  ...makeAssets('Sri Lanka', '2019', '/assets/intex-srilanka/img/Gallery/2019/large', range(13, 'jpg')),
  ...makeAssets('Sri Lanka', '2018', '/assets/intex-srilanka/img/Gallery/2018/large', range(20, 'jpg')),
  ...makeAssets('Sri Lanka', '2017', '/assets/intex-srilanka/img/Gallery/2017', range(5, 'jpg')),
  ...makeAssets('Sri Lanka', '2016', '/assets/intex-srilanka/img/Gallery/2016', range(9, 'png')),
  ...makeAssets('Sri Lanka', '2015', '/assets/intex-srilanka/img/Gallery/2015', range(7, 'png')),
];

const EVENTS: Array<'ALL' | GalleryEvent> = ['ALL', 'Bangladesh', 'Sri Lanka'];

const PhotoGalleryPage: React.FC = () => {
  const [filterEvent, setFilterEvent] = useState<'ALL' | GalleryEvent>('ALL');
  const [filterYear, setFilterYear] = useState('ALL');
  const [selectedAsset, setSelectedAsset] = useState<GalleryAsset | null>(null);

  const years = useMemo(() => {
    const uniqueYears = Array.from(new Set(GALLERY_DATA.map((asset) => asset.year)));
    return ['ALL', ...uniqueYears.sort((a, b) => b.localeCompare(a))];
  }, []);

  // Chronological Year-wise Event Ordering: BD [Year], SL [Year], etc.
  const editions = useMemo(() => {
    const result: {
      event: GalleryEvent;
      year: string;
      code: string;
      location: string;
      assets: GalleryAsset[];
    }[] = [];

    const uniqueYears = Array.from(new Set(GALLERY_DATA.map((asset) => asset.year))).sort((a, b) => b.localeCompare(a));

    for (const year of uniqueYears) {
      if (filterYear !== 'ALL' && filterYear !== year) continue;

      for (const event of (['Bangladesh', 'Sri Lanka'] as GalleryEvent[])) {
        if (filterEvent !== 'ALL' && filterEvent !== event) continue;

        const assets = GALLERY_DATA.filter((asset) => asset.event === event && asset.year === year);
        if (assets.length > 0) {
          result.push({
            event,
            year,
            code: event === 'Bangladesh' ? `BD ${year}` : `SL ${year}`,
            location: event === 'Bangladesh' ? 'ICCB, Dhaka' : 'BMICH, Colombo',
            assets,
          });
        }
      }
    }

    return result;
  }, [filterEvent, filterYear]);

  const allVisibleAssets = useMemo(() => {
    return editions.flatMap((ed) => ed.assets);
  }, [editions]);

  const currentAssetIndex = useMemo(() => {
    if (!selectedAsset) return -1;
    return allVisibleAssets.findIndex((a) => a.id === selectedAsset.id);
  }, [selectedAsset, allVisibleAssets]);

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (allVisibleAssets.length === 0) return;
    const prevIdx = currentAssetIndex > 0 ? currentAssetIndex - 1 : allVisibleAssets.length - 1;
    setSelectedAsset(allVisibleAssets[prevIdx]);
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (allVisibleAssets.length === 0) return;
    const nextIdx = currentAssetIndex < allVisibleAssets.length - 1 ? currentAssetIndex + 1 : 0;
    setSelectedAsset(allVisibleAssets[nextIdx]);
  };

  useEffect(() => {
    if (!selectedAsset) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAsset(null);
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAsset, currentAssetIndex, allVisibleAssets]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-archive-charcoal pt-32 pb-24">
      <GalleryBackground />

      <section className="relative z-10 mx-auto mb-12 max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col gap-12">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white">
              PHOTO{' '}
              <span className="text-archive-clay">GALLERY.</span>
            </h1>
          </div>

          <div className="space-y-6 bg-white/10 px-5 py-6 shadow-sm backdrop-blur-md md:px-8">
            <p className="max-w-xl text-[14px] font-bold leading-relaxed tracking-[0.15em] text-white/70">
              Chronological event archive across Intex Bangladesh and Intex Sri Lanka editions (BD 2026, SL 2026, BD 2025, SL 2025...), arranged for fast exploration and full-screen inspection.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <FilterDropdown label="Event" values={EVENTS} active={filterEvent} onChange={(value) => setFilterEvent(value as 'ALL' | GalleryEvent)} />
              <FilterDropdown label="Year" values={years} active={filterYear} onChange={setFilterYear} highlight />
            </div>

            {/* Quick Jump Edition Pills */}
            {editions.length > 1 && (
              <div className="pt-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-white/50">
                    Jump to Edition:
                  </span>
                  <span className="text-[11px] font-mono text-archive-clay font-bold">
                    {editions.length} Editions Available
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {editions.map((ed) => (
                    <button
                      key={ed.code}
                      onClick={() => {
                        const el = document.getElementById(`edition-${ed.event === 'Bangladesh' ? 'bd' : 'sl'}-${ed.year}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-3.5 py-1.5 bg-white/15 hover:bg-archive-clay text-white text-xs font-black uppercase tracking-wider transition-all duration-200"
                    >
                      {ed.code}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${filterEvent}-${filterYear}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="space-y-24"
          >
            {editions.map((edition) => (
              <EditionGallery
                key={`${edition.event}-${edition.year}`}
                edition={edition}
                onSelect={setSelectedAsset}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {editions.length === 0 && (
          <div className="flex flex-col items-center justify-center bg-white/10 py-40 text-center backdrop-blur-md">
            <Search size={40} className="mb-6 text-archive-clay/60" />
            <span className="text-[14px] font-black uppercase tracking-[0.5em] text-white/50">No gallery images found for selected filters.</span>
          </div>
        )}
      </section>

      {/* Lightbox / Fullscreen Modal */}
      <AnimatePresence>
        {selectedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-archive-charcoal/95 p-4 backdrop-blur-xl md:p-12"
            onClick={() => setSelectedAsset(null)}
          >
            <button
              onClick={() => setSelectedAsset(null)}
              className="absolute right-6 top-6 text-white/60 transition-colors hover:text-white md:right-10 md:top-10 z-30"
              aria-label="Close Preview"
            >
              <X size={36} strokeWidth={1.5} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1fr_300px] overflow-hidden shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Image Preview with Next/Prev Arrows */}
              <div className="relative flex max-h-[75vh] items-center justify-center bg-black/60 backdrop-blur-md overflow-hidden">
                <img
                  src={selectedAsset.url}
                  alt={selectedAsset.title}
                  className="max-h-[75vh] w-full object-contain"
                 loading="lazy" decoding="async"/>

                {allVisibleAssets.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-archive-clay text-white flex items-center justify-center backdrop-blur-md transition-all shadow-lg"
                      aria-label="Previous Image"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-archive-clay text-white flex items-center justify-center backdrop-blur-md transition-all shadow-lg"
                      aria-label="Next Image"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>

              {/* Sidebar Info */}
              <div className="flex flex-col justify-between bg-white/10 p-6 sm:p-8 text-white backdrop-blur-md">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-black uppercase tracking-[0.3em] text-archive-clay">
                      {selectedAsset.event} {selectedAsset.year}
                    </span>
                    {currentAssetIndex >= 0 && (
                      <span className="text-xs font-mono text-white/50">
                        {currentAssetIndex + 1} / {allVisibleAssets.length}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-black uppercase leading-tight">
                    Intex {selectedAsset.event}
                  </h2>
                  <div className="space-y-3 text-[13px] font-bold uppercase tracking-wider text-white/70">
                    <p className="flex items-center gap-2">
                      <Calendar size={14} className="text-archive-clay" /> Year: {selectedAsset.year}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={14} className="text-archive-clay" /> {selectedAsset.event === 'Bangladesh' ? 'ICCB, Dhaka' : 'BMICH, Colombo'}
                    </p>
                    <p className="flex items-center gap-2">
                      <Camera size={14} className="text-archive-clay" /> {selectedAsset.title}
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrevImage}
                      className="px-3 py-2 bg-white/10 hover:bg-archive-clay text-white text-xs font-black uppercase tracking-wider transition-colors"
                    >
                      Prev
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="px-3 py-2 bg-white/10 hover:bg-archive-clay text-white text-xs font-black uppercase tracking-wider transition-colors"
                    >
                      Next
                    </button>
                  </div>
                  <button
                    onClick={() => setSelectedAsset(null)}
                    className="bg-archive-charcoal px-5 py-2.5 text-[13px] font-black uppercase tracking-widest text-white transition-colors hover:bg-archive-clay"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const GalleryBackground: React.FC = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <div
      className="absolute left-1/2 top-0 w-[170%]"
      style={{ transform: 'translateX(-50%) rotate(15deg) skewX(-5deg)' }}
    >
      <motion.div
        className="grid grid-cols-4 gap-0.5 p-2 md:grid-cols-7 lg:grid-cols-10"
        initial={{ y: '0%' }}
        animate={{ y: '-50%' }}
        transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
      >
        {[...GALLERY_DATA.slice(0, 14), ...GALLERY_DATA.slice(0, 14)].map((asset, index) => (
          <div key={`${asset.id}-background-${index}`} className="relative aspect-[4/3] overflow-hidden">
            <img
              src={asset.url}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover brightness-50"
             decoding="async"/>
          </div>
        ))}
      </motion.div>
    </div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.48)_0%,rgba(0,0,0,0.18)_42%,#050505_100%)]"></div>
    <div className="absolute inset-0 bg-black/45"></div>
  </div>
);

const FilterDropdown: React.FC<{
  label: string;
  values: string[];
  active: string;
  onChange: (value: string) => void;
  highlight?: boolean;
}> = ({ label, values, active, onChange, highlight = false }) => (
  <div className="space-y-3">
    <span className="text-[14px] font-black uppercase tracking-widest text-white/50">{label}</span>
    <div className={`relative backdrop-blur-md ${highlight ? 'bg-archive-clay/80' : 'bg-white/15'}`}>
      <select
        value={active}
        onChange={(event) => onChange(event.target.value)}
        className="w-full appearance-none bg-transparent px-5 py-4 pr-12 text-[14px] font-black uppercase tracking-widest text-white outline-none"
      >
        {values.map((value) => (
          <option key={value} value={value} className="bg-archive-charcoal text-white">
            {value}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
    </div>
  </div>
);

const EditionGallery: React.FC<{
  edition: {
    event: GalleryEvent;
    year: string;
    code: string;
    location: string;
    assets: GalleryAsset[];
  };
  onSelect: (asset: GalleryAsset) => void;
}> = ({ edition, onSelect }) => {
  const [expanded, setExpanded] = useState(false);
  const INITIAL_COUNT = 24;
  const visibleAssets = expanded ? edition.assets : edition.assets.slice(0, INITIAL_COUNT);
  const elementId = `edition-${edition.event === 'Bangladesh' ? 'bd' : 'sl'}-${edition.year}`;

  return (
    <div id={elementId} className="scroll-mt-36 space-y-8">
      {/* Event Edition Header */}
      <div className="relative overflow-hidden bg-white/10 px-6 py-8 text-white backdrop-blur-md md:px-10 shadow-sm">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(238,117,57,0.18))] pointer-events-none" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-archive-clay">
              <span className="px-3 py-1 bg-archive-clay text-white text-[12px] font-black tracking-widest uppercase">
                {edition.code}
              </span>
              <span className="text-[13px] font-black uppercase tracking-[0.35em] text-white/70">
                Intex South Asia · {edition.year}
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              Intex {edition.event} <span className="text-archive-clay">{edition.year}</span>
            </h2>
            <p className="flex items-center gap-2 text-xs md:text-sm font-medium text-white/60">
              <MapPin size={14} className="text-archive-clay" /> {edition.location}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[14px] font-black uppercase tracking-[0.3em] text-white/50">
              {edition.assets.length} Photos
            </span>
            {edition.assets.length > INITIAL_COUNT && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="px-4 py-2 bg-white/10 hover:bg-archive-clay text-white text-xs font-black uppercase tracking-widest transition-all"
              >
                {expanded ? 'Show Less' : `View All (${edition.assets.length})`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid of photos */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {visibleAssets.map((asset, index) => (
          <motion.button
            key={asset.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: (index % 8) * 0.02 }}
            onClick={() => onSelect(asset)}
            className="group relative block w-full overflow-hidden bg-white/10 text-left shadow-sm backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-white/15 hover:shadow-2xl"
          >
            <img decoding="async"
              src={asset.url}
              alt={asset.title}
              loading="lazy"
              className="block aspect-[4/3] w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-[0.68] group-hover:saturate-110"
              onError={(event) => {
                (event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(asset.title)}&background=DBD3D0&color=2F2C2C&bold=true`;
              }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(47,44,44,0)_35%,rgba(47,44,44,0.85)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-black uppercase tracking-widest text-archive-clay">
                    {edition.code}
                  </span>
                  <p className="text-xs font-black uppercase tracking-tight text-white/90">Click to expand</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center bg-white/20 backdrop-blur">
                  <Maximize2 size={13} />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {edition.assets.length > INITIAL_COUNT && !expanded && (
        <div className="text-center pt-2">
          <button
            onClick={() => setExpanded(true)}
            className="px-6 py-3 bg-white/10 hover:bg-archive-clay text-white text-xs font-black uppercase tracking-widest transition-all shadow-sm"
          >
            Load all {edition.assets.length} photos from {edition.event} {edition.year}
          </button>
        </div>
      )}
    </div>
  );
};

export default PhotoGalleryPage;
