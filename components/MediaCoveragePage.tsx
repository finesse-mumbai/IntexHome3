
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Image as ImageIcon, Video, Youtube, Maximize2, Search, Database, Globe, Calendar, ArrowUpRight } from 'lucide-react';

interface MediaItem {
  id: string;
  type: 'IMAGE' | 'VIDEO';
  url: string;
  thumbnail?: string;
  title: string;
  country: string;
  year: number;
  eventName: string;
}

const MEDIA_DATA: MediaItem[] = [
  // BANGLADESH 2026
  { id: 'MC_BD_26_01', type: 'VIDEO', url: "https://www.youtube.com/embed/vXDCGmljl8c", title: "Intex Bangladesh 2026 Coverage 01", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_02', type: 'VIDEO', url: "https://www.youtube.com/embed/jzf2tTK-Ggk", title: "Intex Bangladesh 2026 Coverage 02", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_03', type: 'VIDEO', url: "https://www.youtube.com/embed/WNT2xG-OpJM", title: "Intex Bangladesh 2026 Coverage 03", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_04', type: 'VIDEO', url: "https://www.youtube.com/embed/SAXG3pYdClw", title: "Intex Bangladesh 2026 Coverage 04", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_05', type: 'VIDEO', url: "https://www.youtube.com/embed/-28Bc7-Rzg8", title: "Intex Bangladesh 2026 Coverage 05", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_06', type: 'VIDEO', url: "https://www.youtube.com/embed/SXt8v6bsHrE", title: "Intex Bangladesh 2026 Coverage 06", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },
  { id: 'MC_BD_26_07', type: 'VIDEO', url: "https://www.youtube.com/embed/x14nvIQ3ML4", title: "Intex Bangladesh 2026 Coverage 07", country: "Bangladesh", year: 2026, eventName: "Intex Bangladesh 2026" },

  // BANGLADESH 2025
  { id: 'MC_BD_25_01', type: 'VIDEO', url: "https://www.youtube.com/embed/1tH6rQob_g8?si=mDtm8eiZKY6d4Qvu", title: "Intex Bangladesh 2025 Highlights", country: "Bangladesh", year: 2025, eventName: "Intex Bangladesh 2025" },

  // BANGLADESH 2024
  { id: 'MC_BD_24_01', type: 'VIDEO', url: "https://www.youtube.com/embed/wuVEgtI1lVA", title: "Intex Bangladesh 2024 Coverage 01", country: "Bangladesh", year: 2024, eventName: "Intex Bangladesh 2024" },
  { id: 'MC_BD_24_02', type: 'VIDEO', url: "https://www.youtube.com/embed/jF5hgOrMOys", title: "Intex Bangladesh 2024 Coverage 02", country: "Bangladesh", year: 2024, eventName: "Intex Bangladesh 2024" },
  { id: 'MC_BD_24_03', type: 'VIDEO', url: "https://www.youtube.com/embed/U7EjFuynbdk", title: "Intex Bangladesh 2024 Coverage 03", country: "Bangladesh", year: 2024, eventName: "Intex Bangladesh 2024" },
  { id: 'MC_BD_24_04', type: 'VIDEO', url: "https://www.youtube.com/embed/2GRe7bpO-LQ", title: "Intex Bangladesh 2024 Coverage 04", country: "Bangladesh", year: 2024, eventName: "Intex Bangladesh 2024" },

  // BANGLADESH 2023
  { id: 'MC_BD_23_01', type: 'VIDEO', url: "https://www.youtube.com/embed/wGI9HA0n1c4", title: "Intex Bangladesh 2023 Coverage 01", country: "Bangladesh", year: 2023, eventName: "Intex Bangladesh 2023" },
  { id: 'MC_BD_23_02', type: 'VIDEO', url: "https://www.youtube.com/embed/cZ0YJsICb7U", title: "Intex Bangladesh 2023 Coverage 02", country: "Bangladesh", year: 2023, eventName: "Intex Bangladesh 2023" },
  { id: 'MC_BD_23_03', type: 'VIDEO', url: "https://www.youtube.com/embed/LHcnMNdY0-I", title: "Intex Bangladesh 2023 Coverage 03", country: "Bangladesh", year: 2023, eventName: "Intex Bangladesh 2023" },
  { id: 'MC_BD_23_04', type: 'VIDEO', url: "https://www.youtube.com/embed/qmUtepP0Q9M", title: "Intex Bangladesh 2023 Coverage 04", country: "Bangladesh", year: 2023, eventName: "Intex Bangladesh 2023" },

  // SRI LANKA 2025 IMAGES
  ...[
    { file: '1.jpg', name: 'Daily News' },
    { file: '2.jpg', name: 'Daily News' },
    { file: '3.jpg', name: 'Lankadeep' },
    { file: '4.jpg', name: 'Ceylon Today' },
    { file: '5.jpg', name: 'Daily FT' },
    { file: '6.jpg', name: 'Dinamina' },
    { file: '7.jpg', name: 'Daily Mirror' },
    { file: '8.jpg', name: 'Daily Mirror' },
    { file: '9.jpg', name: 'Dinamina' },
    { file: '10.jpg', name: 'Virakesari' },
    { file: '11.jpg', name: 'The Island' },
    { file: '12.jpg', name: 'Daily FT' },
    { file: '13.jpg', name: 'Ada Derena' },
    { file: '14.jpg', name: 'Daily Mirror' },
    { file: '15.jpg', name: 'Daily Mirror' },
  ].map((item, i) => ({
    id: `MC_SL_25_${String(i + 1).padStart(2, '0')}`,
    type: 'IMAGE' as const,
    url: `/assets/intex-srilanka/img/media-coverage/2025/${item.file}`,
    title: item.name,
    country: "Sri Lanka",
    year: 2025,
    eventName: "Intex Sri Lanka 2025"
  })),

  // SRI LANKA 2024 IMAGES
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `MC_SL_24_${String(i + 1).padStart(2, '0')}`,
    type: 'IMAGE' as const,
    url: `/assets/intex-srilanka/img/media-coverage/${i + 1}.png`,
    title: `Intex Sri Lanka 2024 Coverage ${String(i + 1).padStart(2, '0')}`,
    country: "Sri Lanka",
    year: 2024,
    eventName: "Intex Sri Lanka 2024"
  }))
];

