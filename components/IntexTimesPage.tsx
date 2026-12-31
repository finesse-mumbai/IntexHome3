import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Search, ExternalLink, Calendar, MapPin } from 'lucide-react';

interface Bulletin {
  id: string;
  year: '2026' | '2025' | '2024' | '2023';
  event: 'Bangladesh' | 'Sri Lanka';
  title: string;
  pdfLink: string;
  type: string;
}

const BULLETIN_DATA: Bulletin[] = [
  // ==================== 2026 ====================
  // BANGLADESH - 2026
  {
    id: 'IT_BD_26_01',
    year: '2026',
    event: 'Bangladesh',
    title: 'Intex Times 2026',
    pdfLink: '/assets/intex-bangladesh/pdf/intex-times-2026.pdf',
    type: 'Official Edition',
  },
  // SRI LANKA - 2026
  {
    id: 'IT_SL_26_01',
    year: '2026',
    event: 'Sri Lanka',
    title: 'Preview — Intex InMac Times 2026',
    pdfLink: '/assets/intex-srilanka/pdf/Intex-InMac-Times-2026.pdf',
    type: 'Event Preview',
  },

  // ==================== 2025 ====================
  // BANGLADESH - 2025
  {
    id: 'IT_BD_25_03',
    year: '2025',
    event: 'Bangladesh',
    title: 'Intex Times - Day 3',
    pdfLink: '/assets/intex-bangladesh/pdf/Intex-Times-Day-3-2025.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_BD_25_02',
    year: '2025',
    event: 'Bangladesh',
    title: 'Intex Times - Day 2',
    pdfLink: '/assets/intex-bangladesh/pdf/Intex-Times-Day-2-2025.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_BD_25_01',
    year: '2025',
    event: 'Bangladesh',
    title: 'Intex Times - Day 1',
    pdfLink: '/assets/intex-bangladesh/pdf/Intex-Times-Day-1-2025.pdf',
    type: 'Daily Bulletin',
  },
  // SRI LANKA - 2025
  {
    id: 'IT_SL_25_01',
    year: '2025',
    event: 'Sri Lanka',
    title: 'Preview 1 — Intex Times 2025',
    pdfLink: '/assets/intex-srilanka/pdf/Intex-Times-2025.pdf',
    type: 'Event Preview',
  },
  {
    id: 'IT_SL_25_02',
    year: '2025',
    event: 'Sri Lanka',
    title: 'Preview 2 — Intex InMac Times',
    pdfLink: '/assets/intex-srilanka/pdf/Intex-InMac-Times.pdf',
    type: 'Machinery Index',
  },

  // ==================== 2024 ====================
  // BANGLADESH - 2024
  {
    id: 'IT_BD_24_02',
    year: '2024',
    event: 'Bangladesh',
    title: 'Intex Times - Day 2 & 3',
    pdfLink: '/assets/intex-bangladesh/pdf/Intex-Times-DAY-2-2024.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_BD_24_01',
    year: '2024',
    event: 'Bangladesh',
    title: 'Intex Times - Day 1',
    pdfLink: '/assets/intex-bangladesh/pdf/Intex-Times-DAY-1-2024.pdf',
    type: 'Daily Bulletin',
  },
  // SRI LANKA - 2024
  {
    id: 'IT_SL_24_02',
    year: '2024',
    event: 'Sri Lanka',
    title: 'Intex Times - Day 2 & 3',
    pdfLink: '/assets/intex-srilanka/Images/pdf/intex-srilanka-2024-day-2.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_SL_24_01',
    year: '2024',
    event: 'Sri Lanka',
    title: 'Intex Times - Day 1',
    pdfLink: '/assets/intex-srilanka/Images/pdf/intex-srilanka-2024-day-1.pdf',
    type: 'Daily Bulletin',
  },

  // ==================== 2023 ====================
  // BANGLADESH - 2023
  {
    id: 'IT_BD_23_03',
    year: '2023',
    event: 'Bangladesh',
    title: 'Intex Times - Day 3',
    pdfLink: '/assets/intex-bangladesh/pdf/INTEX Times Bulletin 2023 - Day 3.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_BD_23_02',
    year: '2023',
    event: 'Bangladesh',
    title: 'Intex Times - Day 2',
    pdfLink: '/assets/intex-bangladesh/pdf/INTEX Times Bulletin 2023 - Day 2.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_BD_23_01',
    year: '2023',
    event: 'Bangladesh',
    title: 'Intex Times - Day 1',
    pdfLink: '/assets/intex-bangladesh/pdf/INTEX Times Bulletin 2023 - Day 1.pdf',
    type: 'Daily Bulletin',
  },
  // SRI LANKA - 2023
  {
    id: 'IT_SL_23_03',
    year: '2023',
    event: 'Sri Lanka',
    title: 'Intex Times - Day 3',
    pdfLink: '/assets/intex-srilanka/Images/pdf/INTEXTIMES 2023-DAY3.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_SL_23_02',
    year: '2023',
    event: 'Sri Lanka',
    title: 'Intex Times - Day 2',
    pdfLink: '/assets/intex-srilanka/Images/pdf/INTEXTIMES - DAY 2.pdf',
    type: 'Daily Bulletin',
  },
  {
    id: 'IT_SL_23_01',
    year: '2023',
    event: 'Sri Lanka',
    title: 'Intex Times - Day 1',
    pdfLink: '/assets/intex-srilanka/Images/pdf/INTEXTIMES - DAY 1.pdf',
    type: 'Daily Bulletin',
  },
];

