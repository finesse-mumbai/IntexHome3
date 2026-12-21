import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  MapPin,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from 'lucide-react';

interface BrochureItem {
  id: string;
  country: string;
  title: string;
  edition: string;
  tagline: string;
  dates: string;
  venue: string;
  fileSize: string;
  coverImage: string;
  pdfUrl: string;
  downloadName: string;
  gradientClass: string;
  glowClass: string;
  badgeClass: string;
  accentDotClass: string;
}

const BROCHURES: BrochureItem[] = [
  {
    id: 'bangladesh',
    country: 'Bangladesh',
    title: 'Intex Bangladesh',
    edition: 'Official Show Brochure',
    tagline: 'South Asia’s premier international textile & apparel sourcing show in Dhaka.',
    dates: '22–24 June, 2027',
    venue: 'ICCB, Dhaka, Bangladesh',
    fileSize: '4.45 MB',
    coverImage: '/assets/brochure-images/brochure-bangladesh-2026_page-0001.jpg',
    pdfUrl: '/assets/pdf/brochure-bangladesh-2026.pdf',
    downloadName: 'Intex-Bangladesh-Show-Brochure.pdf',
    gradientClass:
      'bg-gradient-to-br from-[#2F2C2C] via-[#261F1D] to-[#472515]',
    glowClass: 'bg-[#EE7539]/25',
    badgeClass:
      'bg-archive-clay/20 text-[#FFD5BF] border-archive-clay/40',
    accentDotClass: 'bg-archive-clay',
  },
  {
    id: 'srilanka',
    country: 'Sri Lanka',
    title: 'Intex Sri Lanka',
    edition: 'Official Show Brochure',
    tagline: 'Connecting global textile mills with South Asia’s high-value apparel hub in Colombo.',
    dates: '04–06 August, 2027',
    venue: 'BMICH, Colombo, Sri Lanka',
    fileSize: '3.89 MB',
    coverImage: '/assets/brochure-images/srilanka-Show-Brochure_page-0001.jpg',
    pdfUrl: '/assets/pdf/srilanka-Show-Brochure.pdf',
    downloadName: 'Intex-Sri-Lanka-Show-Brochure.pdf',
    gradientClass:
      'bg-gradient-to-br from-[#472515] via-[#2F2C2C] to-[#1C1A1A]',
    glowClass: 'bg-[#EE7539]/25',
    badgeClass:
      'bg-archive-clay/20 text-[#FFD5BF] border-archive-clay/40',
    accentDotClass: 'bg-archive-clay',
  },
  {
    id: 'indonesia',
    country: 'Indonesia',
    title: 'Intex Indonesia',
    edition: '1st Edition · Show Brochure',
    tagline: 'Expanding Intex horizons into ASEAN’s premier textile & apparel manufacturing hub in Jakarta.',
    dates: '11–13 November, 2027',
    venue: 'JICC, Jakarta, Indonesia',
    fileSize: '10.02 MB',
    coverImage: '/assets/brochure-images/indonesia-factsheet_page-0001.jpg',
    pdfUrl: '/assets/pdf/indonesia-factsheet.pdf',
    downloadName: 'Intex-Indonesia-Show-Brochure.pdf',
    gradientClass:
      'bg-gradient-to-br from-[#231D1B] via-[#3A2217] to-[#2F2C2C]',
    glowClass: 'bg-[#EE7539]/25',
    badgeClass:
      'bg-archive-clay/20 text-[#FFD5BF] border-archive-clay/40',
    accentDotClass: 'bg-archive-clay',
  },
];

const ShowBrochurePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeBrochure, setActiveBrochure] = useState<BrochureItem | null>(null);
  const [pdfFitMode, setPdfFitMode] = useState<'FitH' | 'Fit'>('FitH');
  const [fullscreenBrochure, setFullscreenBrochure] = useState<BrochureItem | null>(null);

  const viewerSectionRef = useRef<HTMLElement | null>(null);

  const openInlineReader = (brochure: BrochureItem) => {
    setActiveBrochure(brochure);
    setTimeout(() => {
      viewerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  useEffect(() => {
    if (!fullscreenBrochure) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenBrochure(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenBrochure]);

  return (
    <div className="bg-archive-cream text-archive-charcoal min-h-screen pt-28 pb-24 overflow-hidden selection:bg-archive-clay selection:text-white">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pb-10 border-b border-archive-charcoal/10">
          <div className="space-y-4">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-archive-charcoal/60 hover:text-archive-clay transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-archive-clay/10 text-archive-clay text-[11px] font-black uppercase tracking-[0.18em]">
                <Sparkles size={13} />
                Interactive Digital Editions
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.88] text-archive-charcoal">
              SHOW <span className="text-archive-clay">BROCHURES.</span>
            </h1>
          </div>

          <p className="text-sm md:text-base text-archive-charcoal/75 max-w-md leading-relaxed font-medium">
            Preview the official Intex South Asia &amp; ASEAN brochures live in-browser with our modernised PDF scroller, or download the full high-resolution PDF for offline reference.
          </p>
        </div>
      </section>

      {/* 3-Column Theme-Matched Gradient Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 lg:gap-8">
          {BROCHURES.map((brochure, idx) => {
            const isSelected = activeBrochure?.id === brochure.id;
            return (
              <motion.article
                key={brochure.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-[2rem] overflow-hidden ${brochure.gradientClass} text-white p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] border flex flex-col justify-between gap-7 group transition-all ${
                  isSelected
                    ? 'border-archive-clay ring-2 ring-archive-clay/60'
                    : 'border-white/10'
                }`}
              >
                {/* Ambient Theme Glow */}
                <div
                  className={`pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full ${brochure.glowClass} blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-700`}
                />
                <div className="pointer-events-none absolute -bottom-28 -left-24 w-72 h-72 rounded-full bg-archive-cream/10 blur-3xl opacity-60" />
                {/* Subtle Architectural Grid Pattern */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                {/* Top Card Header */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-md ${brochure.badgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${brochure.accentDotClass}`} />
                    {brochure.edition}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/75">
                    PDF · {brochure.fileSize}
                  </span>
                </div>

                {/* Title & Metadata */}
                <div className="relative z-10 space-y-2.5">
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none text-white">
                    {brochure.title}
                  </h2>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {brochure.tagline}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-semibold text-white/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-archive-clay" />
                      {brochure.dates}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-archive-clay" />
                      {brochure.venue}
                    </span>
                  </div>
                </div>

                {/* Front Cover Image Frame */}
                <div className="relative z-10 py-1">
                  <button
                    type="button"
                    onClick={() => openInlineReader(brochure)}
                    aria-label={`Read ${brochure.title} Show Brochure`}
                    className="relative w-full group/cover focus:outline-none text-left block"
                  >
                    <div className="relative mx-auto w-full max-w-[340px] aspect-[1/1.414] rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/20 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out group-hover/cover:-translate-y-2 group-hover/cover:scale-[1.02] group-hover/cover:ring-white/40">
                      {/* Book spine highlight */}
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/15 to-transparent z-20" />
                      {/* Subtle glossy reflection */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.14] z-20" />

                      <img
                        src={brochure.coverImage}
                        alt={`${brochure.title} Show Brochure Cover`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/cover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />

                      {/* Hover Read Overlay */}
                      <div className="absolute inset-0 z-30 bg-black/0 group-hover/cover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 translate-y-3 group-hover/cover:opacity-100 group-hover/cover:translate-y-0 transition-all duration-300 px-5 py-2.5 rounded-full bg-white text-archive-charcoal text-xs font-black uppercase tracking-[0.2em] shadow-xl flex items-center gap-2">
                          <BookOpen size={14} className="text-archive-clay" />
                          <span>Read Live</span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Action Buttons Bar */}
                <div className="relative z-10 pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openInlineReader(brochure)}
                    className="col-span-2 py-3.5 px-4 rounded-xl bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-xs font-black uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <BookOpen size={15} />
                    <span>Read Live</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFullscreenBrochure(brochure)}
                    className="py-3 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md text-[11px] font-black uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-1.5"
                  >
                    <Maximize2 size={13} />
                    <span>Fullscreen</span>
                  </button>

                  <a
                    href={brochure.pdfUrl}
                    download={brochure.downloadName}
                    className="py-3 px-3 rounded-xl bg-white/10 hover:bg-white text-white hover:text-archive-charcoal border border-white/15 backdrop-blur-md text-[11px] font-black uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-1.5"
                  >
                    <Download size={13} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Modernised PDF Scroller Container (Matching BrandingOpportunitiesPage Architecture) */}
      <AnimatePresence>
        {activeBrochure && (
          <motion.section
            ref={viewerSectionRef}
            key="live-pdf-scroller"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="px-6 md:px-12 max-w-[1440px] mx-auto mt-14 scroll-mt-28"
          >
            <div className="rounded-3xl overflow-hidden bg-archive-charcoal shadow-2xl border border-archive-charcoal/15">
              {/* Top Viewer Toolbar */}
              <div className="px-5 sm:px-8 py-4 bg-[#232020] border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-archive-clay/15 border border-archive-clay/30 text-archive-clay flex items-center justify-center shrink-0">
                    <BookOpen size={18} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-white truncate">
                      {activeBrochure.title} — Show Brochure
                    </h2>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                      Official PDF Document · {activeBrochure.fileSize}
                    </span>
                  </div>
                </div>

                {/* Viewer Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Quick Brochure Switcher */}
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    {BROCHURES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setActiveBrochure(b)}
                        className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                          activeBrochure.id === b.id
                            ? 'bg-archive-clay text-white'
                            : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {b.country}
                      </button>
                    ))}
                  </div>

                  {/* Fit Width / Fit Page */}
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setPdfFitMode('FitH')}
                      className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                        pdfFitMode === 'FitH'
                          ? 'bg-white text-archive-charcoal'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Fit Width
                    </button>
                    <button
                      type="button"
                      onClick={() => setPdfFitMode('Fit')}
                      className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                        pdfFitMode === 'Fit'
                          ? 'bg-white text-archive-charcoal'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Fit Page
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFullscreenBrochure(activeBrochure)}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                    title="Expand Fullscreen"
                  >
                    <Maximize2 size={13} />
                    <span>Fullscreen</span>
                  </button>

                  <a
                    href={activeBrochure.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                    title="Open in New Tab"
                  >
                    <ExternalLink size={13} />
                    <span className="hidden md:inline">New Tab</span>
                  </a>

                  <a
                    href={activeBrochure.pdfUrl}
                    download={activeBrochure.downloadName}
                    className="px-3.5 py-2 rounded-xl bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveBrochure(null)}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                    title="Close Reader"
                    aria-label="Close Reader"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* Scrollable PDF Viewport */}
              <div className="relative w-full h-[80vh] min-h-[600px] max-h-[1000px] bg-[#1a1818] overflow-y-auto">
                <iframe
                  key={`${activeBrochure.id}-${pdfFitMode}`}
                  src={`${activeBrochure.pdfUrl}#view=${pdfFitMode}&toolbar=1&navpanes=0&scrollbar=1`}
                  title={`${activeBrochure.title} Show Brochure`}
                  className="w-full h-full border-0 bg-[#1a1818]"
                />
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Fullscreen PDF Modal (Matching BrandingOpportunitiesPage Architecture) */}
      <AnimatePresence>
        {fullscreenBrochure && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-[#161414]/95 backdrop-blur-xl flex flex-col"
          >
            <div className="px-6 py-3.5 bg-[#232020] border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <BookOpen size={18} className="text-archive-clay shrink-0" />
                <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white truncate">
                  {fullscreenBrochure.title} — Show Brochure
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={fullscreenBrochure.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all hidden sm:flex items-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  <span>New Tab</span>
                </a>
                <a
                  href={fullscreenBrochure.pdfUrl}
                  download={fullscreenBrochure.downloadName}
                  className="px-3.5 py-2 rounded-lg bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setFullscreenBrochure(null)}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Minimize2 size={13} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-[#1a1818]">
              <iframe
                key={fullscreenBrochure.id}
                src={`${fullscreenBrochure.pdfUrl}#view=FitH&toolbar=1&navpanes=0&scrollbar=1`}
                title={`${fullscreenBrochure.title} Show Brochure Fullscreen`}
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShowBrochurePage;
