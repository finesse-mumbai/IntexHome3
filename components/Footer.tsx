import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { APPLICATION_FORM_PDF } from '../constants/applicationForm';
import { OFFICIAL_LINKS } from '../constants/socialFeedData';
import { motion } from 'framer-motion';
import { CornerRightUp, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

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
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
            preload="none"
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

      <footer className="relative flex flex-col overflow-hidden bg-[#111111] selection:bg-archive-clay selection:text-[#111111]" id="footer">
        <div className="relative z-10 bg-[#111111]">
          <div className="relative mx-auto w-[95%]">
            <div className="grid grid-cols-1 md:grid-cols-[33%_1fr]">
              <div className="flex min-h-[260px] flex-col justify-center bg-black/10 p-10">
                <span className="mb-8 block text-[16px] font-black uppercase tracking-[0.1em] text-archive-clay">
                  Organised By
                </span>
                <div className="max-w-[280px]">
                  <img
                    src="https://bd.intexsouthasia.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fworldexlogo.f357cfde.png&w=256&q=75"
                    alt="Worldex Logo"
                    className="h-auto w-full object-contain"
                   loading="lazy" decoding="async"/>
                </div>
              </div>

              <div className="relative flex flex-col justify-between p-10  bg-black/10">
                <div className="relative z-10 max-w-[400px] pt-2">
                  <p className="text-[14px] font-normal leading-relaxed text-white/90">
                    309, Parvati Premises, Sun Mill Complex,<br />
                    Lower Parel (W), Mumbai - 400 013, India
                  </p>
                </div>

                <h1 className="absolute bottom-0 left-0 translate-y-[40%] select-none text-[18vw] font-[1000] uppercase leading-none tracking-tighter text-archive-clay md:text-[14rem]">
                  Address
                </h1>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-20 bg-[#111111] shadow-[0_-30px_60px_rgba(0,0,0,0.8)]">
          <div className="mx-auto w-[95%] bg-[#111111]">
            <div className="grid grid-cols-1 md:grid-cols-2 ">
              <a
                href="tel:+912240376700"
                className="group flex cursor-pointer items-center justify-center p-5 px-8 transition-colors hover:bg-archive-clay/5"
              >
                <span className="block text-center text-lg font-semibold tracking-tighter text-archive-clay md:text-[22px]">
                  +(91)-(22) 40376700 - 36
                </span>
              </a>
              <a
                href="mailto:intexfair@worldexindia.com"
                className="group flex cursor-pointer items-center justify-center overflow-hidden p-5 px-8 transition-colors hover:bg-archive-clay/5"
              >
                <span className="block truncate text-center text-lg font-semibold lowercase leading-none tracking-tighter text-archive-clay md:text-[22px]">
                  intexfair@worldexindia.com
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-8 bg-black/10 p-8 md:flex-row md:p-10">
                <div>
                  <h2 className="mb-6 text-2xl font-semibold uppercase leading-none tracking-tighter text-archive-clay md:text-[31px]">
                    Quick Links
                  </h2>
                  <ul className="space-y-4">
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
                          className="group/link flex items-center gap-3 text-left text-[14px] font-normal text-white transition-all duration-300 hover:text-archive-clay"
                        >
                          <span className="h-[2px] w-0 bg-archive-clay transition-all duration-300 group-hover/link:w-3"></span>
                          {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-row items-center gap-5 pt-0 md:flex-col md:pt-4">
                  <SocialIcon
                    href={OFFICIAL_LINKS.facebook}
                    label="Facebook"
                    icon={<Facebook size={20} />}
                  />
                  <SocialIcon
                    href={OFFICIAL_LINKS.twitter}
                    label="X (Twitter)"
                    icon={<XIcon size={16} />}
                  />
                  <SocialIcon
                    href={OFFICIAL_LINKS.instagram}
                    label="Instagram"
                    icon={<Instagram size={20} />}
                  />
                  <SocialIcon
                    href={OFFICIAL_LINKS.linkedin}
                    label="LinkedIn"
                    icon={<Linkedin size={20} />}
                  />
                  <SocialIcon
                    href={OFFICIAL_LINKS.youtube}
                    label="YouTube"
                    icon={<Youtube size={20} />}
                  />
                </div>
              </div>

              <div className="relative flex min-h-[380px] flex-col  bg-black/10">
                <div className="mb-28 p-8 md:p-10">
                  <h2 className="mb-5 text-2xl font-semibold uppercase leading-none tracking-tighter text-archive-clay md:text-[31px]">
                    About Intex
                  </h2>
                  <p className="mb-10 max-w-[480px] text-[14px] font-normal leading-relaxed text-white">
                    Intex South Asia is a leading international textile sourcing platform connecting global textile
                    suppliers with apparel manufacturers, buying houses, brands, and trade buyers across South Asia.
                  </p>
                </div>

                <div
                  onClick={() => {
                    navigate('/');
                    window.scrollTo(0, 0);
                  }}
                  className="group bg-black/10 absolute bottom-0 left-0 flex h-[160px] w-full cursor-pointer items-center justify-between px-14 transition-all hover:bg-black/20"
                >
                  <span className="text-[68px] font-[1000] uppercase leading-none tracking-tighter text-archive-clay">Home</span>
                  <div className="p-6 text-white transition-transform duration-500 group-hover:scale-110">
                    <CornerRightUp className="h-18 w-18 stroke-[2px]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-30 w-full py-2.5 text-center">
            <p className="text-md font-normal text-white">(c) Intex South Asia 2026 | All Rights Reserved</p>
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
      className="group/icon relative flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all duration-300 hover:scale-110 hover:bg-archive-clay hover:text-[#111] hover:shadow-[0_0_20px_rgba(238,117,57,0.35)]"
    >
      {icon}
    </a>
  );
}

export default Footer;
