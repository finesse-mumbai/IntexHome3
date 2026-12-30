import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const BASE_URL = 'https://bd.intexsouthasia.com/assets/img/industrypartner/';

const INDUSTRY_PARTNERS = [
  { img: 'CITI.png', name: 'CITI India', link: 'https://citiindia.org/' },
  { img: 'JAAF.png', name: 'JAAF', link: '#' },
  { img: 'mkma.png', name: 'MKMA', link: 'https://mkma.org/' },
  { img: 'Eurocham.png', name: 'Eurocham BD', link: 'https://eurocham-bd.org/' },
  { img: 'USBCCI.png', name: 'USBCCI', link: '#' },
  { img: 'BGCCI.png', name: 'BGCCI', link: 'http://www.bgcci.com/' },
  { img: 'LABCCI.png', name: 'LABCCI', link: 'http://www.lab-chamber.com/' },
  { img: 'KBCCI.png', name: 'KBCCI', link: '#' },
  { img: 'IBCCI.png', name: 'IBCCI', link: 'http://www.ibcci.net/' },
  { img: 'BKDOA.png', name: 'BKDOA', link: 'https://www.facebook.com/BKDOA' },
  { img: 'Buyers-Council.png', name: 'Buyers Council', link: 'https://buyerscouncil.org/' },
  { img: 'TNFMA.png', name: 'TNFMA', link: 'https://www.tnfma.com/' }
];

const Partners: React.FC = () => {
  // Triple the items for a truly infinite feel
  const extendedPartners = [...INDUSTRY_PARTNERS, ...INDUSTRY_PARTNERS, ...INDUSTRY_PARTNERS];

  return (
    <section className="py-12 md:py-14 bg-archive-cream relative overflow-hidden" id="partners">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-8 relative z-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2.5px] rounded-full bg-archive-clay" />
            <span className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-archive-clay">
              Network
            </span>
          </div>
          <h2 className="font-sora text-[28px] sm:text-[40px] md:text-[50px] font-bold tracking-tight leading-[1.08] text-archive-charcoal">
            Partnership <span className="text-archive-clay">Network</span>
          </h2>
          <div className="relative w-full h-px bg-archive-charcoal/15 mt-4">
            <span className="absolute left-0 top-0 h-[3px] w-20 rounded-full bg-archive-clay -translate-y-[1px]" />
          </div>
        </div>
      </div>

      {/* The Premium Marquee Slider Area */}
      <div className="relative">
        {/* Row 1: Left to Right */}
        <div className="flex overflow-hidden relative">
          {/* Side Masks for Seamless Fade */}
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-archive-cream to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-archive-cream to-transparent z-10 pointer-events-none"></div>

          <motion.div
            className="flex py-6"
            animate={{ x: [0, "-33.333%"] }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {extendedPartners.map((partner, i) => (
              <PartnerSpecimen key={`row1-${i}`} partner={partner} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const PartnerSpecimen: React.FC<{ partner: any }> = ({ partner }) => {
  return (
    <a
      href={partner.link}
      target="_blank"
      rel="noopener noreferrer"
      className="mx-4 md:mx-6 w-48 md:w-56 h-28 border border-black/5 bg-white rounded-xl flex items-center justify-center p-6 group/specimen relative overflow-hidden transition-all duration-700"
    >
      <div className="absolute inset-x-0 bottom-0 h-1 bg-archive-clay scale-x-0 group-hover/specimen:scale-x-100 transition-transform duration-500 origin-left"></div>
      <img loading="lazy" decoding="async"
        src={`${BASE_URL}${partner.img}`}
        alt={partner.name}
        className="max-w-full max-h-full object-contain opacity-100 group-hover/specimen:scale-105 transition-all duration-700 relative z-10"
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${partner.name}&background=2F2C2C&color=DBD3D0&bold=true`;
        }}
      />
    </a>
  );
};

export default Partners;