const MediaCoveragePage: React.FC = () => {
  const navigate = useNavigate();
  const [filterLocation, setFilterLocation] = useState('ALL');
  const [filterYear, setFilterYear] = useState('ALL');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const filteredData = useMemo(() => {
    return MEDIA_DATA.filter(item => {
      const locMatch = filterLocation === 'ALL' || item.country.toUpperCase() === filterLocation.toUpperCase();
      const yearMatch = filterYear === 'ALL' || item.year.toString() === filterYear;
      return locMatch && yearMatch;
    });
  }, [filterLocation, filterYear]);

  const locations = ['ALL', 'BANGLADESH', 'SRI LANKA'];

  const years = useMemo(() => {
    const source =
      filterLocation === 'ALL'
        ? MEDIA_DATA
        : MEDIA_DATA.filter((item) => item.country.toUpperCase() === filterLocation.toUpperCase());
    const uniqueYears = Array.from(new Set(source.map((item) => item.year.toString()))).sort(
      (a, b) => Number(b) - Number(a)
    );
    return ['ALL', ...uniqueYears];
  }, [filterLocation]);

  const handleLocationChange = (loc: string) => {
    setFilterLocation(loc);
    if (filterYear !== 'ALL') {
      const hasYear = MEDIA_DATA.some(
        (item) =>
          (loc === 'ALL' || item.country.toUpperCase() === loc.toUpperCase()) &&
          item.year.toString() === filterYear
      );
      if (!hasYear) setFilterYear('ALL');
    }
  };

  const isDirectVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-20">
        <div className="flex flex-col gap-12">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-bold tracking-tight leading-[1.08] text-archive-charcoal uppercase">
              MEDIA <br />
              <span className="text-white">COVERAGE</span>
            </h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 border-y border-archive-charcoal/10 py-12">
            <div className="space-y-4">
              <span className="text-[14px] font-black tracking-widest opacity-40">Exhibition Country</span>
              <div className="flex flex-wrap gap-2">
                {locations.map(loc => (
                  <button
                    key={loc}
                    onClick={() => handleLocationChange(loc)}
                    className={`px-8 py-3 text-[14px] font-black tracking-widest border rounded-xl transition-all ${filterLocation === loc ? 'bg-archive-charcoal text-white border-archive-charcoal' : 'bg-white/60 border-archive-charcoal/10 text-archive-charcoal/50 hover:text-archive-charcoal hover:bg-white'}`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[14px] font-black tracking-widest opacity-40">Exhibition Year</span>
              <div className="flex flex-wrap gap-2">
                {years.map(yr => (
                  <button
                    key={yr}
                    onClick={() => setFilterYear(yr)}
                    className={`px-8 py-3 text-[14px] font-black tracking-widest border rounded-xl transition-all ${filterYear === yr ? 'bg-archive-clay border-archive-clay text-white' : 'bg-white/60 border-archive-charcoal/10 text-archive-charcoal/50 hover:text-archive-charcoal hover:bg-white'}`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Media */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.03 }}
                className="bg-white group relative sm:aspect-square rounded-3xl overflow-hidden flex flex-col hover:bg-archive-charcoal transition-all duration-500 cursor-pointer border border-archive-charcoal/10"
                onClick={() => setSelectedMedia(item)}
              >
                {/* Visual Content Frame */}
                <div className="flex-1 min-h-[210px] sm:min-h-0 p-3.5 pb-1.5 bg-archive-cream/40">
                  <div className="w-full h-full rounded-2xl relative overflow-hidden bg-black/5 border border-archive-charcoal/10">
                    {item.type === 'VIDEO' ? (
                      isDirectVideo(item.url) ? (
                        <video
                          src={item.url}
                          controls
                          preload="metadata"
                          className="w-full h-full object-cover bg-black"
                          onClick={(e) => e.stopPropagation()}
                        />
                      ) : (
                        <iframe
                          src={item.url}
                          title={item.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )
                    ) : (
                      <img loading="lazy" decoding="async"
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover brightness-95 group-hover:scale-105 group-hover:brightness-75 transition-all duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800';
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Info Frame */}
                <div className="shrink-0 p-4 pt-2.5 flex flex-col justify-between gap-2.5 group-hover:text-white transition-colors duration-500">
                  <div>
                    <h3 className="text-sm sm:text-base font-black tracking-tight leading-snug group-hover:text-archive-clay transition-colors duration-500 line-clamp-1">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-2.5 border-t border-archive-charcoal/10 group-hover:border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center justify-between w-full gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Globe size={12} className="text-archive-clay shrink-0" />
                        <span className="text-sm font-black uppercase truncate">{item.country}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Calendar size={12} className="text-archive-clay shrink-0" />
                        <span className="text-sm font-black">{item.year}</span>
                      </div>
                    </div>
                    <Maximize2 size={12} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredData.length === 0 && (
          <div className="py-60 flex flex-col items-center justify-center border border-dashed border-archive-charcoal/20 text-center">
            <Search size={40} className="text-archive-clay/20 mb-6" />
            <span className="text-[14px] font-black tracking-[0.5em] text-archive-charcoal/30 uppercase">NO MATCHING MEDIA RECORDS FOUND.</span>
          </div>
        )}
      </section>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-archive-charcoal/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-24"
            onClick={() => setSelectedMedia(null)}
          >
            <button className="absolute top-12 right-12 text-white/40 hover:text-white text-4xl font-light transition-colors">&times;</button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-6xl aspect-video bg-black relative group"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.type === 'VIDEO' ? (
                isDirectVideo(selectedMedia.url) ? (
                  <video
                    className="w-full h-full object-contain bg-black"
                    src={selectedMedia.url}
                    controls
                    autoPlay
                  />
                ) : (
                  <iframe
                    className="w-full h-full hover:grayscale-0 transition-all duration-700"
                    src={`${selectedMedia.url}${selectedMedia.url.includes('?') ? '&' : '?'}autoplay=1&mute=0`}
                    title={selectedMedia.title}
                    allowFullScreen
                  />
                )
              ) : (
                <img src={selectedMedia.url} className="w-full h-full object-contain" alt={selectedMedia.title} loading="lazy" decoding="async" />
              )}

              <div className="absolute -bottom-24 left-0 w-full flex justify-between items-end">
                <div className="space-y-4">
                  <span className="text-archive-clay text-[14px] font-black tracking-[0.5em] uppercase">{selectedMedia.eventName}</span>
                  <h2 className="text-[14px] md:text-base font-black text-white tracking-tighter uppercase">{selectedMedia.title.toUpperCase()}</h2>
                </div>
                <div className="flex gap-10 text-white/40 text-[14px] font-black tracking-widest">
                  <div className="flex flex-col gap-1 items-end">
                    <span className="opacity-40">Ref_ID</span>
                    <span className="text-white font-mono">{selectedMedia.id}</span>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    <span className="opacity-40">Archive_Node</span>
                    <span className="text-white">{selectedMedia.country}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-width Rectangular Media Registration Box */}
      <section className="py-20 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="bg-archive-charcoal rounded-3xl p-12 md:p-16 text-white relative overflow-hidden shadow-2xl border border-archive-charcoal/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
            <Video size={240} />
          </div>

          <div className="space-y-4 max-w-2xl relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-archive-clay"></div>
              <span className="text-archive-clay text-[14px] font-black tracking-[0.5em] uppercase">Press Desk</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black uppercase leading-[0.95]">
              Media <span className="text-archive-clay">Registration.</span>
            </h3>
            <p className="text-[14px] md:text-base font-bold tracking-widest text-white/50 leading-relaxed">
              Journalists and industry analysts may request access to our master visual server for high-fidelity assets, unedited footage, and executive interview manifests.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              onClick={() => {
                navigate('/media-registration');
                window.scrollTo(0, 0);
              }}
              className="px-10 py-5 rounded-xl bg-archive-clay text-white font-black text-[14px] tracking-[0.3em] hover:bg-white hover:text-archive-charcoal transition-all uppercase shadow-xl"
            >
              CLICK HERE FOR MEDIA REGISTRATION
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MediaCoveragePage;
