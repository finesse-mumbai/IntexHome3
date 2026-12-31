import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { APPLICATION_FORM_PDF } from '../constants/applicationForm';
import { OFFICIAL_LINKS } from '../constants/socialFeedData';
import { motion } from 'framer-motion';
import { ArrowUp, Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from 'lucide-react';

const XIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z" />
  </svg>
);

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const brandName = 'INTEX SERIES OF EXHIBITION';
  const bannerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: '0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoadVideo) {
      videoRef.current?.play().catch(() => {});
    }
  }, [shouldLoadVideo]);

  const handleLinkClick = (link: string) => {
    if (link === 'Booth Application Form' || link === 'Application Form') {
      window.open(APPLICATION_FORM_PDF, '_blank', 'noopener,noreferrer');
    } else if (link === 'Booth Booking Enquiry') {
      navigate('/enquiry-form');
      window.scrollTo(0, 0);
    } else if (link === 'Post Show Report') {
      navigate('/#post-show-reports');
      window.scrollTo(0, 0);
    } else if (link === 'Fact Sheet') {
      navigate('/#factsheet');
      window.scrollTo(0, 0);
    } else if (link === 'Show Brochure') {
      navigate('/show-brochure');
      window.scrollTo(0, 0);
    } else if (link === 'Privacy Policy') {
      navigate('/privacy-policy');
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <section
        ref={bannerRef}
        className="relative flex h-[15vh] w-full items-center justify-center overflow-hidden bg-archive-clay md:h-[20vh]"
      >
        {shouldLoadVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover contrast-125"
          >
            <source src="/assets/website video intex  Copy 03.mp4" type="video/mp4" />
          </video>
        )}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black mix-blend-multiply px-4">
          <motion.h1
            initial={{ letterSpacing: '0.8em', opacity: 0 }}
            whileInView={{ letterSpacing: '0.05em', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="m-0 whitespace-nowrap p-0 text-center text-[4.5vw] md:text-[5.5vw] font-black leading-none text-white uppercase"
          >
            {brandName}
          </motion.h1>
        </div>
      </section>

      <footer className="relative flex flex-col overflow-hidden bg-[#0E0E10] border-t border-white/10 selection:bg-archive-clay selection:text-[#111111]" id="footer">
        <div className="relative z-10 w-full">
          {/* Row 1: Organised By | Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center justify-center px-8 py-9 md:py-11 text-center">
              <span className="mb-3 block text-[13px] font-extrabold uppercase tracking-[0.16em] text-archive-clay">
                Organised By
              </span>
              <div className="max-w-[230px]">
                <img
                  src="https://bd.intexsouthasia.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fworldexlogo.f357cfde.png&w=256&q=75"
                  alt="Worldex Logo"
                  className="h-auto w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center px-8 py-9 md:py-11 text-center">
              <span className="mb-3 block text-[13px] font-extrabold uppercase tracking-[0.16em] text-archive-clay">
                Address
              </span>
              <p className="max-w-[360px] text-[15px] font-normal leading-relaxed text-white/85">
                309, Parvati Premises, Sun Mill Complex,<br />
                Lower Parel (W), Mumbai - 400 013, India
              </p>
            </div>
          </div>

          {/* Row 2: Phone | Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10">
            <a
              href="tel:+912240376700"
              className="group flex items-center justify-center gap-3 px-8 py-5 transition-colors hover:bg-archive-clay/5"
            >
              <Phone size={18} className="text-archive-clay shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-center text-base font-semibold tracking-tight text-archive-clay md:text-[18px]">
                +(91)-(22) 40376700 - 36
              </span>
            </a>

            <a
              href="mailto:intexfair@worldexindia.com"
              className="group flex items-center justify-center gap-3 overflow-hidden px-8 py-5 transition-colors hover:bg-archive-clay/5"
            >
              <Mail size={18} className="text-archive-clay shrink-0 transition-transform duration-300 group-hover:scale-110" />
              <span className="truncate text-center text-base font-semibold lowercase tracking-tight text-archive-clay md:text-[18px]">
                intexfair@worldexindia.com
              </span>
            </a>
          </div>

          {/* Row 3: Quick Links + Socials | About Intex + Back to Top Home */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col justify-between gap-10 px-8 py-10 md:flex-row md:items-start md:px-14 md:py-12">
              <div>
                <h2 className="mb-6 text-xl font-extrabold uppercase leading-none tracking-tight text-archive-clay md:text-[24px]">
                  Quick Links
                </h2>
                <ul className="space-y-3.5">
                  {[
                    'Booth Application Form',
                    'Booth Booking Enquiry',
                    'Show Brochure',
                    'Post Show Report',
                    'Fact Sheet',
                    'Privacy Policy',
                  ].map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => handleLinkClick(link)}
                        className="group/link flex items-center gap-3 text-left text-[15px] font-normal text-white/85 transition-colors duration-300 hover:text-archive-clay"
                      >
                        <span className="h-1 w-1 rounded-full bg-white/70 transition-all duration-300 group-hover/link:w-3 group-hover/link:rounded-none group-hover/link:bg-archive-clay" />
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-row items-center gap-4 md:flex-col">
                <SocialIcon
                  href={OFFICIAL_LINKS.facebook}
                  label="Facebook"
                  icon={<Facebook size={18} />}
                />
                <SocialIcon
                  href={OFFICIAL_LINKS.twitter}
                  label="X (Twitter)"
                  icon={<XIcon size={15} />}
                />
                <SocialIcon
                  href={OFFICIAL_LINKS.instagram}
                  label="Instagram"
                  icon={<Instagram size={18} />}
                />
                <SocialIcon
                  href={OFFICIAL_LINKS.linkedin}
                  label="LinkedIn"
                  icon={<Linkedin size={18} />}
                />
                <SocialIcon
                  href={OFFICIAL_LINKS.youtube}
                  label="YouTube"
                  icon={<Youtube size={18} />}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-10 px-8 py-10 md:px-14 md:py-12">
              <div>
                <h2 className="mb-5 text-xl font-extrabold uppercase leading-none tracking-tight text-archive-clay md:text-[24px]">
                  About Intex
                </h2>
                <p className="max-w-[500px] text-[15px] font-normal leading-relaxed text-white/80">
                  Intex South Asia is a leading international textile sourcing platform connecting global textile
                  suppliers with apparel manufacturers, buying houses, brands, and trade buyers across South Asia.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  navigate('/');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Back to top and home"
                className="group flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/[0.03] px-7 py-5 text-left transition-all duration-400 hover:border-archive-clay/60 hover:bg-archive-clay/[0.08]"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.22em] text-archive-clay/90">
                    <span className="h-[2px] w-4 bg-archive-clay transition-all duration-300 group-hover:w-7" />
                    Back to Top
                  </span>
                  <span className="text-[40px] md:text-[48px] font-[1000] uppercase leading-none tracking-tight text-archive-clay transition-transform duration-300 group-hover:translate-x-1">
                    Home
                  </span>
                </div>

                <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border border-archive-clay/45 bg-archive-clay/15 text-archive-clay transition-all duration-400 group-hover:-translate-y-1 group-hover:border-archive-clay group-hover:bg-archive-clay group-hover:text-[#0E0E10] group-hover:shadow-[0_0_24px_rgba(238,117,57,0.45)]">
                  <ArrowUp className="h-5 w-5 md:h-6 md:w-6 stroke-[2.2]" />
                </div>
              </button>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="w-full border-t border-white/10 py-5 text-center">
            <p className="text-[13px] font-normal text-white/55">(c) Intex South Asia 2026 | All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
};

function SocialIcon({
  icon,
  href,
  label,
}: {
  icon: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow Intex South Asia on ${label}`}
      title={label}
      className="group/icon relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-all duration-300 hover:scale-110 hover:border-archive-clay hover:bg-archive-clay hover:text-[#0E0E10] hover:shadow-[0_0_18px_rgba(238,117,57,0.35)]"
    >
      {icon}
    </a>
  );
}

export default Footer;
