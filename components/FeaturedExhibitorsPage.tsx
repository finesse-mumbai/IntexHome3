import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, MapPin, Search, X } from 'lucide-react';

interface FeaturedExhibitor {
  id: string;
  name: string;
  logo: string;
  country: string;
  category: string;
  booth: string;
}

const FEATURED_DATA: Record<string, FeaturedExhibitor[]> = {
  'BANGLADESH': [
    { id: 'FE_BD_01', name: 'Alok Industries', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Alok-Industries.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_02', name: 'Bansal Spinning Mills', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Bansal-Spinning-Mills.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_03', name: 'Credence Ecofibre', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Credence.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_04', name: 'Eco Spin Yarns', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Eco-Spin.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_05', name: 'Envision Exports', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/5-Envision-Exports-India.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_06', name: 'GEP Spinning', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/GEP-Spinning.png', country: 'Thailand', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_07', name: 'Indo Globetex', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Indo-Globetex.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_08', name: 'Jiashan Xincheng Garment Accessories', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Jiashan-Xincheng.png', country: 'China', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_09', name: 'Lahoti Overseas', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/5-Lahoti-Overseas-Limited-India.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_10', name: 'LeMerite Exports', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/LeMerite.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_11', name: 'LVW Group', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/7-LVW-Group-Co-Thailand.png', country: 'Thailand', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_12', name: 'KS Spinning Mills', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/KS-Spinning.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_13', name: 'Texmine India - KINGDOM Holdings', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/KINGDOM.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_14', name: 'Manan Textech Global', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Manan-Textech.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_15', name: 'Milan Group India', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Milan-Group.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_16', name: 'Mingda New Material', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Mingda.png', country: 'Bangladesh', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_17', name: 'M.R.Global Resources', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/M-R-global-resources.png', country: 'Bangladesh', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_18', name: 'Neeva Tradelink Llp', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Neeva-Tradelink.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_19', name: 'Ningbo Baina Fashion', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Ningbo-Baina-Fashion.png', country: 'China', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_20', name: 'Oasis Textiles', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Oasis-Textiles.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_21', name: 'Pinak Texport', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Pinak-Texport.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_22', name: 'Positex', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Positex.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_23', name: 'RSB Cottex', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/RSB.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_24', name: 'Salona Cotspin', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Salona-Cotspin.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_25', name: 'Shaoxing Keqiao Hongxing Textile', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Shaoxing-Keqiao-Hongxing.png', country: 'China', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_26', name: 'Shreeji Cotfab Ltd/Coloron Yarns', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Shreeji-Cotfab.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_27', name: 'Siddhi Sales Corp.', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Siddhi-Sales.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_28', name: 'S P Yarns', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/3-S-P-Yarns-India.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_29', name: 'Square Corporation', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/4-square-corporation-Shortcut-2.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_30', name: 'Sulochana Cotton Spinning Mills', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Sulochana.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_31', name: 'Suzhou Hong Zhi Kun Textile Science and Technology', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Suzhou-Hong-Zhi-Kun.png', country: 'China', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_32', name: 'Suzhou Xihe Textile Technology', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Suzhou-Xihe.png', country: 'China', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_33', name: 'Talisman Performance Ltd.', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Talisman-Performance.png', country: 'Bangladesh', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_34', name: 'Texperts', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Texperts.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_35', name: 'Usha Yarns', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Usha-Yarns.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_36', name: 'Velcord Textiles', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Velcord-Textiles.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_37', name: 'VP Tex Pvt. Ltd.', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/VP-Tex.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_38', name: 'Winsome Textile Industries', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Winsome.png', country: 'India', category: 'Textile', booth: 'TBA' },
    { id: 'FE_BD_39', name: 'Xiamen Fashion Knitting', logo: '/assets/intex-bangladesh/img/faeturedexhibitor/Xiamen-Fashion-Knitting.png', country: 'China', category: 'Textile', booth: 'TBA' },
  ],
  'SRI LANKA': [
    { id: 'FE_SL_01', name: 'Alpine Expo Tex', logo: '/assets/intex-srilanka/img/exhibitor-logo/Alpine.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_02', name: 'Cotton Council International', logo: '/assets/intex-srilanka/img/exhibitor-logo/Cotton-Council.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_03', name: 'Grasim Industries', logo: '/assets/intex-srilanka/img/exhibitor-logo/Grasim-Industries.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_04', name: 'Hunaram Processing', logo: '/assets/intex-srilanka/img/exhibitor-logo/Hunaram-Processing.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_05', name: 'KANODIA', logo: '/assets/intex-srilanka/img/exhibitor-logo/kanodia.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_06', name: 'MARUTI TEXPROCESS INDIA PVT. LTD.', logo: '/assets/intex-srilanka/img/exhibitor-logo/maruti.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_07', name: 'Oasis Textiles', logo: '/assets/intex-srilanka/img/exhibitor-logo/Oasis Textiles.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_08', name: 'Perfect Filament Limited', logo: '/assets/intex-srilanka/img/exhibitor-logo/perfect.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_09', name: 'PVM Enterprises', logo: '/assets/intex-srilanka/img/exhibitor-logo/PVM-Enterprises.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_10', name: 'Rasik Vatika', logo: '/assets/intex-srilanka/img/exhibitor-logo/Rasik-Vatika.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_11', name: 'RSWM Limited', logo: '/assets/intex-srilanka/img/exhibitor-logo/rswm.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_12', name: 'Sambandam Spinning Mills', logo: '/assets/intex-srilanka/img/exhibitor-logo/Sambandam Spinning Mills.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_13', name: 'Siddhi Knitfab', logo: '/assets/intex-srilanka/img/exhibitor-logo/Siddhi-Knitfab.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_14', name: 'Siyarams Silk Mills', logo: '/assets/intex-srilanka/img/exhibitor-logo/siyarams.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_15', name: 'SK Exports', logo: '/assets/intex-srilanka/img/exhibitor-logo/SK-Exports.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_16', name: 'SV Yarns', logo: '/assets/intex-srilanka/img/exhibitor-logo/Sv-Yarns-Logo.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_17', name: 'Texin India', logo: '/assets/intex-srilanka/img/exhibitor-logo/Texin India.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_18', name: 'Toplight Fabrics', logo: '/assets/intex-srilanka/img/exhibitor-logo/Toplight Fabrics Pvt Ltd.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
    { id: 'FE_SL_19', name: 'VP Tex', logo: '/assets/intex-srilanka/img/exhibitor-logo/vptex.png', country: 'Sri Lanka', category: 'Textile', booth: 'TBA' },
  ]
};

const SHOW_META: Record<string, { label: string; dates: string; venue: string }> = {
  'BANGLADESH': {
    label: 'Intex Bangladesh',
    dates: '22â€“24 June 2027',
    venue: 'ICCB, Dhaka',
  },
  'SRI LANKA': {
    label: 'Intex Sri Lanka',
    dates: '4â€“6 August 2027',
    venue: 'BMICH, Colombo',
  },
};

const FeaturedExhibitorsPage: React.FC = () => {
  const [activeShow, setActiveShow] = useState<'BANGLADESH' | 'SRI LANKA'>('BANGLADESH');
  const [searchQuery, setSearchQuery] = useState('');

  const shows: ('BANGLADESH' | 'SRI LANKA')[] = ['BANGLADESH', 'SRI LANKA'];

  const filteredExhibitors = useMemo(() => {
    const list = FEATURED_DATA[activeShow] || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.country.toLowerCase().includes(q)
    );
  }, [activeShow, searchQuery]);

  const currentMeta = SHOW_META[activeShow];

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Header Section */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col gap-8 pb-8 border-b border-archive-charcoal/20"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-10 h-[3px] bg-archive-clay rounded-full" />
                <span className="text-sm sm:text-base font-bold tracking-wide text-archive-clay">
                  Global Textile Suppliers &amp; Mills
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-extrabold tracking-tight leading-[1.08] text-archive-charcoal">
                Featured <span className="text-archive-clay">Exhibitors</span>
              </h1>
            </div>

            {/* Show Edition Switcher */}
            <div className="flex flex-col sm:flex-row gap-2 rounded-2xl border border-archive-charcoal/10 bg-white/90 p-2 shadow-sm shrink-0 w-full sm:w-auto">
              {shows.map((show) => {
                const meta = SHOW_META[show];
                const isActive = activeShow === show;
                return (
                  <button
                    key={show}
                    type="button"
                    onClick={() => {
                      setActiveShow(show);
                      setSearchQuery('');
                    }}
                    className={`px-6 py-3 rounded-xl text-left transition-all duration-300 cursor-pointer ${isActive
                      ? 'bg-archive-charcoal text-white shadow-md'
                      : 'text-archive-charcoal/70 hover:text-archive-charcoal hover:bg-archive-cream/60'
                      }`}
                  >
                    <span className="block text-sm font-bold tracking-tight">
                      {meta.label}
                    </span>
                    <span
                      className={`mt-1 flex items-center gap-1.5 text-xs font-semibold ${isActive ? 'text-archive-clay' : 'text-archive-charcoal/55'
                        }`}
                    >
                      <CalendarDays size={13} />
                      {meta.dates}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Edition Info + Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-archive-charcoal/80">
              <MapPin size={16} className="text-archive-clay shrink-0" />
              <span>
                {currentMeta.label} Â· {currentMeta.venue}
              </span>
            </div>

            <div className="relative w-full sm:w-[340px]">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-archive-charcoal/45 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search company or country..."
                aria-label="Search featured exhibitors"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-archive-charcoal/15 text-sm font-medium text-archive-charcoal placeholder:text-archive-charcoal/45 focus:outline-none focus:border-archive-clay shadow-sm transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-archive-charcoal/50 hover:text-archive-charcoal hover:bg-archive-cream/60 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Exhibitors Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeShow}-${searchQuery}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filteredExhibitors.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
                {filteredExhibitors.map((ex) => (
                  <div
                    key={ex.id}
                    className="group bg-white rounded-2xl border border-archive-charcoal/10 shadow-sm hover:shadow-xl hover:border-archive-charcoal hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full"
                  >
                    {/* Logo Studio Frame */}
                    <div className="h-[180px] p-6 bg-white flex items-center justify-center relative border-b border-archive-charcoal/5">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={ex.logo}
                        alt={ex.name}
                        className="max-w-[86%] max-h-[130px] object-contain transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(ex.name)}&background=DBD3D0&color=2F2C2C&bold=true`;
                        }}
                      />
                    </div>

                    {/* Company Details Strip */}
                    <div className="flex-1 p-5 bg-white group-hover:bg-archive-charcoal transition-colors duration-300 flex flex-col justify-between gap-3">
                      <h2 className="text-[15px] font-bold tracking-tight leading-snug text-archive-charcoal group-hover:text-white transition-colors">
                        {ex.name}
                      </h2>

                      <div className="flex items-center gap-1.5 pt-3 border-t border-archive-charcoal/10 group-hover:border-white/15">
                        <MapPin size={14} className="text-archive-clay shrink-0" />
                        <span className="text-xs font-bold tracking-wide text-archive-charcoal/65 group-hover:text-white/80 transition-colors">
                          {ex.country}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-28 rounded-3xl border border-dashed border-archive-charcoal/20 bg-white/60 flex flex-col items-center justify-center text-center px-6">
                <Search size={32} className="text-archive-clay/45 mb-4" />
                <p className="text-base font-bold text-archive-charcoal/70">
                  No Matching Exhibitors Found
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-5 px-6 py-2.5 rounded-full bg-archive-charcoal text-white text-sm font-bold tracking-wide hover:bg-archive-clay transition-colors cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
};

export default FeaturedExhibitorsPage;
