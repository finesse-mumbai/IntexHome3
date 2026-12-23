
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText, Search, Database, ShieldCheck, History, ArrowUpRight, BarChart3, Download } from 'lucide-react';

interface PostShowReport {
  id: string;
  img: string;
  text: string;
  link: string;
  downloadUrl?: string;
  year: string;
  country: 'Sri Lanka' | 'Bangladesh' | 'India' | 'Sri Lanka & Bangladesh';
  countries: ('Sri Lanka' | 'Bangladesh' | 'India')[];
}

const REPORT_DATA: PostShowReport[] = [
  { id: 'PSR_SL_26', img: '/assets/intex-srilanka/img/postshowreport/srilanka-post-show-report-2026.jpg', text: 'Intex Sri Lanka Post Show Report 2026', link: "https://online.intexsouthasia.com/books/ansz/", year: '2026', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_BD_26', img: '/assets/intex-bangladesh/img/postshowreport/Post-Show-Report-2026.jpg', text: 'Intex Bangladesh Post Show Report 2026', link: "https://online.intexsouthasia.com/books/bkwb/", year: '2026', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_SL_25', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/POST-SHOW-REPORT-INTEX-SRILANKA-2025.jpg', text: 'Intex Sri Lanka Post Show Report 2025', link: "https://online.intexsouthasia.com/books/gfpl/", year: '2025', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_BD_25', img: '/assets/intex-bangladesh/img/postshowreport/POST-SHOW-REPORT-INTEX-BANGLADESH-2025.jpg', text: 'Intex Bangladesh Post Show Report 2025', link: "https://online.anyflip.com/qpeq/ubzu/mobile/index.html", year: '2025', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_24_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/PSR-1.png', text: 'InMac Sri Lanka Post Show Report 2024', link: "https://online.intexsouthasia.com/books/aeai/", year: '2024', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_24_02', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/Intex-Sri-Lanka-2024-Post-Show-Report-1.png', text: 'Intex Sri Lanka Post Show Report 2024', link: "https://online.intexsouthasia.com/books/criu/", year: '2024', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_24_03', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/Intex-Bangladesh-2024-Post-Show-Report-1_cover.png', text: 'Intex Bangladesh Post Show Report 2024', link: "https://online.intexsouthasia.com/books/mihj/", year: '2024', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_23_02', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2023-2.png', text: 'Intex Sri Lanka Post Show Report 2023', link: "https://online.intexsouthasia.com/books/dxkv/", year: '2023', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_23_03', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/post-report-2023.png', text: 'Intex Bangladesh Post Show Report 2023', link: "https://online.intexsouthasia.com/books/wxtm/", year: '2023', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_23_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/POST-SHOW-REPORT-INTEX-s1.jpg', text: 'Intex India Post Show Report 2023', link: "https://online.intexsouthasia.com/books/juqc/", year: '2023', country: 'India', countries: ['India'] },
  { id: 'PSR_22_02', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2022.png', text: 'Intex Bangladesh Post Show Report 2022', link: "https://online.intexsouthasia.com/books/uxcr/", year: '2022', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_22_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2022-1.png', text: 'Intex India Post Show Report 2022', link: "https://online.intexsouthasia.com/books/htkh/", year: '2022', country: 'India', countries: ['India'] },
  { id: 'PSR_21_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2021-1.png', text: 'Intex Sri Lanka Virtual Post Show Report 2021', link: "https://online.intexsouthasia.com/books/pxzd/", year: '2021', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_21_02', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2021-2.jpg', text: 'Intex Bangladesh Virtual Post Show Report 2021', link: "https://online.intexsouthasia.com/books/mwes/", year: '2021', country: 'Bangladesh', countries: ['Bangladesh'] },
  { id: 'PSR_19_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2019.png', text: 'Intex Sri Lanka & Bangladesh Post Show Report 2019', link: "https://online.intexsouthasia.com/books/lkfh/", year: '2019', country: 'Sri Lanka & Bangladesh', countries: ['Sri Lanka', 'Bangladesh'] },
  { id: 'PSR_18_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2018.png', text: 'Intex Sri Lanka Post Show Report 2018', link: "https://sl.intexsouthasia.com/assets/post-show-report/mobile/index.html#p=1", year: '2018', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_17_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2017.png', text: 'Intex Sri Lanka Post Show Report 2017', link: "https://online.intexsouthasia.com/books/mubt/", year: '2017', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_16_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2016.png', text: 'Intex Sri Lanka Post Show Report 2016', link: "https://online.anyflip.com/ovon/hmqi/mobile/index.html#p=1", year: '2016', country: 'Sri Lanka', countries: ['Sri Lanka'] },
  { id: 'PSR_15_01', img: 'https://sl.intexsouthasia.com/assets/img/postshowreport/ps-report-2015.png', text: 'Intex Sri Lanka Post Show Report 2015', link: "https://online.intexsouthasia.com/books/wmxu/", year: '2015', country: 'Sri Lanka', countries: ['Sri Lanka'] }
];

