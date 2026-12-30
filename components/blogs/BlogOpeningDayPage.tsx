import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogOpeningDayPage() {
  return (
    <main className="min-h-screen bg-archive-cream text-archive-charcoal pt-32 pb-24 overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-archive-clay hover:text-archive-charcoal transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          Back to Blogs
        </Link>

        <article className="bg-white rounded-3xl border border-archive-charcoal/10 p-6 sm:p-10 md:p-16">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-wider text-archive-charcoal/55 uppercase mb-5">
            <span className="px-3.5 py-1 rounded-full bg-archive-clay/10 text-archive-clay font-black">
              Dhaka, Bangladesh
            </span>
            <span>•</span>
            <span>17 June 2026</span>
            <span>•</span>
            <span>8 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            Intex Bangladesh 2026 Set to Open in Dhaka,{" "}
            <span className="text-archive-clay">
              Bringing Global Textile Leaders Together for Sourcing, Innovation &amp; Collaboration
            </span>
          </h1>

          <div className="border-b border-archive-charcoal/10 mb-8" />

          <div className="intex-blog-body space-y-5 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <p>A new chapter in global textile sourcing is set to begin tomorrow.</p>
            <p>
              <strong>Intex Bangladesh 2026</strong>, South Asia&rsquo;s premier international textile sourcing platform, will officially open on <strong>18 June 2026</strong> at the <strong>International Convention City Bashundhara (ICCB), Dhaka</strong>, bringing together the global textile community for three days of business networking, sourcing opportunities, innovation, knowledge exchange, and cross-border collaboration.
            </p>
            <p>
              The highly anticipated exhibition will unite textile manufacturers, sourcing professionals, buyers, brands, policymakers, trade associations, and industry leaders from Bangladesh and international markets, creating a powerful platform to discover new partnerships, explore emerging solutions, and strengthen global textile supply chains.
            </p>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/opening-day1.png"
                alt="Intex Bangladesh 2026 Opening Day"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              The grand opening ceremony will take place on <strong>18 June 2026 at Hall 4, Mezzanine Level, ICCB, Dhaka</strong>, in the presence of senior government officials, diplomats, industry leaders, trade representatives, exhibitors, and buyers from Bangladesh and overseas markets.
            </p>
            <p>
              The Opening Ceremony will feature welcome remarks by <strong>Mr. Rajesh Bhagat, Chairman &amp; Managing Director, Worldex India</strong>, followed by an opening address by <strong>Mr. Murali Balkrishna, Joint Director, TEXPROCIL</strong>. Industry perspectives will be shared by <strong>Mr. Md. Abdul Hamid Pintu, President, BGBA</strong>, and <strong>Mr. Mohammed Hatem, President, BKMEA</strong>.
            </p>
            <p>
              The ceremony will also feature a special address by <strong>Mr. Nafis-Ud-Doula, Director, BGMEA &amp; Director, Impress-Newtex Composite Textiles Ltd.</strong>, followed by keynote remarks from the Guest of Honour, <strong>Mr. Abdur Rahim Khan, Additional Secretary &amp; Head of the Export Wing, Ministry of Commerce, Bangladesh</strong>.
            </p>
            <p>
              The inauguration will conclude with a ribbon-cutting ceremony, a group photograph with distinguished guests, and a VIP tour of the exhibition halls, including the official opening of the <strong>Incredible Textiles of India Pavilion at Hall 2</strong>.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              A Global Textile Marketplace Arriving in Dhaka
            </h2>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/opening-day2.png"
                alt="Global Textile Marketplace in Dhaka"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              Intex Bangladesh 2026 will feature <strong>300+ exhibitors and suppliers from more than 12 countries and regions</strong>, including <strong>India, China, Taiwan, Japan, Germany, the Netherlands, Thailand, Pakistan, Hong Kong, Uzbekistan, and Bangladesh</strong>.
            </p>
            <p>
              Spread across four dedicated exhibition halls, the exhibition will showcase the complete textile value chain &mdash; from fibres and yarns to fabrics, man-made fibres, apparel materials, trims, accessories, compliance solutions, traceability technologies, and sustainable textile innovations.
            </p>
            <p>
              At a time when global fashion and apparel supply chains are undergoing significant transformation, Intex Bangladesh 2026 will provide an important platform for businesses seeking reliable sourcing partnerships, sustainable solutions, advanced technologies, and future-ready manufacturing capabilities.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Global Pavilions Showcasing Textile Excellence
            </h2>

            <p>
              A key highlight of this edition will be the <strong>Incredible Textiles of India Pavilion</strong>, supported by leading Indian textile export promotion bodies &mdash; <strong>TEXPROCIL, MATEXIL, and PDEXCIL</strong>.
            </p>
            <p>
              The pavilion will bring together more than <strong>75 leading Indian textile companies</strong>, showcasing cotton and organic cotton textiles, man-made fibre solutions, sustainable fabrics, home textiles, and value-added sourcing innovations designed for Bangladesh and global markets.
            </p>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/opening-day3.png"
                alt="Global Pavilions at Intex Bangladesh 2026"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              The <strong>China Fashion Textiles Pavilion</strong> will feature more than <strong>70 manufacturers from China&rsquo;s key textile-producing provinces</strong>, presenting fashion fabrics, functional materials, technical textiles, garment accessories, trims, and innovative textile developments.
            </p>
            <p>
              The <strong>International Pavilion</strong> will further strengthen the global presence of the exhibition, featuring exhibitors from Taiwan, Japan, Germany, the Netherlands, Thailand, Pakistan, Hong Kong, Uzbekistan, and other textile markets. Visitors will gain access to advanced textile technologies, performance fabrics, and specialised sourcing solutions from across the world.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Shaping the Future of Textiles Through Industry Dialogue
            </h2>

            <p>
              Alongside the exhibition floor, Intex Bangladesh 2026 will host the <strong>Interactive Business Forum (IBF) Seminar Series</strong> at Hall 4 (Mezzanine Level), bringing together industry experts, global brands, manufacturers, sustainability leaders, certification bodies, and sourcing professionals.
            </p>
            <p>
              The first session, <strong>&ldquo;Scaling Sustainable Materials Across Global Supply Chains,&rdquo;</strong> organised in association with <strong>TextileGenesis</strong>, will focus on the growing importance of traceability, transparency, and digital chain-of-custody solutions in transforming global sourcing practices.
            </p>
            <p>
              The second session, <strong>&ldquo;From Factory Floor to Global Fashion Influence,&rdquo;</strong> organised in association with <strong>Fashion Business Journal</strong>, will explore Bangladesh&rsquo;s evolving role in innovation, branding, sustainability, and value-added apparel manufacturing.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Connecting Global Buyers with New Business Opportunities
            </h2>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/opening-day4.png"
                alt="Global Buyers at Intex Bangladesh 2026"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              The exhibition is expected to welcome sourcing professionals and buyer delegations from across Bangladesh as well as international markets including <strong>Sri Lanka, India, Hong Kong, China, Japan, Germany, the United Kingdom, and beyond</strong>.
            </p>
            <p>
              With a strong legacy of connecting more than <strong>70,000 buyers from over 40 countries</strong> with thousands of textile suppliers across the region, Intex continues to serve as a catalyst for business growth, stronger regional partnerships, and future-ready sourcing solutions.
            </p>
            <p>
              As the textile and apparel industry moves towards greater sustainability, innovation, transparency, and resilience, <strong>Intex Bangladesh 2026 will stand as a meeting point where global partnerships are created and the future of textiles takes shape.</strong>
            </p>
            <p>The countdown has begun.</p>
            <p>
              <strong>Welcome to Intex Bangladesh 2026 &mdash; where the world of textiles meets opportunity.</strong>
            </p>
            <p className="text-xs font-bold text-archive-clay/80 pt-2">
              #IntexBangladesh2026 #TextileIndustry #Bangladesh #GlobalSourcing #SustainableTextiles #TextileInnovation #ApparelIndustry #Manufacturing #FashionSupplyChain #Trade
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
