import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BRANDING_PDF_URL =
  '/assets/pdf/intex-branding-and-partnership-opportunities-2026.pdf';

const BrandingOpportunitiesPage: React.FC = () => {
  const navigate = useNavigate();
  const [pdfFitMode, setPdfFitMode] = useState<'FitH' | 'Fit'>('FitH');
  const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);

  useEffect(() => {
    if (!isPdfFullscreen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPdfFullscreen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPdfFullscreen]);

  return (
    <div className="bg-archive-cream text-archive-charcoal min-h-screen pt-28 pb-20 overflow-hidden selection:bg-archive-clay selection:text-white">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-8 border-b border-archive-charcoal/10">
          <div className="space-y-4">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-archive-charcoal/60 hover:text-archive-clay transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </button>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-archive-charcoal">
              BRANDING{' '}
              <span className="text-archive-clay">OPPORTUNITIES.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRANDING_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-white hover:bg-archive-charcoal text-archive-charcoal hover:text-white border border-archive-charcoal/15 text-xs font-black tracking-[0.2em] uppercase transition-all flex items-center gap-2 rounded-xl shadow-sm"
            >
              <ExternalLink size={14} />
              <span>Open PDF</span>
            </a>
            <a
              href={BRANDING_PDF_URL}
              download="intex-branding-and-partnership-opportunities-2026.pdf"
              className="px-6 py-3 bg-archive-clay hover:bg-archive-charcoal text-white text-xs font-black tracking-[0.2em] uppercase transition-all flex items-center gap-2.5 rounded-xl shadow-md"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* Modernised PDF Scroller Container */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="rounded-3xl overflow-hidden bg-archive-charcoal shadow-2xl border border-archive-charcoal/15">
          {/* Top Viewer Toolbar */}
          <div className="px-5 sm:px-8 py-4 bg-[#232020] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-archive-clay/15 border border-archive-clay/30 text-archive-clay flex items-center justify-center shrink-0">
                <BookOpen size={18} />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-white truncate">
                  Branding &amp; Partnership Opportunities
                </h2>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                  Official PDF Document
                </span>
              </div>
            </div>

            {/* Viewer Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                <button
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
                onClick={() => setIsPdfFullscreen(true)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                title="Expand Fullscreen"
              >
                <Maximize2 size={13} />
                <span>Fullscreen</span>
              </button>

              <a
                href={BRANDING_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                title="Open in New Tab"
              >
                <ExternalLink size={13} />
                <span className="hidden md:inline">New Tab</span>
              </a>

              <a
                href={BRANDING_PDF_URL}
                download="intex-branding-and-partnership-opportunities-2026.pdf"
                className="px-3.5 py-2 rounded-xl bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow"
              >
                <Download size={13} />
                <span>Download</span>
              </a>
            </div>
          </div>

          {/* Scrollable PDF Viewport */}
          <div className="relative w-full h-[80vh] min-h-[600px] max-h-[1000px] bg-[#1a1818] overflow-y-auto">
            <iframe
              key={pdfFitMode}
              src={`${BRANDING_PDF_URL}#view=${pdfFitMode}&toolbar=1&navpanes=0&scrollbar=1`}
              title="Branding & Partnership Opportunities"
              className="w-full h-full border-0 bg-[#1a1818]"
            />
          </div>
        </div>
      </section>

      {/* Fullscreen PDF Modal */}
      <AnimatePresence>
        {isPdfFullscreen && (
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
                  Branding &amp; Partnership Opportunities
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={BRANDING_PDF_URL}
                  download="intex-branding-and-partnership-opportunities-2026.pdf"
                  className="px-3.5 py-2 rounded-lg bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setIsPdfFullscreen(false)}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Minimize2 size={13} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-[#1a1818]">
              <iframe
                src={`${BRANDING_PDF_URL}#view=FitH&toolbar=1&navpanes=0&scrollbar=1`}
                title="Branding & Partnership Opportunities Fullscreen"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BrandingOpportunitiesPage;
