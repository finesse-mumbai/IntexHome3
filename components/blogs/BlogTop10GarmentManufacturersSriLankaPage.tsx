import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogTop10GarmentManufacturersSriLankaPage() {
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
              Sri Lanka · Industry Insight
            </span>
            <span>•</span>
            <span>Aug 24, 2026</span>
            <span>•</span>
            <span>15 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            Top 10 Garment Manufacturers in Sri Lanka:{" "}
            <span className="text-archive-clay">Leaders Driving the Industry Forward</span>
          </h1>

          <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden mb-10 border border-archive-charcoal/10 bg-archive-cream/20">
            <img
              src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_1.png"
              alt="Sri Lanka Garment Manufacturing"
              className="w-full h-auto block"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="intex-blog-body space-y-6 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal text-left">
              An Insider&apos;s Look at the Manufacturers Building an Industry
            </h2>

            <p className="text-lg text-archive-charcoal font-medium">
              I&apos;ve been following Sri Lanka&apos;s apparel sector for years now, and I can tell you—the story behind those $5 billion in exports is far more interesting than any spreadsheet suggests.
            </p>

            <p>
              Yes, the numbers are impressive: exports rising 5.42% to hit $4.57 billion in the first 11 months of 2025, an industry now eyeing $5.5 billion in 2026 and a bold $8 billion by 2030. But the real story? It&apos;s the people—the manufacturers—who have built this reputation brick by brick, stitch by stitch, factory by factory.
            </p>

            <p>
              What strikes me most is not the scale, but the conviction. These aren&apos;t factories simply chasing volume. They&apos;re innovators, pioneers, and in many cases, the architects of an entirely new model of what apparel manufacturing can be—ethical, sustainable, and deeply human.
            </p>

            <p>Let me introduce you to the ones leading the charge.</p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              MAS Holdings: Where Innovation Meets Purpose
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_1.png" alt="MAS Holdings" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              If there&apos;s one company that truly embodies the transformation of Sri Lankan apparel, it&apos;s MAS Holdings. This is South Asia&apos;s largest apparel-tech company—and I mean that in the most literal sense. They&apos;re not just sewing garments; they&apos;re building design-to-delivery solutions.
            </p>
            <p>
              With a community of over 100,000 employees, MAS has reported a 24.04% reduction in Scope 1 and 2 emissions since 2019. Forty percent of their energy now comes from renewables. They&apos;ve diverted 99% of their waste from landfills. They&apos;ve created 2.1 million opportunities through community initiatives. And just recently, they were recognised as &apos;Exporting Conglomerate of the Year&apos; at the Presidential Export Awards.
            </p>
            <p className="font-semibold text-archive-charcoal">
              They don&apos;t just talk about sustainability. They live it.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Brandix: The Net Zero Trailblazers
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_2.png" alt="Brandix" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Then there&apos;s Brandix—Sri Lanka&apos;s largest apparel manufacturer and arguably one of the most ambitious. They&apos;ve cut emissions by 84%. They&apos;ve achieved Net Zero certification across five facilities. And they&apos;re aiming to become Net Zero across all global locations by 2030—the first Sri Lankan apparel manufacturer to declare such a target.
            </p>
            <p>
              I remember talking to a sourcing head from a major European brand who told me: &ldquo;Brandix isn&apos;t just a supplier. They&apos;re a strategic partner.&rdquo; That&apos;s the kind of trust they&apos;ve built over the years. Their 90% recycling and recovery rate, over 1,000 scholarships awarded to students of employees, and their employees donating 47,000 pints of blood and supporting 140 eye camps—this goes beyond Corporate Social Responsibility. This is a community woven into the fabric of the company.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Omega Line: Europe&apos;s Partner of Choice
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_3.png" alt="Omega Line" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              For those who wonder how Sri Lanka became Europe&apos;s trusted sourcing destination, look no further than Omega Line Limited. They are Sri Lanka&apos;s largest apparel exporter to Europe, producing over 100 million garments annually from their Sandalankawa and Vavuniya operations. Last year, they were crowned the overall Best Exporter of the Year at the Presidential Export Awards—clinching three other national titles in the process.
            </p>
            <p>
              Since 1999, the Omega Line group has invested over $400 million in Sri Lanka. That&apos;s not just manufacturing; that&apos;s nation-building. They export over 200 million garments annually—bras, briefs, beachwear—and they&apos;ve done it by combining scale with an unwavering commitment to quality.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Hirdaramani: A Century of Excellence
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_4.png" alt="Hirdaramani" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Some companies are built for the moment. Others—like Hirdaramani Group—are built for the ages. With a legacy of over 100 years, Hirdaramani employs over 40,000 people across 33 factories in Sri Lanka, Bangladesh, and Vietnam. In Sri Lanka alone, they operate 20 garment factories, delivering over 5 million garments per month. They&apos;ve integrated vertically—washing, printing, embroidery—all under one roof.
            </p>
            <p>
              Here&apos;s the part that impresses me most: they became the first Sri Lankan company to secure SBTi approval for Net Zero targets. They&apos;re investing in the future of sustainable textiles through &apos;Mihila Tex&apos;, a state-of-the-art sustainable textile mill. A century of experience, and they&apos;re still leading the way.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Teejay Lanka: The Knit-Fabric Powerhouse
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_5.png" alt="Teejay Lanka" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Teejay Lanka is Sri Lanka&apos;s sole multinational knit-fabric mill—specialised, focused, and relentless in pursuit of excellence. They&apos;ve been recognised as the Best Exporter – Knitted Fabric at the Presidential Export Awards. Their renewable energy footprint has expanded to 14% of total consumption. They&apos;ve reused or recycled 3,900 tonnes of material. And they&apos;ve been appointed as the patron company for the Sustainable Supply Chain Working Group organised by the UN Global Compact Sri Lanka.
            </p>
            <p className="font-semibold text-archive-charcoal">
              For a company that employs over 2,600 people across Sri Lanka and India, that&apos;s a remarkable impact.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Hayleys Fabric: Synthetic Fabric Leaders
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_6.png" alt="Hayleys Fabric" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              If there&apos;s one segment where Sri Lanka has quietly become a global leader, it&apos;s synthetic fabrics—and Hayleys Fabric is leading that charge. They are Sri Lanka&apos;s leader in synthetic fabric manufacturing, capable of producing 2.5 million metres of fabric per month. Their annual turnover is USD 72 million.
            </p>
            <p>
              They were the first textile manufacturer in Sri Lanka to commit to the Science-Based Targets initiative (SBTi) and the first Sri Lankan company featured in a Global Organic Textile Standard (GOTS) Case Study. And they were ranked No. 1 in the Apparel and Footwear sector at the CIMA-LMD TOP 100 awards. Innovative, sustainable, and globally recognised.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Star Garments Group: Carbon Neutral Pioneers
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_7.png" alt="Star Garments" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Star Garments Group is the only group of apparel companies certified as carbon neutral across all its processes. That&apos;s not a marketing claim—that&apos;s a hard-earned reality. With over four decades of experience, Star operates 12 production facilities and employs over 10,000 people, producing approximately 1.6 million pieces monthly.
            </p>
            <p>
              Their product range is diverse—high-quality knits, wovens, sleepwear, ready-to-wear, and sportswear. They have eight LEED-certified factories, including the first passive house factory building in the world. And they won the Gold Award for Textile and Garment Sector at the NCE Export Awards. They don&apos;t just follow best practices. They set them.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Hela Apparel Holdings: The Strategic Enabler
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_8.png" alt="Hela Apparel" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Hela Apparel Holdings is a leading global apparel solutions provider employing approximately 20,000 people. Listed on the Colombo Stock Exchange, they provide end-to-end apparel solutions to international brands. They&apos;ve played a strategic role in facilitating foreign investment—including supporting Singapore&apos;s Q Collection in establishing apparel manufacturing operations in Sri Lanka.
            </p>
            <p>
              Major exporters like MAS Holdings, Brandix, Hirdaramani, Teejay Lanka, and Hela are well positioned to benefit from UK trade reforms, given their scale, international client base, and compliance-driven operations.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Concord Apparel &amp; RM Holdings: Excellence Across Categories
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_9.png" alt="Concord & RM Holdings" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Concord Apparel was recognised as the Best Exporter – Apparel Sector (Medium Scale category) at the Presidential Export Awards. Their recognition highlights excellence across two key export industries—apparel and footwear. RM Holdings is a leading apparel manufacturer specialising in intimates, casual wear, and activewear.
            </p>
            <p>
              Both companies represent the depth and diversity of Sri Lanka&apos;s manufacturing capabilities.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 text-left">
              The Bigger Picture
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_10.png" alt="The Bigger Picture" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              These manufacturers are not just producing garments—they&apos;re shaping the future of the industry. Sri Lanka&apos;s apparel sector continues to establish itself as a global benchmark for sustainability, with leading manufacturers showcasing progress across climate action, circularity, ethical practices, and community empowerment. The industry contributes over 42% of the country&apos;s total export revenue and supports nearly one million livelihoods.
            </p>
            <p>
              With the UK&apos;s DCTS reforms granting tariff-free access with 100% global raw material sourcing, EU GSP+ preferences, and reduced tariff access from 20% to 10% to the US, Sri Lankan manufacturers are poised for significant growth.
            </p>
            <p>
              The government is targeting 10–12% export growth in 2026. January exports alone showed growth exceeding 30%.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-charcoal pt-4 text-left">
              Your Gateway to Sri Lanka&apos;s Top Manufacturers
            </h2>
            <div className="my-6 rounded-2xl overflow-hidden border border-archive-charcoal/10">
              <img src="/assets/intex-srilanka/img/Blogs/new_blog_2/image_11.png" alt="Intex Sri Lanka Gateway" className="w-full h-auto" loading="lazy" decoding="async" />
            </div>
            <p>
              Intex Sri Lanka, the premier international textile sourcing exhibition, is the definitive platform where Sri Lanka&apos;s apparel sector connects with the world. For over a decade, Intex has brought together leading manufacturers, global buyers, and industry innovators under one roof.
            </p>
            <p className="font-bold text-archive-charcoal">
              Join us at Intex Sri Lanka 2026, taking place from 5–7 August 2026 at the BMICH in Colombo. This is your opportunity to meet these industry leaders face-to-face, explore their latest innovations, and build partnerships that drive growth.
            </p>
            <p className="italic text-archive-clay font-semibold">
              Secure your participation and be part of Sri Lanka&apos;s journey from $5 billion to $8 billion.
            </p>

            <div className="mt-12 p-8 sm:p-10 bg-archive-charcoal rounded-3xl text-white text-center">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">
                Build a Future-Ready Supply Chain
              </h3>
              <p className="text-white/70 mb-7 max-w-xl mx-auto text-sm sm:text-base">
                Meet these industry leaders face-to-face and build partnerships that drive growth at Intex Sri Lanka 2026.
              </p>
              <Link
                to="/#buyer-registration?country=sl"
                className="inline-block px-8 py-4 bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all"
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
