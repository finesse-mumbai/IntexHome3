import React, { useState, useMemo } from "react";
import { MapPin } from "lucide-react";
import BlogList from "./BlogList";

export type BlogCategory = "Bangladesh" | "Sri Lanka";

export interface BlogItem {
  id: number;
  heading: string;
  excerpt: string;
  image: string;
  link: string;
  categories: BlogCategory[];
}

export const blogs: BlogItem[] = [
  {
    id: 18,
    heading: "Intex & InMac Sri Lanka 2026: When Global Sourcing Meets the Future of Manufacturing",
    excerpt: "Beyond the numbers, Intex–InMac Sri Lanka 2026 reflected something much more important: Sri Lanka’s textile and apparel industry is actively looking outward.",
    image: "/assets/intex-srilanka/img/Blogs/new_blog_6/image_1.jpeg",
    link: "/blogs/intex-inmac-sourcing-meets-manufacturing",
    categories: ["Sri Lanka"],
  },
  {
    id: 17,
    heading: "Where the Global Textile Supply Chain Meets Sri Lanka's Apparel Excellence",
    excerpt: "Every successful apparel industry is built on two essentials—access to the right products and access to the right partners.",
    image: "/assets/intex-srilanka/img/Blogs/new_blog_5/image_1.png",
    link: "/blogs/global-textile-supply-chain-meets-sri-lanka",
    categories: ["Sri Lanka"],
  },
  {
    id: 16,
    heading: "Intex and InMac Sri Lanka 2026: Dual Powerhouses to Drive US$8 Billion Apparel Goal",
    excerpt: "As Sri Lanka's apparel industry targets an ambitious US$8 billion in exports by 2030, the region's premier trade platforms return to accelerate this growth.",
    image: "/assets/intex-srilanka/img/Blogs/new_blog_3/image_1.png",
    link: "/blogs/intex-inmac-dual-powerhouses",
    categories: ["Sri Lanka"],
  },
  {
    id: 15,
    heading: "Top 10 Garment Manufacturers in Sri Lanka – Leaders Driving the Industry Forward",
    excerpt: "An insider's look at the pioneers and manufacturers building Sri Lanka's $5 billion apparel industry brick by brick.",
    image: "/assets/intex-srilanka/img/Blogs/new_blog_2/image_1.png",
    link: "/blogs/top-10-garment-manufacturers-sri-lanka",
    categories: ["Sri Lanka"],
  },
  {
    id: 14,
    heading: "Beyond the $5 Billion Milestone: How Sri Lanka's Apparel Industry is Shaping the Next Global Sourcing Revolution",
    excerpt: "Sri Lanka's textile and apparel industry crossed a landmark milestone in 2025, setting its sights on an ambitious US$8 billion goal by 2030.",
    image: "/assets/intex-srilanka/img/Blogs/new_blog/image_1.png",
    link: "/blogs/beyond-the-5-billion-milestone",
    categories: ["Sri Lanka"],
  },
  {
    id: 13,
    heading: "Global Cotton Demand Surge: How Bangladeshi Garment Manufacturers Can Capitalize on the Rising Need for Sustainable Apparel",
    excerpt: "The global cotton market is entering a phase of steady, strategic growth, driven by a powerful mix of sustainability priorities, evolving consumer preferences, and rising textile demand across key global markets.",
    image: "/assets/img/Blogs/blog02.png",
    link: "/blogs/Global-Cotton-Demand-Surge",
    categories: ["Bangladesh"],
  },
  {
    id: 9,
    heading: "IBF Seminar Series: The Conversations Shaping the Future of Fashion at Intex Bangladesh 2026",
    excerpt: "The textile and apparel industry is standing at a defining moment. For decades, success was measured by production capacity, cost efficiency, and speed to market. Today, the conversation has changed.",
    image: "/assets/intex-bangladesh/img/Blogs/IBFblog1.png",
    link: "/blogs/IBF",
    categories: ["Bangladesh"],
  },
  {
    id: 10,
    heading: "Intex Bangladesh 2026 Set to Open in Dhaka, Bringing Global Textile Leaders Together for Sourcing, Innovation & Collaboration",
    excerpt: "A new chapter in global textile sourcing is set to begin. Intex Bangladesh 2026, South Asia’s premier international textile sourcing platform, opens at the International Convention City Bashundhara (ICCB), Dhaka.",
    image: "/assets/intex-bangladesh/img/Blogs/opening-day1.png",
    link: "/blogs/openingDay",
    categories: ["Bangladesh"],
  },
  {
    id: 11,
    heading: "TextileGenesis Joins Intex Bangladesh 2026 as Official Traceability Partner: Advancing Transparency Across Bangladesh's Textile Supply Chain",
    excerpt: "As Bangladesh continues to strengthen its position as one of the world's leading apparel manufacturing and sourcing destinations, the conversation around sustainability is evolving rapidly.",
    image: "/assets/intex-bangladesh/img/Blogs/textilegenesis.png",
    link: "/blogs/Textile-Genesis",
    categories: ["Bangladesh"],
  },
  {
    id: 12,
    heading: "Top Global Buyers Visiting Intex Bangladesh 2026: Why This Textile Fair in Bangladesh Is a Must-Attend Sourcing Destination",
    excerpt: "As Bangladesh strengthens its position as the world's second-largest apparel exporting nation, the demand for innovative fabrics, sustainable materials, functional textiles, and trims continues to grow rapidly.",
    image: "/assets/intex-bangladesh/img/Blogs/linkdinnblog1.png",
    link: "/blogs/linkdin-newletter",
    categories: ["Bangladesh"],
  },
  {
    id: 2,
    heading: "Global Cotton Demand Evolution: Why Certified Sustainable Cotton is Reshaping Sourcing Strategies for Bangladeshi Manufacturers",
    excerpt: "Sustainability is no longer optional. Learn how certified organic and sustainable cotton is transforming the Bangladeshi garment sector.",
    image: "/assets/img/Blogs/blog01.png",
    link: "/blogs/sustainable-cotton",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 1,
    heading: "$45B Exports. World-Class Manufacturing. Rising Demand: South Asia Is Where You Need to Be.",
    excerpt: "Global sourcing is shifting toward South Asia. With $45B in exports and a massive sourcing gap, discover why this region is the ultimate priority for global textile suppliers.",
    image: "/assets/img/Blogs/blog05.png",
    link: "/blogs/south-asia-exports",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 3,
    heading: "The Top 10 Foreign Companies Purchasing Bangladeshi Garments: Global Sourcing Powerhouses Driving the Apparel Industry",
    excerpt: "Who are the biggest players in the game? We profile the top 10 international brands that rely on Bangladesh for their global supply chains.",
    image: "/assets/img/Blogs/blog7.png",
    link: "/blogs/top-foreign-buyers",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 4,
    heading: "Top 10 Garment Exporters in Bangladesh: Industry Leaders Powering Global Apparel",
    excerpt: "Meet the giants of the industry. A deep dive into the top 10 exporters in Bangladesh that are setting new standards in quality and scale.",
    image: "/assets/img/Blogs/blog8.png",
    link: "/blogs/top-exporters",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 5,
    heading: "Where Do Zara & H&M Source Their Clothes in 2026—and Why Is Bangladesh Becoming the World’s Go-To Apparel Hub",
    excerpt: "Exploring the sourcing strategies of global retail giants and the competitive advantages that make Bangladesh their preferred destination.",
    image: "/assets/img/Blogs/blog6.png",
    link: "/blogs/zara-hm-sourcing",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 6,
    heading: "Why Are Global Buyers Quietly Moving Textile Sourcing to South Asia in 2026",
    excerpt: "The silent shift is happening. Uncover the economic and strategic factors driving global buyers toward the South Asian textile market.",
    image: "/assets/img/Blogs/blog12.png",
    link: "/blogs/global-buyers-shift",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 7,
    heading: "Why Intex Is Your Smartest Gateway to the South Asia Textile Market",
    excerpt: "Connecting industry leaders and innovators. Discover how Intex fairs provide the ultimate platform for business growth in the region.",
    image: "/assets/img/Blogs/blog02.png",
    link: "/blogs/intex-gateway",
    categories: ["Bangladesh", "Sri Lanka"],
  },
  {
    id: 8,
    heading: "From Cotton to MMF: How Bangladesh’s Garment Exports Are Entering a New Growth Era",
    excerpt: "The decisive shift toward man-made fibre (MMF) production is reshaping Bangladesh's global export identity and signaling a new era of growth.",
    image: "/assets/img/Blogs/blog13.png",
    link: "/blogs/cotton-to-mmf",
    categories: ["Bangladesh", "Sri Lanka"],
  },
];

type CategoryFilter = "Bangladesh" | "Sri Lanka";

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Bangladesh");

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => b.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-archive-cream pt-32 pb-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Page Header + Country Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-archive-charcoal/10 pb-10 mb-14">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter leading-[0.85] text-archive-charcoal uppercase">
              LATEST <br />
              <span className="text-white">INSIGHTS.</span>
            </h1>
            <p className="text-archive-charcoal/70 text-sm md:text-base max-w-2xl font-medium">
              Stay updated with the latest trends, market reports, and strategic shifts in the South Asian textile and garment landscape.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-white/75 p-1.5 rounded-2xl border border-archive-charcoal/10 self-start lg:self-auto">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 text-[11px] font-black uppercase tracking-[0.16em] text-archive-charcoal/50">
              <MapPin size={13} className="text-archive-clay" />
              Country
            </span>
            {(["Bangladesh", "Sri Lanka"] as CategoryFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-[0.16em] transition-all ${
                  activeCategory === cat
                    ? "bg-archive-charcoal text-white"
                    : "text-archive-charcoal/65 hover:text-archive-charcoal hover:bg-black/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blogs List */}
        <BlogList blogs={filteredBlogs} activeCategory={activeCategory} />
      </div>
    </main>
  );
}
