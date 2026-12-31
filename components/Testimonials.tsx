import React, { useState, useMemo, useCallback, memo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { exhibitorstestBD, exhibitorstestSL } from '../constants/Exhibitortestimonial';
import { buyertestBD, buyertestSL } from '../constants/Buyertestimonial';
import { Hash, ArrowLeft, ArrowRight } from 'lucide-react';
import { TestimonialItem } from '../types';

interface SpecimenPanelProps {
  testimonial: TestimonialItem;
  onNext: () => void;
  onPrev: () => void;
  label: string;
  index: number;
  isDark?: boolean;
}

const SpecimenPanel = memo(({
  testimonial,
  onNext,
  onPrev,
  label,
  index,
  isDark = true
}: SpecimenPanelProps) => (
  <div className={`w-full lg:w-1/2 flex flex-col justify-between relative p-12 md:p-16 xl:p-24 min-h-[650px] transition-colors duration-700 overflow-hidden ${isDark ? 'bg-archive-charcoal text-archive-cream border-t border-b border-archive-charcoal lg:border-r' : 'bg-archive-cream text-archive-charcoal border-archive-charcoal/5'}`}>

    {/* BACKGROUND VERTICAL CONTINUOUS MARQUEE */}
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 flex justify-center overflow-hidden ${isDark ? 'opacity-[0.045]' : 'opacity-[0.05]'}`}
    >
      <motion.div
        className="flex flex-col shrink-0 will-change-transform"
        animate={{ y: isDark ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 16, ease: 'linear', repeat: Infinity }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex flex-col shrink-0 items-center">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span
                  style={{ writingMode: 'vertical-rl' }}
                  className="text-7xl md:text-8xl xl:text-9xl font-black tracking-tighter uppercase whitespace-nowrap"
                >
                  {label} Testimonial
                </span>
                <span className="my-8 inline-block h-4 w-4 md:h-5 md:w-5 bg-current shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>

    {/* HEADER METADATA */}
    <div className={`flex justify-between items-start mb-16 relative z-10`}>
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <Hash size={14} className="text-archive-clay" />
          <span className={`text-[14px] font-black tracking-[0.2em] ${isDark ? 'text-white/40' : 'text-archive-charcoal/60'}`}>{label} </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={`text-[14px] font-mono tracking-wider border px-4 py-2.5 rounded-none font-bold transition-all duration-500 ${isDark ? 'bg-[#EE7539] text-white border-transparent shadow-[0_0_15px_rgba(238,117,57,0.3)]' : 'bg-archive-charcoal text-white border-archive-charcoal'}`}>
          {testimonial.type}
        </span>
      </div>
    </div>

    {/* MAIN CONTENT AREA */}
    <div className="flex-1 flex flex-col justify-start relative z-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-12"
        >
          {/* PREMIUM IDENTITY BLOCK */}
          <div className="flex items-start gap-10 group/img-block">
            <div className="relative">
              <div className={`w-[120px] h-[120px] overflow-hidden flex-shrink-0 border-2 relative z-10 transition-transform duration-500 group-hover/img-block:scale-105 ${isDark ? 'bg-archive-charcoal border-white/20' : 'bg-archive-cream border-archive-charcoal/20'}`}>
                <img loading="lazy" decoding="async"
                  src={testimonial.imageUrl}
                  alt={testimonial.author}
                  className="w-full h-full object-cover transition-all duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${testimonial.author || testimonial.company}&background=DBD3D0&color=2F2C2C&bold=true`;
                  }}
                />
              </div>
              {/* DECORATIVE OFFSET RECT */}
              <div className="absolute -bottom-2 -right-2 w-full h-full bg-[#EE7539] z-0"></div>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className={`text-2xl md:text-3xl font-black tracking-tight leading-[0.95] ${isDark ? 'text-white' : 'text-archive-charcoal'}`}>
                {testimonial.author}
              </h4>
              <div className="flex flex-col gap-3">
                <span className="text-[14px] font-black tracking-wider text-archive-clay">
                  {testimonial.role}
                </span>
                <span className={`text-[14px] font-bold tracking-wide leading-relaxed max-w-[200px] ${isDark ? 'text-white/40' : 'text-archive-charcoal/50'}`}>
                  {testimonial.company}
                </span>
              </div>
            </div>
          </div>

          {/* REFINED QUOTE BLOCK */}
          <div className={`relative pt-12 mt-4`}>
            <blockquote className={`text-base md:text-lg font-medium leading-[1.8] tracking-[0.1em] max-w-2xl italic relative ${isDark ? 'text-white/70' : 'text-archive-charcoal/80'}`}>
              <span className="absolute -left-8 -top-4 text-6xl text-archive-clay/10 font-black">“</span>
              {testimonial.quote}
              <span className="absolute -right-4 bottom-0 text-6xl text-archive-clay/10 font-black rotate-180">“</span>
            </blockquote>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>

    {/* FOOTER NAVIGATION */}
    <div className={`flex justify-between items-center border-t pt-10 mt-16 relative z-10 ${isDark ? 'border-white/5' : 'border-archive-charcoal/10'}`}>
      <div className="flex items-center gap-6">
        <button
          onClick={onPrev}
          aria-label="Previous testimonial"
          className={`group/nav-btn w-12 h-12 border flex items-center justify-center transition-all duration-500 bg-archive-clay hover:bg-archive-charcoal text-white border-archive-clay/20 shadow-lg hover:shadow-archive-charcoal/20`}
        >
          <ArrowLeft size={16} className="group-hover/nav-btn:-translate-x-1 transition-transform" />
        </button>
      </div>

      <button
        onClick={onNext}
        aria-label="Next testimonial"
        className={`group/nav-btn w-12 h-12 border flex items-center justify-center transition-all duration-500 bg-archive-clay hover:bg-archive-charcoal text-white border-archive-clay/20 shadow-lg hover:shadow-archive-charcoal/20`}
      >
        <ArrowRight size={16} className="group-hover/nav-btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </div>
));

