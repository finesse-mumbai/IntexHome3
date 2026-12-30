import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogLinkdinNewsletterPage() {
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
              Bangladesh · Sourcing Report
            </span>
            <span>•</span>
            <span>June 13, 2026</span>
            <span>•</span>
            <span>8 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            Top Global Buyers Visiting Intex Bangladesh 2026:{" "}
            <span className="text-archive-clay">
              Why This Textile Fair in Bangladesh Is a Must-Attend Sourcing Destination
            </span>
          </h1>

          <div className="border-b border-archive-charcoal/10 mb-8" />

          <div className="intex-blog-body space-y-5 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <p className="text-lg text-archive-charcoal font-medium leading-relaxed">
              As Bangladesh strengthens its position as the world&apos;s second-largest apparel exporting nation, the demand for innovative fabrics, sustainable materials, functional textiles, trims, accessories, and next-generation sourcing solutions continues to grow rapidly. With apparel exports exceeding USD 45 billion annually and the country supplying some of the world&apos;s biggest fashion brands, sourcing has become more strategic than ever.
            </p>

            <p>
              This is precisely why <strong>Intex Bangladesh 2026,</strong> the leading <strong>textile fair in Bangladesh</strong> and one of South Asia&apos;s most influential international sourcing exhibitions, continues to attract top manufacturers, global brands, buying houses, sourcing offices, and product development teams from around the world.
            </p>

            <p>
              Taking place in Dhaka, the exhibition will welcome leading buying organizations, apparel exporters, retailers, sourcing specialists, and product development professionals looking to identify new suppliers, innovative materials, sustainable solutions, and future-ready textile technologies.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 border-b border-archive-charcoal/10 pb-2 text-left">
              Why Top Buyers Choose Intex Bangladesh 2026
            </h2>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/linkdinnblog1.png"
                alt="Top Buyers at Intex Bangladesh 2026"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              Unlike traditional exhibitions, Intex Bangladesh brings together suppliers from India, China, Taiwan, Japan, Korea, Thailand, Pakistan, Sri Lanka, Hong Kong, Germany, Indonesia, and other textile-producing nations under one roof. For buyers, this means the opportunity to compare suppliers, evaluate innovations, discover new materials, and build strategic sourcing partnerships in a highly efficient environment.
            </p>

            <p>
              For exhibitors, it means direct access to decision-makers responsible for design, product development, sourcing, merchandising, procurement, and supply chain management.
            </p>

            <p>Let&apos;s look at some of the leading organizations expected to visit.</p>

            <div className="space-y-8 pt-2">
              <div>
                <h3 className="text-xl font-black text-archive-clay mb-2 text-left">Epyllion Group</h3>
                <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-5 border border-archive-charcoal/10 bg-archive-cream/20">
                  <img
                    src="/assets/intex-bangladesh/img/Blogs/linkdinnblog2.png"
                    alt="Epyllion Group"
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  One of Bangladesh&apos;s Largest Vertically Integrated Apparel Manufacturers
                </p>
                <p>
                  Established in 1994, Epyllion Group has evolved into one of Bangladesh&apos;s most respected apparel and textile conglomerates. With vertically integrated operations spanning textiles, knitwear, wet processing, accessories, washing, testing, and garment manufacturing, the company serves leading global retailers and fashion brands across Europe, North America, and Asia.
                </p>
                <p className="mt-4">
                  Its sourcing, merchandising, and product development teams constantly seek innovative fabrics, organic cotton solutions, sustainable materials, trims, accessories, and value-added textile products that help maintain competitiveness in international markets. Their presence at Intex demonstrates the growing demand for advanced sourcing solutions among Bangladesh&apos;s leading exporters.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-2 text-left">DBL Group</h3>
                <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-5 border border-archive-charcoal/10 bg-archive-cream/20">
                  <img
                    src="/assets/intex-bangladesh/img/Blogs/linkdinnblog3.png"
                    alt="DBL Group"
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  A Textile and Apparel Powerhouse
                </p>
                <p>
                  DBL Group is among Bangladesh&apos;s largest apparel and textile conglomerates with diversified interests spanning garments, textiles, printing, accessories, packaging, and technology businesses. Founded in 1991, the group has built a strong reputation for quality manufacturing and global sourcing partnerships.
                </p>
                <p className="mt-4">
                  As international buyers increasingly demand sustainability, innovation, compliance, and speed-to-market, companies like DBL continuously explore new fibres, fabrics, functional materials, dyes, chemicals, and manufacturing innovations. Intex provides an ideal platform for their sourcing and innovation teams to discover future-ready suppliers.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">Evince Group</h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Innovation-Driven Textile Leadership
                </p>
                <p>
                  Founded in 1983, Evince Group is one of Bangladesh&apos;s leading textile and apparel conglomerates with strengths in yarns, denim, woven fabrics, apparel manufacturing, retail, and product development. The group&apos;s vertically integrated operations allow it to respond quickly to changing fashion trends and buyer requirements.
                </p>
                <p className="mt-4">
                  As brands demand greater flexibility, sustainability, and product differentiation, Evince&apos;s design, merchandising, and sourcing teams actively seek innovative suppliers capable of supporting evolving market needs. Their participation highlights the importance of sourcing innovation in Bangladesh&apos;s apparel ecosystem.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">Li &amp; Fung</h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Connecting Global Supply Chains
                </p>
                <p>
                  Few names carry as much influence in global sourcing as Li &amp; Fung. Operating one of the world&apos;s most extensive sourcing networks, the company works closely with retailers and brands across multiple product categories.
                </p>
                <p className="mt-4">
                  At Intex Bangladesh 2026, sourcing specialists from Li &amp; Fung can explore supplier capabilities, sustainability initiatives, traceability solutions, innovative materials, and emerging textile technologies that support modern supply chain requirements.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-2 text-left">Marks &amp; Spencer</h3>
                <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-5 border border-archive-charcoal/10 bg-archive-cream/20">
                  <img
                    src="/assets/intex-bangladesh/img/Blogs/linkdinnblog4.png"
                    alt="Marks & Spencer"
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Driving Sustainable Sourcing
                </p>
                <p>
                  The iconic British retailer Marks &amp; Spencer has long maintained strong sourcing relationships within Bangladesh.
                </p>
                <p className="mt-4">
                  With increasing emphasis on responsible sourcing, traceability, recycled materials, sustainable fibres, and innovation, product development and sourcing professionals from Marks &amp; Spencer continuously evaluate suppliers capable of supporting the retailer&apos;s evolving sustainability commitments.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">J.Crew</h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Fashion-Led Product Development
                </p>
                <p>
                  American lifestyle retailer J.Crew remains focused on quality fabrics, design innovation, and premium product development.
                </p>
                <p className="mt-4">
                  Intex Bangladesh offers valuable opportunities for J.Crew&apos;s sourcing and product teams to identify suppliers offering unique fabrics, performance materials, sustainable alternatives, and fashion-forward textile developments.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-2 text-left">Next Sourcing UK</h3>
                <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-5 border border-archive-charcoal/10 bg-archive-cream/20">
                  <img
                    src="/assets/intex-bangladesh/img/Blogs/linkdinnblog5.png"
                    alt="Next Sourcing UK"
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Strategic Sourcing for Global Retail
                </p>
                <p>
                  As one of the United Kingdom&apos;s leading retail sourcing operations, Next plc continues to strengthen relationships across South Asia.
                </p>
                <p className="mt-4">
                  The company&apos;s sourcing specialists regularly seek suppliers capable of delivering quality, compliance, speed, and innovation&mdash;qualities increasingly critical in today&apos;s competitive retail environment.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">Poeticgem International</h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Fast Fashion Supply Chain Expertise
                </p>
                <p>
                  Known for its strong sourcing and manufacturing partnerships, Poeticgem Group focuses on delivering fashion products to major international retailers.
                </p>
                <p className="mt-4">
                  The company&apos;s participation reflects growing demand for new fabric developments, functional materials, sustainable sourcing options, and innovative textile solutions.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">Tchibo GmbH Bangladesh</h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  European Retail Sourcing Excellence
                </p>
                <p>
                  German retail giant Tchibo continues to strengthen sourcing operations throughout Asia.
                </p>
                <p className="mt-4">
                  Their sourcing and merchandising teams actively evaluate suppliers capable of meeting stringent European quality, sustainability, and compliance requirements, making Intex an important sourcing destination.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-1 text-left">
                  Palmal Group, Akij Group, Fakir Fashion &amp; Metro Knitting
                </h3>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Bangladesh&apos;s Manufacturing Leaders
                </p>
                <p>
                  These respected Bangladeshi manufacturing groups represent significant production capacities serving international fashion brands and retailers.
                </p>
                <p className="mt-4">
                  Their teams attend Intex to identify new suppliers, evaluate innovative textile materials, explore sustainability-focused solutions, and strengthen sourcing diversification strategies that support long-term business growth.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-archive-clay mb-2 text-left">
                  Crystal Martin &amp; Kmart Australia
                </h3>
                <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-5 border border-archive-charcoal/10 bg-archive-cream/20">
                  <img
                    src="/assets/intex-bangladesh/img/Blogs/linkdinnblog6.png"
                    alt="Crystal Martin and Kmart Australia"
                    className="w-full h-auto block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="text-sm font-semibold italic text-archive-charcoal/60 mb-3 text-left">
                  Global Brands Looking Toward South Asia
                </p>
                <p>
                  Representatives from international organizations including Crystal Martin and Kmart Australia further reinforce the exhibition&apos;s growing international appeal.
                </p>
                <p className="mt-4">
                  As sourcing requirements evolve toward performance textiles, recycled materials, MMF innovations, and traceable supply chains, these organizations continue to explore partnerships that support future market demands.
                </p>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-6 border-b border-archive-charcoal/10 pb-2 text-left">
              Why This Textile Fair in Dhaka Matters
            </h2>
            <p>
              The global apparel industry is changing rapidly. Demand for MMF fabrics, recycled fibres, functional textiles, sustainable sourcing solutions, certified supply chains, and innovative material technologies continues to rise.
            </p>
            <p>
              For exhibitors, Intex Bangladesh 2026 offers direct access to buyers who influence sourcing decisions across design, merchandising, product development, procurement, and supply chain management.
            </p>
            <p>
              For buyers, it offers an opportunity to discover suppliers from more than 12 countries, compare sourcing options, evaluate innovations, and build partnerships that drive future growth.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-6 border-b border-archive-charcoal/10 pb-2 text-left">
              Join South Asia&apos;s Premier Textile Fair in Bangladesh
            </h2>
            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-6 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/linkdinnblog7.png"
                alt="Intex Bangladesh 2026"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p>
              Whether you are a textile manufacturer, fabric supplier, yarn producer, trims supplier, dye and chemical company, sustainability solution provider, or technology innovator, <strong>Intex Bangladesh 2026</strong> is where Bangladesh&apos;s most influential buyers come to source.
            </p>
            <p>
              As the leading <strong>textile fair in Dhaka</strong> and one of the most important textile fairs in Bangladesh, Intex continues to connect global suppliers with the region&apos;s most dynamic apparel manufacturing ecosystem&mdash;creating opportunities, partnerships, and business growth across South Asia.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
