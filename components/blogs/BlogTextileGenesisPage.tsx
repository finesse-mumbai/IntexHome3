import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogTextileGenesisPage() {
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
              Bangladesh · TextileGenesis
            </span>
            <span>•</span>
            <span>June 13, 2026</span>
            <span>•</span>
            <span>10 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            TextileGenesis Joins Intex Bangladesh 2026 as Official Traceability
            Partner:{" "}
            <span className="text-archive-clay">
              Advancing Transparency Across Bangladesh&apos;s Textile Supply Chain
            </span>
          </h1>

          <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden mb-10 border border-archive-charcoal/10 bg-archive-cream/20">
            <img
              src="/assets/intex-bangladesh/img/Blogs/textilegenesis.png"
              alt="TextileGenesis Official Traceability Partner"
              className="w-full h-auto block"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="intex-blog-body space-y-5 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <p>
              As Bangladesh continues to strengthen its position as one of the
              world&apos;s leading apparel manufacturing and sourcing destinations, the
              conversation around sustainability is evolving rapidly. Today,
              global brands, retailers, and consumers are looking beyond quality
              and compliance. They are seeking transparency, accountability, and
              verifiable proof of sourcing claims across the entire textile value
              chain.
            </p>
            <p>
              Recognising this growing industry need,{" "}
              <strong>
                TextileGenesis has partnered with Intex Bangladesh 2026 as the
                Official Traceability Partner
              </strong>
              , bringing digital traceability and chain-of-custody solutions to
              the forefront of one of South Asia&apos;s leading textile sourcing
              platforms.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Why Traceability Matters More Than Ever
            </h2>
            <p>
              Bangladesh is a critical part of the global apparel supply chain,
              supplying products to some of the world&apos;s largest fashion brands and
              retailers. As sourcing requirements evolve, manufacturers are
              increasingly being asked to provide verified information on fibre
              origins, material movement, sustainability credentials, and
              responsible sourcing practices.
            </p>
            <p>
              Traceability is no longer just a compliance requirement. It is
              becoming a competitive advantage.
            </p>
            <p>
              Digital traceability enables manufacturers, suppliers, brands, and
              certification bodies to create trusted and transparent supply
              chains, helping businesses strengthen customer confidence while
              meeting growing international expectations.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              TextileGenesis in Bangladesh: Driving Industry Transformation
            </h2>
            <p>
              TextileGenesis established its full-fledged operations in Bangladesh
              in 2022 and has since built a strong presence within the country&apos;s
              textile ecosystem.
            </p>
            <p>
              Beginning with traceability projects involving leading global brands
              such as H&amp;M, BESTSELLER, and Marks &amp; Spencer, TextileGenesis
              today supports more than 50 active projects across Bangladesh. The
              company works closely with brands, manufacturers, suppliers, and
              standards organisations including USCTP, Alliance, and
              OEKO-TEX&reg;.
            </p>
            <p>
              Led by a dedicated local team under the leadership of Shahana Akter
              Kiron, TextileGenesis has become a trusted partner helping supply
              chain stakeholders implement reliable digital chain-of-custody
              systems and simplify traceability adoption.
            </p>
            <p>
              With a vision to become a comprehensive traceability solution for
              the industry, the team continues to work closely with all
              stakeholders to support Bangladesh&apos;s journey towards greater
              transparency and sustainability.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Why Intex Bangladesh 2026
            </h2>
            <p>
              As South Asia&apos;s premier international textile sourcing platform,
              Intex Bangladesh brings together manufacturers, exporters, sourcing
              professionals, buying houses, brands, suppliers, innovators, and
              industry leaders from across the global textile value chain.
            </p>
            <p>
              The platform serves as an important meeting ground where discussions
              extend beyond sourcing into the future of textiles, sustainability,
              compliance, certifications, innovation, and supply chain
              transformation.
            </p>
            <p>
              Through this partnership, TextileGenesis aims to engage directly
              with industry stakeholders and contribute to building greater
              awareness around the role of traceability in creating future-ready
              supply chains.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Building the Future Together
            </h2>
            <p>
              As Bangladesh&apos;s textile and apparel sector moves towards
              higher-value manufacturing, sustainable sourcing, and global
              competitiveness, traceability will play an increasingly important
              role in building trust and strengthening market access.
            </p>
            <p>
              The partnership between TextileGenesis and Intex Bangladesh 2026
              reflects a shared commitment towards enabling a more transparent,
              connected, and responsible textile ecosystem.
            </p>

            <div className="my-6 rounded-2xl border-l-4 border-archive-clay bg-archive-cream/40 p-6 space-y-3">
              <h3 className="text-base font-black text-archive-clay">
                Amit Gautam, CEO, TextileGenesis
              </h3>
              <p className="italic font-semibold text-archive-charcoal">
                &ldquo;Bangladesh is one of the world&apos;s most important apparel sourcing
                destinations. As transparency and responsible sourcing become
                increasingly important for global brands, traceability will be a
                critical enabler for the industry&apos;s future growth. We are
                delighted to partner with Intex Bangladesh 2026 and look forward
                to engaging with industry stakeholders as they continue to build
                more transparent and resilient supply chains.&rdquo;
              </p>
            </div>

            <p>
              We look forward to welcoming the industry to Intex Bangladesh 2026
              and continuing the conversation on how traceability can help shape
              the future of global textile sourcing.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