const COUNTRIES = ['ALL', 'SRI LANKA', 'BANGLADESH', 'INDIA'] as const;

const PostShowReportPage: React.FC = () => {
  const [filterCountry, setFilterCountry] = useState<string>('ALL');
  const [filterYear, setFilterYear] = useState<string>('ALL');

  const years = useMemo(() => {
    const source = filterCountry === 'ALL'
      ? REPORT_DATA
      : REPORT_DATA.filter(r => r.countries.some(c => c.toUpperCase() === filterCountry));
    const uniqueYears = Array.from(new Set(source.map(r => r.year))).sort((a, b) => Number(b) - Number(a));
    return ['ALL', ...uniqueYears];
  }, [filterCountry]);

  const handleCountryChange = (country: string) => {
    setFilterCountry(country);
    setFilterYear('ALL');
  };

  const filteredReports = useMemo(() => {
    const countryRank = (c: string) => (c.startsWith('Sri Lanka') ? 0 : c === 'Bangladesh' ? 1 : 2);
    return REPORT_DATA.filter(r => {
      const countryMatch = filterCountry === 'ALL' || r.countries.some(c => c.toUpperCase() === filterCountry);
      const yearMatch = filterYear === 'ALL' || r.year === filterYear;
      return countryMatch && yearMatch;
    }).sort((a, b) => {
      const yearDiff = Number(b.year) - Number(a.year);
      if (yearDiff !== 0) return yearDiff;
      return countryRank(a.country) - countryRank(b.country);
    });
  }, [filterCountry, filterYear]);

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-20">
        <div className="flex flex-col gap-10">
          <div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.85] text-archive-charcoal uppercase">
              POST SHOW <br className="hidden lg:inline" />
              <span className="text-white">REPORTS.</span>
            </h1>
          </div>

          {/* Country & Year Filters */}
          <div className="flex flex-col lg:flex-row gap-8 border-y border-archive-charcoal/10 py-8">
            <div className="space-y-3">
              <span className="text-[13px] font-black tracking-widest opacity-40 uppercase block">Country Edition</span>
              <div className="flex flex-wrap gap-1.5 rounded-2xl border border-archive-charcoal/10 bg-white/80 p-1.5 shadow-sm">
                {COUNTRIES.map((country) => (
                  <button
                    key={country}
                    onClick={() => handleCountryChange(country)}
                    className={`px-5 md:px-6 py-2.5 rounded-xl text-[13px] md:text-[14px] font-black tracking-widest transition-all uppercase ${filterCountry === country ? 'bg-archive-clay text-white shadow-sm' : 'text-archive-charcoal/50 hover:text-archive-charcoal hover:bg-archive-cream/40'}`}
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[13px] font-black tracking-widest opacity-40 uppercase block">Year</span>
              <div className="flex flex-wrap gap-1.5 rounded-2xl border border-archive-charcoal/10 bg-white/80 p-1.5 shadow-sm">
                {years.map((yr) => (
                  <button
                    key={yr}
                    onClick={() => setFilterYear(yr)}
                    className={`px-4 md:px-5 py-2.5 rounded-xl text-[13px] md:text-[14px] font-black tracking-widest transition-all uppercase ${filterYear === yr ? 'bg-archive-charcoal text-white shadow-sm' : 'text-archive-charcoal/50 hover:text-archive-charcoal hover:bg-archive-cream/40'}`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reports Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${filterCountry}-${filterYear}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-7"
          >
            {filteredReports.map((report, idx) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.04 }}
                className="bg-white group relative aspect-[3/4.6] rounded-[28px] overflow-hidden flex flex-col border border-archive-charcoal/10 shadow-sm hover:shadow-2xl hover:bg-archive-charcoal transition-all duration-500"
              >
                {/* Visual Frame (Clickable Cover) */}
                <a
                  href={report.downloadUrl || report.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={report.downloadUrl ? `${report.text}.pdf` : undefined}
                  className="flex-1 relative overflow-hidden bg-archive-cream/35 p-4 pb-2 transition-all duration-500 block cursor-pointer"
                  title={`Download / Open ${report.text}`}
                >
                  <div className="w-full h-full rounded-2xl border border-archive-charcoal/10 flex items-center justify-center relative overflow-hidden bg-white shadow-sm group-hover:shadow-md transition-all duration-500">
                    <img loading="lazy" decoding="async"
                      src={report.img}
                      alt={report.text}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${report.text}&background=DBD3D0&color=2F2C2C&bold=true`;
                      }}
                    />
                    <div className="absolute inset-0 bg-archive-charcoal/5 group-hover:bg-archive-charcoal/30 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-archive-clay text-white px-5 py-2.5 rounded-full text-[12px] font-black tracking-[0.2em] uppercase flex items-center gap-2 shadow-lg">
                        <Download size={14} />
                        OPEN REPORT
                      </span>
                    </div>
                  </div>
                  {/* Year & Country Badges */}
                  <div className="absolute top-6 left-6 flex items-center gap-2 z-10">
                    <div className="bg-archive-charcoal/95 backdrop-blur-sm text-white px-3.5 py-1 rounded-full text-[12px] font-mono font-black group-hover:bg-archive-clay transition-colors shadow-sm">
                      {report.year}
                    </div>
                    <div className="bg-archive-clay/95 backdrop-blur-sm text-white px-3.5 py-1 rounded-full text-[11px] font-black tracking-widest uppercase shadow-sm">
                      {report.country}
                    </div>
                  </div>
                </a>

                {/* Info Frame */}
                <div className="shrink-0 p-5 pt-4 flex flex-col justify-between gap-4 group-hover:text-white transition-colors duration-500">
                  <div>
                    <h3 className="text-lg font-black tracking-tight leading-snug text-archive-charcoal group-hover:text-white transition-colors duration-500 line-clamp-2">
                      {report.text}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-archive-charcoal/10 group-hover:border-white/10 flex justify-between items-center gap-2.5">
                    <a
                      href={report.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-4 rounded-xl bg-archive-charcoal text-white group-hover:bg-archive-clay transition-all flex items-center justify-center gap-2 text-[12px] font-black tracking-[0.16em] uppercase group/btn"
                    >
                      READ REPORT
                      <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                    <a
                      href={report.downloadUrl || report.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={report.downloadUrl ? `${report.text}.pdf` : undefined}
                      className="py-2.5 px-3.5 rounded-xl border border-archive-charcoal/15 group-hover:border-white/20 flex items-center gap-1.5 text-[12px] font-black tracking-[0.14em] text-archive-clay group-hover:text-white hover:bg-white hover:text-archive-charcoal transition-all uppercase"
                      title={`Download ${report.text}`}
                    >
                      <Download size={14} />
                      PDF
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredReports.length === 0 && (
          <div className="py-48 rounded-3xl flex flex-col items-center justify-center border border-dashed border-archive-charcoal/20 text-center">
            <Search size={40} className="text-archive-clay/20 mb-6" />
            <span className="text-[14px] font-black tracking-[0.5em] text-archive-charcoal/30 uppercase">No archive records found for selected node.</span>
          </div>
        )}
      </section>



      {/* Decorative Technical Detail */}
      <div className="h-4  relative overflow-hidden opacity-10">
        <div className="absolute inset-0"></div>
      </div>
    </div>
  );
};

export default PostShowReportPage;