SpecimenPanel.displayName = 'SpecimenPanel';

interface TestimonialsProps {
  region?: 'ALL' | 'BD' | 'SL' | 'IN';
}

const Testimonials: React.FC<TestimonialsProps> = ({ region = 'ALL' }) => {
  // Normalize BD and SL exhibitors with text testimonials
  const exhibitors = useMemo(() => {
    const bdItems = Object.entries(exhibitorstestBD).flatMap(([year, list]) => {
      return (list as any[])
        .filter((item) => Boolean(item.para && item.para.trim()))
        .map((item, i) => ({
          id: `exh-bd-${year}-${i}`,
          author: item.compnay || 'Exhibitor',
          role: item.designation || 'Representative',
          company: `Intex Bangladesh ${year}`,
          quote: item.para,
          imageUrl: item.Img,
          type: `Bangladesh ${year}`,
          regionKey: 'BD' as const,
        }));
    });

    const slItems = Object.entries(exhibitorstestSL).flatMap(([year, list]) => {
      return (list as any[])
        .filter((item) => Boolean(item.para && item.para.trim()))
        .map((item, i) => {
          const parts = (item.designation || "").split(',');
          return {
            id: `exh-sl-${year}-${i}`,
            author: parts[0]?.trim() || item.compnay || 'Exhibitor',
            role: parts[1]?.trim() || "Representative",
            company: item.compnay || "Intex Sri Lanka",
            quote: item.para,
            imageUrl: item.Img,
            type: `Sri Lanka ${year}`,
            regionKey: 'SL' as const,
          };
        });
    });

    let combined = [...slItems, ...bdItems];
    if (region === 'BD') {
      combined = bdItems;
    } else if (region === 'SL') {
      combined = slItems;
    } else if (region === 'IN') {
      combined = combined.filter(
        (item) =>
          item.role.toLowerCase().includes('india') ||
          item.company.toLowerCase().includes('india')
      );
    }

    const regionRank = (r: string) => (r === 'SL' ? 0 : r === 'BD' ? 1 : 2);
    return combined.sort((a, b) => {
      const yearA = parseInt(a.id.match(/\d{4}/)?.[0] || '0', 10);
      const yearB = parseInt(b.id.match(/\d{4}/)?.[0] || '0', 10);
      if (yearB !== yearA) return yearB - yearA;
      return regionRank(a.regionKey) - regionRank(b.regionKey);
    });
  }, [region]);

  // Normalize BD and SL buyers with text testimonials
  const buyers = useMemo(() => {
    const bd = Object.entries(buyertestBD).flatMap(([year, list]) => {
      return (list as any[])
        .filter((item) => Boolean(item.para && item.para.trim()))
        .map((item, i) => {
          const parts = (item.designation || "").split(',').map((p: string) => p.trim()).filter(Boolean);
          const startsWithName = item.compnay && parts[0]?.toLowerCase() === item.compnay.toLowerCase();
          return {
            id: `buy-bd-${year}-${i}`,
            author: item.compnay || parts[0] || 'Buyer',
            role: (startsWithName ? parts[1] : parts[0]) || "Industry Leader",
            company: (startsWithName ? parts.slice(2) : parts.slice(1)).join(', ') || `Intex Bangladesh ${year}`,
            quote: item.para,
            imageUrl: item.Img,
            type: `Bangladesh ${year}`,
            regionKey: 'BD' as const,
          };
        });
    });

    const sl = Object.entries(buyertestSL).flatMap(([year, list]) => {
      return (list as any[])
        .filter((item) => Boolean(item.para && item.para.trim()))
        .map((item, i) => {
          const parts = (item.designation || "").split(',');
          return {
            id: `buy-sl-${year}-${i}`,
            author: parts[0]?.trim() || item.compnay || 'Buyer',
            role: parts[1]?.trim() || "Industry Leader",
            company: item.compnay,
            quote: item.para,
            imageUrl: item.Img,
            type: `Sri Lanka ${year}`,
            regionKey: 'SL' as const,
          };
        });
    });

    let combined = [...sl, ...bd];
    if (region === 'BD') {
      combined = bd;
    } else if (region === 'SL') {
      combined = sl;
    } else if (region === 'IN') {
      combined = combined.filter(
        (item) =>
          item.role.toLowerCase().includes('india') ||
          item.author.toLowerCase().includes('india') ||
          item.company.toLowerCase().includes('india') ||
          item.quote.toLowerCase().includes('india')
      );
    }

    const regionRank = (r: string) => (r === 'SL' ? 0 : r === 'BD' ? 1 : 2);
    return combined.sort((a, b) => {
      const yearA = parseInt(a.id.match(/\d{4}/)?.[0] || '0', 10);
      const yearB = parseInt(b.id.match(/\d{4}/)?.[0] || '0', 10);
      if (yearB !== yearA) return yearB - yearA;
      return regionRank(a.regionKey) - regionRank(b.regionKey);
    });
  }, [region]);

  const [exhibitorActive, setExhibitorActive] = useState(0);
  const [buyerActive, setBuyerActive] = useState(0);

  useEffect(() => {
    setExhibitorActive(0);
    setBuyerActive(0);
  }, [region]);

  const handleNextExhibitor = useCallback(() => setExhibitorActive((prev) => (prev + 1) % exhibitors.length), [exhibitors.length]);
  const handlePrevExhibitor = useCallback(() => setExhibitorActive((prev) => (prev - 1 + exhibitors.length) % exhibitors.length), [exhibitors.length]);

  const handleNextBuyer = useCallback(() => setBuyerActive((prev) => (prev + 1) % buyers.length), [buyers.length]);
  const handlePrevBuyer = useCallback(() => setBuyerActive((prev) => (prev - 1 + buyers.length) % buyers.length), [buyers.length]);

  return (
    <section className="flex flex-col border-b border-archive-charcoal/5 bg-archive-cream overflow-hidden" id="testimonials">
      {/* HEADER */}
      <div className="w-full bg-white py-10 px-6 md:px-12 overflow-hidden relative group">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-[1440px] mx-auto space-y-3"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2.5px] rounded-full bg-archive-clay" />
            <span className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-archive-clay">
              Industry
            </span>
          </div>
          <h2 className="font-sora text-[28px] sm:text-[40px] md:text-[50px] font-bold tracking-tight leading-[1.08] text-archive-charcoal">
            Industry <span className="text-archive-clay">Voice</span>
          </h2>
          <div className="relative w-full h-px bg-archive-charcoal/15 mt-4">
            <span className="absolute left-0 top-0 h-[3px] w-20 rounded-full bg-archive-clay -translate-y-[1px]" />
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-archive-charcoal/5">
        {/* LEFT PANEL: EXHIBITORS */}
        {exhibitors.length > 0 && (
          <SpecimenPanel
            key={`exh-${region}`}
            testimonial={exhibitors[exhibitorActive] || exhibitors[0]}
            onNext={handleNextExhibitor}
            onPrev={handlePrevExhibitor}
            label="Exhibitor"
            index={exhibitorActive}
            isDark={true}
          />
        )}

        {/* RIGHT PANEL: BUYERS */}
        {buyers.length > 0 && (
          <SpecimenPanel
            key={`buy-${region}`}
            testimonial={buyers[buyerActive] || buyers[0]}
            onNext={handleNextBuyer}
            onPrev={handlePrevBuyer}
            label="Buyer"
            index={buyerActive}
            isDark={false}
          />
        )}
      </div>

      <style>{`
        .measuring-tape {
          background-image: repeating-linear-gradient(90deg, #2F2C2C 0, #2F2C2C 1px, transparent 1px, transparent 10px);
          background-size: 40px 100%;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