const YEARS_ORDER: Array<'2026' | '2025' | '2024' | '2023'> = ['2026', '2025', '2024', '2023'];

const IntexTimesPage: React.FC = () => {
  const [activeEvent, setActiveEvent] = useState<'ALL' | 'BANGLADESH' | 'SRI LANKA'>('ALL');
  const [activeYear, setActiveYear] = useState<'ALL' | '2026' | '2025' | '2024' | '2023'>('ALL');

  const events: Array<'ALL' | 'BANGLADESH' | 'SRI LANKA'> = ['ALL', 'BANGLADESH', 'SRI LANKA'];
  const years: Array<'ALL' | '2026' | '2025' | '2024' | '2023'> = ['ALL', '2026', '2025', '2024', '2023'];

  const filteredBulletins = useMemo(() => {
    return BULLETIN_DATA.filter((item) => {
      const eventMatch = activeEvent === 'ALL' || item.event.toUpperCase() === activeEvent;
      const yearMatch = activeYear === 'ALL' || item.year === activeYear;
      return eventMatch && yearMatch;
    });
  }, [activeEvent, activeYear]);

  const groupedByYear = useMemo(() => {
    return YEARS_ORDER.map((yr) => ({
      year: yr,
      items: filteredBulletins.filter((b) => b.year === yr),
    })).filter((group) => group.items.length > 0);
  }, [filteredBulletins]);

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-16">
        <div className="flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="border-b border-archive-charcoal/20 pb-8 space-y-4"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-[3px] rounded-full bg-archive-clay" />
              <span className="text-sm sm:text-base font-bold tracking-wide text-archive-clay">
                Official Show Bulletins
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-extrabold tracking-tight leading-[1.06] text-archive-charcoal">
              Intex <span className="text-archive-clay">Times</span>
            </h1>
            <p className="text-base text-archive-charcoal/75 max-w-2xl font-medium leading-relaxed">
              Official daily show bulletins &amp; event previews across Intex Bangladesh and Intex Sri Lanka, organised by edition year and country.
            </p>
          </motion.div>

          {/* Country & Year Filters */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 border-y border-archive-charcoal/10 py-10">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-black tracking-[0.2em] uppercase text-archive-charcoal/50">
                <MapPin size={13} className="text-archive-clay" />
                Country
              </span>
              <div className="flex flex-wrap gap-2">
                {events.map((ev) => (
                  <button
                    key={ev}
                    onClick={() => setActiveEvent(ev)}
                    className={`px-6 py-3 text-sm font-black tracking-widest border rounded-xl transition-all uppercase ${activeEvent === ev
                        ? 'bg-archive-charcoal text-white border-archive-charcoal'
                        : 'bg-white/60 border-archive-charcoal/10 text-archive-charcoal/60 hover:text-archive-charcoal hover:bg-white'
                      }`}
                  >
                    {ev}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-sm font-black tracking-[0.2em] uppercase text-archive-charcoal/50">
                <Calendar size={13} className="text-archive-clay" />
                Year
              </span>
              <div className="flex flex-wrap gap-2">
                {years.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setActiveYear(yr)}
                    className={`px-6 py-3 text-sm font-black tracking-widest border rounded-xl transition-all uppercase ${activeYear === yr
                        ? 'bg-archive-clay border-archive-clay text-white'
                        : 'bg-white/60 border-archive-charcoal/10 text-archive-charcoal/60 hover:text-archive-charcoal hover:bg-white'
                      }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bulletins Distributed by Year & Country */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto min-h-[400px] space-y-20">
        <AnimatePresence mode="popLayout">
          {groupedByYear.map((group) => (
            <motion.div
              key={group.year}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="space-y-8"
            >
              {/* Year Section Header */}
              <div className="flex items-center gap-4 border-b border-archive-charcoal/15 pb-4">
                <span className="w-10 h-[3px] bg-archive-clay" />
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-archive-charcoal uppercase">
                  Intex Times <span className="text-archive-clay">{group.year}</span>
                </h2>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((bulletin, idx) => (
                  <motion.div
                    key={bulletin.id}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                      delay: idx * 0.05,
                    }}
                    className="bg-white group relative sm:aspect-square rounded-3xl overflow-hidden flex flex-col hover:bg-archive-charcoal transition-all duration-500 border border-archive-charcoal/10 shadow-sm hover:shadow-xl"
                  >
                    {/* Visual Preview Frame (PDF Preview) */}
                    <div className="flex-1 min-h-[240px] sm:min-h-0 relative overflow-hidden bg-archive-cream/40 p-4 pb-2 transition-all duration-500">
                      <div className="w-full h-full rounded-2xl border border-archive-charcoal/10 flex items-center justify-center relative overflow-hidden bg-white shadow-sm transition-all duration-500">
                        <iframe
                          src={`${bulletin.pdfLink}#view=FitH&toolbar=0&navpanes=0`}
                          className="w-full h-full border-0"
                          title={`${bulletin.event} ${bulletin.year} - ${bulletin.title}`}
                        />
                        <div className="absolute inset-0 bg-archive-charcoal/5 group-hover:bg-transparent pointer-events-none transition-colors" />
                      </div>
                    </div>

                    <div className="shrink-0 p-5 pt-3.5 flex flex-col justify-between gap-3.5 group-hover:text-white transition-colors duration-500">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-black tracking-[0.18em] text-archive-clay uppercase">
                            {bulletin.event} · {bulletin.year}
                          </span>
                          <span className="text-sm font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-archive-charcoal/5 group-hover:bg-white/10 text-archive-charcoal/70 group-hover:text-white/80 transition-colors">
                            {bulletin.type}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-archive-charcoal tracking-tight leading-snug line-clamp-1 group-hover:text-white transition-colors duration-500">
                          {bulletin.title}
                        </h3>
                      </div>

                      <div className="relative z-10 pt-3 border-t border-archive-charcoal/10 group-hover:border-white/10 flex items-center justify-between gap-2.5">
                        <a
                          href={bulletin.pdfLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-4 rounded-xl bg-archive-charcoal text-white group-hover:bg-archive-clay transition-all flex items-center justify-center gap-2 text-sm font-black tracking-[0.2em] uppercase"
                        >
                          <span>VIEW PDF</span>
                          <ExternalLink size={13} />
                        </a>
                        <a
                          href={bulletin.pdfLink}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Download ${bulletin.title}`}
                          className="p-3 rounded-xl border border-archive-charcoal/15 group-hover:border-white/20 text-archive-charcoal group-hover:text-white hover:bg-white hover:text-archive-charcoal transition-all"
                        >
                          <Download size={14} />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredBulletins.length === 0 && (
          <div className="py-48 flex flex-col items-center justify-center border border-dashed border-archive-charcoal/20 text-center">
            <Search size={40} className="text-archive-clay/30 mb-6" />
            <span className="text-[14px] font-black tracking-[0.4em] text-archive-charcoal/40 uppercase">
              NO BULLETINS INDEXED FOR SELECTED FILTER.
            </span>
          </div>
        )}
      </section>
    </div>
  );
};

export default IntexTimesPage;
