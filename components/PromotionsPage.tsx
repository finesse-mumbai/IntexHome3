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

const PROMOTIONS_PDF_URL = '/assets/pdf/social-media-promotions-2027.pdf';

const PromotionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [pdfFitMode, setPdfFitMode] = useState<'FitH' | 'Fit'>('FitH');
  const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pb-8 border-b border-archive-charcoal/20"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2 text-sm font-bold text-archive-charcoal/70 hover:text-archive-clay transition-colors cursor-pointer"
              >
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </button>
              <span className="text-archive-charcoal/25">·</span>
              <span className="inline-flex items-center gap-2.5 text-sm font-bold text-archive-clay">
                <span className="w-8 h-[3px] rounded-full bg-archive-clay" />
                Social Media &amp; Campaigns
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-extrabold tracking-tight leading-[1.06] text-archive-charcoal">
              Intex <span className="text-archive-clay">Promotions</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROMOTIONS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white hover:bg-archive-charcoal text-archive-charcoal hover:text-white border border-archive-charcoal/15 text-sm font-bold tracking-wide transition-colors flex items-center gap-2 shadow-sm"
            >
              <ExternalLink size={15} />
              <span>Open PDF</span>
            </a>
            <a
              href={PROMOTIONS_PDF_URL}
              download="social-media-promotions-2027.pdf"
              className="px-6 py-3 rounded-full bg-archive-clay hover:bg-archive-charcoal text-white text-sm font-bold tracking-wide transition-colors flex items-center gap-2 shadow-md"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>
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
                  Social Media Promotions 2027
                </h2>
                <span className="text-sm font-mono uppercase tracking-widest text-white/50">
                  Official PDF Document
                </span>
              </div>
            </div>

            {/* Viewer Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => setPdfFitMode('FitH')}
                  className={`px-3 py-1.5 text-sm font-bold uppercase tracking-wider rounded-lg transition-all ${pdfFitMode === 'FitH'
                      ? 'bg-white text-archive-charcoal'
                      : 'text-white/60 hover:text-white'
                    }`}
                >
                  Fit Width
                </button>
                <button
                  onClick={() => setPdfFitMode('Fit')}
                  className={`px-3 py-1.5 text-sm font-bold uppercase tracking-wider rounded-lg transition-all ${pdfFitMode === 'Fit'
                      ? 'bg-white text-archive-charcoal'
                      : 'text-white/60 hover:text-white'
                    }`}
                >
                  Fit Page
                </button>
              </div>

              <button
                onClick={() => setIsPdfFullscreen(true)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                title="Expand Fullscreen"
              >
                <Maximize2 size={13} />
                <span>Fullscreen</span>
              </button>

              <a
                href={PROMOTIONS_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                title="Open in New Tab"
              >
                <ExternalLink size={13} />
                <span className="hidden md:inline">New Tab</span>
              </a>

              <a
                href={PROMOTIONS_PDF_URL}
                download="social-media-promotions-2027.pdf"
                className="px-3.5 py-2 rounded-xl bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-sm font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow"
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
              src={`${PROMOTIONS_PDF_URL}#view=${pdfFitMode}&toolbar=1&navpanes=0&scrollbar=1`}
              title="Social Media Promotions 2027"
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
                <span className="text-sm font-black uppercase tracking-wider text-white truncate">
                  Social Media Promotions 2027
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROMOTIONS_PDF_URL}
                  download="social-media-promotions-2027.pdf"
                  className="px-3.5 py-2 rounded-lg bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-sm font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setIsPdfFullscreen(false)}
                  className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-black uppercase tracking-widest transition-all flex items-center gap-1.5"
                >
                  <Minimize2 size={13} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-[#1a1818]">
              <iframe
                src={`${PROMOTIONS_PDF_URL}#view=FitH&toolbar=1&navpanes=0&scrollbar=1`}
                title="Social Media Promotions 2027 Fullscreen"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PromotionsPage;
