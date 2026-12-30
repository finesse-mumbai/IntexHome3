import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogIntexInmacDualPowerhousesPage() {
  return (
    <main className="min-h-screen bg-archive-cream text-archive-charcoal pt-32 pb-24 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-archive-clay hover:text-archive-charcoal transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          Back to Blogs
        </Link>

        <article className="bg-white rounded-3xl border border-archive-charcoal/10 p-6 sm:p-10 md:p-16">
          <div className="flex flex-wrap items-center gap-3 text-sm font-bold tracking-wider text-archive-charcoal/55 uppercase mb-5">
            <span className="px-3.5 py-1 rounded-full bg-archive-clay/10 text-archive-clay font-black">
              Sri Lanka · Event Preview
            </span>
            <span>•</span>
            <span>Aug 24, 2026</span>
            <span>•</span>
            <span>5 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            Intex and InMac Sri Lanka 2026:{" "}
            <span className="text-archive-clay">
              Dual Powerhouses to Drive US$8 Billion Apparel Goal
            </span>
          </h1>

          <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden mb-10 border border-archive-charcoal/10 bg-archive-cream/20">
            <img
              src="/assets/intex-srilanka/img/Blogs/new_blog_3/image_1.png"
              alt="Intex and InMac Sri Lanka"
              className="w-full h-auto block"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="intex-blog-body space-y-6 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <p className="text-lg text-archive-charcoal font-medium">
              <strong>Colombo, Sri Lanka:</strong> As Sri Lanka&apos;s apparel industry targets an ambitious US$8 billion in exports by 2030, the region&apos;s premier trade platforms return to accelerate this growth.
            </p>

            <p>
              Intex — The Premier International Textile Sourcing Show and the co-located InMac — Smart Technology &amp; Innovation in Gar-Tex Machinery will be held from 5 to 7 August 2026 at the BMICH, Colombo, uniting global textile sourcing and garment technology under one roof.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 text-left">
              An End-to-End Platform for Modernisation
            </h2>

            <p>
              Hosting over 300 international companies from 15+ countries and regions, this largest-ever edition offers a comprehensive end-to-end platform to modernise Sri Lanka&apos;s supply chain. Intex Sri Lanka will showcase upstream innovations in fibres, yarns, fabrics, accessories, and sustainable materials, connecting local manufacturers with major buyers from South Asia, ASEAN, Europe, and the Middle East.
            </p>

            <div className="my-8 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_3/image_2.png" alt="Intex Sri Lanka Floor" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>

            <p>
              Running parallel, InMac Sri Lanka tackles the industry&apos;s push for automation. Global machinery leaders will debut next-generation sewing, cutting, digital printing, and eco-friendly finishing systems designed to help factories transition into high-margin, intelligent manufacturing hubs.
            </p>

            <div className="bg-archive-cream/40 border-l-4 border-archive-clay p-6 sm:p-8 my-8 rounded-r-2xl">
              <p className="text-archive-charcoal font-bold italic text-base sm:text-lg m-0">
                &ldquo;Our largest China Pavilion and strong Indian participation reflect deep global confidence in Sri Lanka,&rdquo; says Mrs Arti Bhagat, Executive Director of Worldex India. &ldquo;By integrating global raw materials with advanced machinery, Intex and InMac provide the definitive blueprint to power Sri Lanka’s 2030 export vision&rdquo;.
              </p>
            </div>

            <div className="my-8 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_3/image_3.png" alt="Textile Innovation" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 text-left">
              Interactive Business Forum &amp; Strategic Meetings
            </h2>

            <p>
              These international B2B exhibitions will also feature the Interactive Business Forum (IBF) Seminars, exploring Circularity, Sustainability, and Digital transformation alongside Smart Manufacturing across 3 days, accompanied by dedicated B2B Interactions and Meetings for domestic and overseas trade buyers.
            </p>

            <div className="my-8 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_3/image_4.png" alt="Industry Leaders" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 text-left">
              Event Details
            </h2>
            <ul className="space-y-2 rounded-2xl bg-archive-cream/40 border border-archive-charcoal/10 p-6 text-left">
              <li><strong>Dates:</strong> 5-6-7 August 2026 (Wed to Fri)</li>
              <li><strong>Venue:</strong> Halls 1 to 6, BMICH, Colombo-7</li>
              <li><strong>Organiser:</strong> Worldex India Exhibition and Promotion Pvt. Ltd.</li>
              <li><strong>Endorsed by:</strong> SLEDB, IDB, JAAF and related industry associations of Sri Lanka</li>
            </ul>

            <div className="mt-12 p-8 sm:p-10 bg-archive-charcoal rounded-3xl text-white text-center">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">
                Experience the Future of Sourcing
              </h3>
              <p className="text-white/70 mb-7 max-w-xl mx-auto text-sm sm:text-base">
                Join the dual powerhouses driving Sri Lanka&apos;s $8 billion goal. Discover materials and machinery under one roof.
              </p>
              <Link
                to="/#buyer-registration?country=sl"
                className="inline-block px-8 py-4 bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-sm font-black uppercase tracking-[0.2em] rounded-xl transition-all"
              >
                Register as a Visitor
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
