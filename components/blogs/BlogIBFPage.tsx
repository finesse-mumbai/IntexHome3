import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BlogIBFPage() {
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
              Bangladesh · IBF
            </span>
            <span>•</span>
            <span>17 June 2026</span>
            <span>•</span>
            <span>8 min read</span>
          </div>

          <h1 className="font-sora text-3xl md:text-5xl font-bold text-archive-charcoal leading-tight mb-8">
            IBF Seminar Series:{" "}
            <span className="text-archive-clay">
              The Conversations Shaping the Future of Fashion at Intex Bangladesh 2026
            </span>
          </h1>

          <div className="border-b border-archive-charcoal/10 mb-8" />

          <div className="intex-blog-body space-y-5 text-base sm:text-base text-archive-charcoal/85 leading-[1.85] text-justify">
            <p>The textile and apparel industry is standing at a defining moment.</p>
            <p>
              For decades, success was measured by production capacity, cost efficiency, and speed to market. Today, the conversation has changed. Brands are asking different questions. Consumers are demanding greater accountability. Regulators are introducing stricter compliance frameworks. Investors are looking closely at sustainability performance. And technology is reshaping the way supply chains operate.
            </p>
            <p>
              In this new reality, the winners will not simply be those who manufacture more. They will be those who can demonstrate transparency, build trust, create value, and adapt faster than the market itself.
            </p>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/IBFblog1.png"
                alt="IBF Seminar Series Intex Bangladesh 2026"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              This is precisely why the Interactive Business Forum (IBF) at Intex Bangladesh 2026 has been designed around two themes that are increasingly influencing the future of global textile sourcing and apparel manufacturing.
            </p>
            <p>
              Over two days, industry leaders, sustainability experts, sourcing professionals, brands, manufacturers, and innovators will come together to discuss some of the most important challenges and opportunities facing the sector today.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Day 1: Advancing Traceability &amp; Sustainable Sourcing Across Global Supply Chains
            </h2>
            <h3 className="text-base sm:text-lg font-bold text-archive-charcoal text-left">
              In Association with TextileGenesis
            </h3>
            <p className="rounded-2xl bg-archive-cream/40 border border-archive-charcoal/10 p-4 font-semibold text-archive-charcoal text-left">
              18 June 2026
              <br />
              3:30 PM &ndash; 6:00 PM
              <br />
              Hall 4 (Mezzanine Level), ICCB, Dhaka
            </p>
            <p>Sustainability is no longer a marketing initiative.</p>
            <p>It has become a business requirement.</p>
            <p>
              Across Europe, North America, and key global markets, brands are facing increasing pressure to prove where their products come from, how they are made, and whether they meet environmental and social responsibility standards.
            </p>
            <p>
              This growing focus on transparency is driving demand for traceability solutions that can track materials throughout the supply chain &mdash; from fibre to finished product.
            </p>
            <p>The question facing manufacturers today is no longer whether traceability matters.</p>
            <p>The question is whether businesses are prepared for the future that traceability is creating.</p>
            <p>
              The Day 1 discussion will explore how digital technologies, certification systems, data-driven sourcing practices, and collaborative supply chains are helping companies build trust, improve compliance, and strengthen sustainability credentials.
            </p>

            <div className="relative rounded-2xl overflow-hidden my-8 flex justify-center border border-archive-charcoal/10 bg-archive-cream/20 p-3">
              <img
                src="/assets/intex-bangladesh/img/Blogs/IBFblog2.png"
                alt="IBF Day 1 Panelists"
                className="max-w-full h-auto rounded-xl"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              The session will be moderated by <strong>ABM Faqrul Alam, Head of Sustainability, Urmi Group</strong>, and will bring together an exceptional panel of experts:
            </p>

            <ul className="space-y-2 pl-2 text-left">
              <li><strong>&bull; Shahana Akter Kiron</strong>, Regional Lead, TextileGenesis</li>
              <li><strong>&bull; Shehan Wijethilaka</strong>, Material Management Manager, BESTSELLER Global Sourcing</li>
              <li><strong>&bull; Ali Arsalan</strong>, Country Manager, CCI</li>
              <li><strong>&bull; Tanjiul Hoque</strong>, Senior Manager &amp; Team Leader, Hohenstein Institute Bangladesh</li>
              <li><strong>&bull; Iqbal Anwarul Islam</strong>, Bangladesh Director, Recover</li>
            </ul>

            <p>
              Together, they will discuss practical approaches to implementing traceability, scaling sustainable materials, meeting global compliance expectations, and creating supply chains that are both resilient and responsible.
            </p>
            <p>For Bangladesh, this conversation is especially relevant.</p>
            <p>
              As one of the world&apos;s largest apparel-exporting nations, the country&apos;s next phase of growth will increasingly depend on its ability to provide transparency, sustainability, and verified sourcing credentials alongside manufacturing excellence.
            </p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Day 3: From Factory Floor to Global Fashion Influence
            </h2>
            <h3 className="text-base sm:text-lg font-bold text-archive-charcoal text-left">
              Bridging the Branding Gap in Bangladesh — In Association with Fashion Business Journal (FBJ)
            </h3>
            <p className="rounded-2xl bg-archive-cream/40 border border-archive-charcoal/10 p-4 font-semibold text-archive-charcoal text-left">
              20 June 2026
              <br />
              11:30 AM &ndash; 1:00 PM
              <br />
              Hall 4 (Mezzanine Level), ICCB, Dhaka
            </p>
            <p>Bangladesh has already established itself as a manufacturing powerhouse.</p>
            <p>
              The country produces garments for some of the world&apos;s most recognised fashion brands and retailers. It has built a reputation for scale, quality, compliance, and operational efficiency.
            </p>
            <p>Yet one important question continues to emerge.</p>
            <p>
              Can Bangladesh move beyond being the world&apos;s factory and become a stronger influence in shaping global fashion itself?
            </p>
            <p>
              As global markets become increasingly competitive, value creation is shifting beyond production. Innovation, product development, design capability, sustainability leadership, branding, and consumer engagement are becoming critical differentiators.
            </p>
            <p>
              This session will explore how Bangladesh can build on its manufacturing strengths while creating greater influence across the global fashion ecosystem.
            </p>
            <p>
              The discussion will be moderated by <strong>Chowdhury Quaseed, Corporate Trainer &amp; Consultant</strong>, and will feature insights from:
            </p>

            <ul className="space-y-2 pl-2 text-left">
              <li><strong>&bull; Indrapal Singh Rawat</strong>, Vice President, Norp Knit Industries Ltd.</li>
              <li><strong>&bull; Md. Salauddin</strong>, Director, Reaz Garments Ltd.</li>
              <li><strong>&bull; Hasin Arman</strong>, Director, MB Knit &amp; First Vice-President, BAYLA</li>
              <li><strong>&bull; Kyaw Sein Thay Dolly</strong>, Managing Director, Cloths &ldquo;R&rdquo; Us Ltd.</li>
              <li><strong>&bull; Abdulla Al Mamun</strong>, Business Area Manager, Marks &amp; Spencer</li>
              <li><strong>&bull; Shahana Akter Kiron</strong>, Regional Lead, TextileGenesis</li>
            </ul>

            <p>
              The panel will discuss how manufacturers can move up the value chain, strengthen product innovation, embrace sustainability as a competitive advantage, and build stronger connections between manufacturing expertise and global brand influence.
            </p>
            <p>For Bangladesh&apos;s apparel industry, this is not simply a discussion about branding.</p>
            <p>It is a discussion about the future direction of growth.</p>

            <h2 className="text-xl sm:text-2xl font-black text-archive-clay pt-4 text-left">
              Why These Conversations Matter
            </h2>

            <div className="w-full max-w-4xl mx-auto relative rounded-2xl overflow-hidden my-8 border border-archive-charcoal/10 bg-archive-cream/20">
              <img
                src="/assets/intex-bangladesh/img/Blogs/IBFblog3.png"
                alt="Why These Conversations Matter"
                className="w-full h-auto block"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>The textile industry is experiencing one of the most significant transformations in its history.</p>
            <p>Traceability is becoming a licence to operate.</p>
            <p>Sustainability is becoming a business expectation.</p>
            <p>Innovation is becoming a competitive advantage.</p>
            <p>And influence is becoming just as important as production.</p>
            <p>The companies that thrive over the next decade will be those that understand these shifts early and position themselves accordingly.</p>
            <p>At Intex Bangladesh 2026, the Interactive Business Forum has been designed to bring these conversations to the forefront.</p>
            <p>Because the future of textiles will not be shaped by products alone.</p>
            <p>It will be shaped by ideas, partnerships, leadership, and the willingness to adapt to a rapidly changing world.</p>
            <p>
              We look forward to welcoming industry stakeholders, brands, manufacturers, sourcing professionals, and future-focused business leaders to these important discussions.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
