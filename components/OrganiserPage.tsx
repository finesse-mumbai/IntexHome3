import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Download, ArrowUpRight, MapPin, Calendar } from 'lucide-react';

const OrganiserPage: React.FC = () => {
  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-20 overflow-hidden">
      {/* 1. Editorial Hero Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="border-b border-archive-charcoal/20 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-1 rounded-full bg-archive-clay" />
              <span className="text-sm sm:text-base font-bold tracking-wider text-archive-clay">
                Organised By
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora md:text-[54px] font-extrabold tracking-tight leading-[1.08] text-archive-charcoal">
              Worldex India Exhibition &amp;{' '}
              <span className="text-archive-clay">Promotion Pvt. Ltd.</span>
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm sm:text-base font-medium text-archive-charcoal/80">
              <span className="inline-flex items-center gap-2">
                <Calendar size={16} className="text-archive-clay" />
                Established in 2004
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-archive-clay" />
                Headquarters: Mumbai Â· Branch Office: New Delhi
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full max-w-[280px] rounded-2xl bg-white border border-archive-charcoal/10 px-8 py-7 flex items-center justify-center shadow-sm">
              <img
                src="https://bd.intexsouthasia.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fworldexlogo.f357cfde.png&w=256&q=75"
                alt="Worldex India Logo"
                className="max-h-24 w-auto object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. About Us â€” Executive Overview (Open Cream Canvas) */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Title + High-Contrast Metrics */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h2 className="font-sora text-3xl sm:text-4xl font-bold tracking-tight text-archive-charcoal leading-tight">
                About <span className="text-archive-clay">Us</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-archive-charcoal/10 p-5 space-y-1">
                <div className="font-sora text-3xl sm:text-4xl font-bold text-archive-clay leading-none">
                  21+
                </div>
                <div className="text-sm font-bold text-archive-charcoal pt-1">
                  Years Experience
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-archive-charcoal/10 p-5 space-y-1">
                <div className="font-sora text-3xl sm:text-4xl font-bold text-archive-clay leading-none">
                  Global
                </div>
                <div className="text-sm font-bold text-archive-charcoal pt-1">
                  Expertise
                </div>
              </div>
            </div>

            {/* Flagship Exhibition Logos (2x2 Grid) */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] rounded-full bg-archive-clay" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-archive-clay">
                  Our Exhibitions
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  {
                    src: '/assets/intex-logo.png',
                    alt: 'Intex South Asia',
                    href: 'https://www.intexworldexpo.com/',
                  },
                  {
                    src: '/assets/inmac-logo.png',
                    alt: 'INMAC',
                    href: 'https://www.inmacworldexpo.com/',
                  },
                  {
                    src: '/assets/wofx-logo.png',
                    alt: 'WOFX World Furniture Expo',
                    href: 'https://www.wofxworldexpo.com/',
                  },
                  {
                    src: '/assets/Consumer-Electronics-Home-Appliances.webp',
                    alt: 'Consumer Electronics & Home Appliances',
                    href: 'https://www.ceiworldexpo.com/',
                  },
                ].map((logo) => (
                  <a
                    key={logo.alt}
                    href={logo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={logo.alt}
                    className="rounded-2xl bg-white border border-archive-charcoal/10 px-4 py-3.5 h-24 flex items-center justify-center hover:border-archive-clay/40 hover:shadow-md transition-all duration-300"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="max-h-14 max-w-full w-auto object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Verbatim Overview Paragraphs */}
          <div className="lg:col-span-8 space-y-5">
            <p className="text-base md:text-[17px] font-medium leading-[1.85] text-archive-charcoal text-justify">
              <strong className="font-extrabold text-archive-charcoal">Worldex India Exhibition &amp; Promotion Pvt. Ltd.</strong> is a vertically integrated international trade promotion company, established in 2004, with headquarters in Mumbai and a branch office in New Delhi. For more than 21 years, Worldex India has been building bridges between businesses, markets and opportunitiesâ€”connecting global suppliers with buyers and helping Indian enterprises access international markets.
            </p>
            <p className="text-base md:text-[17px] font-medium leading-[1.85] text-archive-charcoal/90 text-justify">
              Our business goes beyond organising exhibitions. We conceptualise, develop and deliver international B2B trade shows, conferences, summits, seminars, buyer-seller meets, business-matching programmes and inbound and outbound trade missions across India, South Asia and international markets. We also represent international trade bodies and exhibition organisers, working closely with governments, export councils, chambers of commerce, federations and industry associations to create meaningful business platforms.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Dark Charcoal Editorial Capabilities Band (Straight Full-Width Reading Rows) */}
      <section className="bg-archive-charcoal text-white py-14 md:py-16 mb-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 divide-y divide-white/15">
          <div className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-archive-clay">01</span>
              <h3 className="font-sora text-xl sm:text-2xl font-bold text-white tracking-tight">
                Integrated Ecosystem
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base md:text-[17px] font-normal leading-[1.85] text-white/90 text-justify">
                With an integrated in-house ecosystem covering exhibition management, sales and marketing, PR and publicity, content development, market research, creative and design, digital marketing, website and mobile-app development, logistics, production and exhibition services, Worldex India provides end-to-end solutions from concept to execution.
              </p>
            </div>
          </div>

          <div className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-archive-clay">02</span>
              <h3 className="font-sora text-xl sm:text-2xl font-bold text-white tracking-tight">
                Digital &amp; Trade Platforms
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base md:text-[17px] font-normal leading-[1.85] text-white/90 text-justify">
                Our capabilities also extend into trade publications, e-commerce and digital business platforms, enabling businesses to remain connected beyond the physical exhibition floor. Through technology-led initiatives and business-matching solutions, we continue to build new ways for companies to discover partners, generate leads and expand their international networks.
              </p>
            </div>
          </div>

          <div className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-archive-clay">03</span>
              <h3 className="font-sora text-xl sm:text-2xl font-bold text-white tracking-tight">
                Global Trade Bodies
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base md:text-[17px] font-normal leading-[1.85] text-white/90 text-justify">
                Over the years, Worldex India has built strong relationships with leading international organisations and trade bodies, including Hong Kong Trade Development Council (HKTDC), Taiwan Textile Federation (TTF) and China Council for the Promotion of International Trade (CCPIT), among others. These partnerships, combined with our regional network and industry relationships, enable us to open doors to new markets and create opportunities that extend well beyond the exhibition itself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Market Access Statement + Classical Pill CTAs */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="w-10 h-[2px] bg-archive-clay" />
            <h3 className="font-sora text-2xl sm:text-3xl font-bold tracking-tight text-archive-charcoal leading-snug">
              We Don&apos;t Just Organise Events.{' '}
              <span className="text-archive-clay block mt-1">We Create Market Access.</span>
            </h3>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base md:text-[17px] font-medium leading-[1.85] text-archive-charcoal/90 text-justify">
              From bringing international suppliers into high-growth South Asian markets to taking Indian businesses into emerging and developed global markets, Worldex India exists to create genuine connections, generate business opportunities and turn international trade potential into real-world partnerships.
            </p>
          </div>
        </div>

        {/* Open Editorial Closing Quote */}
        <div className="border-y border-archive-charcoal/20 py-8 md:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <p className="font-sora text-lg sm:text-xl md:text-2xl font-bold text-archive-charcoal leading-snug max-w-3xl">
            21+ years. Global networks. Integrated capabilities. One purpose â€”{' '}
            <span className="text-archive-clay">to connect businesses to the world.</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="https://www.worldexindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-archive-clay hover:bg-archive-charcoal text-white text-sm font-bold tracking-wide transition-colors shadow-sm"
            >
              <Globe size={16} />
              <span>Visit Website</span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href="/assets/pdf/worldex-india-profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border-2 border-archive-charcoal text-archive-charcoal hover:bg-archive-charcoal hover:text-white text-sm font-bold tracking-wide transition-colors"
            >
              <Download size={16} />
              <span>Company Profile</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrganiserPage;
