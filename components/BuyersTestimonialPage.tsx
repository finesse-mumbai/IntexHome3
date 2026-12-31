
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Calendar, MapPin, Fingerprint, Globe, Search, UserCheck } from 'lucide-react';

interface BuyerTestimonial {
  id: string;
  logo: string;
  name: string;
  designation: string;
  company: string;
  country: string;
  message: string;
  showName: string;
  dates: string;
  showCountry: string;
  year: number;
}

const BUYERS_TESTIMONIALS: BuyerTestimonial[] = [
  // 2026 Records
  {
    id: 'BT_26_01',
    logo: '/assets/intex-srilanka/img/buyertestinomial/buyers-testimonial-26/amirul-islam.png',
    name: 'Amirul Islam',
    designation: 'General Manager - Operation',
    company: 'Pantex Dress Ltd.',
    country: 'Bangladesh',
    message: "We had a fantastic experience at Intex Sri Lanka 2026. Our main interest was yarn sourcing and machinery, and we also found some fabrics. The yarn prices are competitive, and we are negotiating for future business. We liked the environment, people, behaviour and culture, and we look forward to future editions.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  {
    id: 'BT_26_02',
    logo: '/assets/intex-srilanka/img/buyertestinomial/buyers-testimonial-26/ananda-sirisena.png',
    name: 'Ananda Sirisena',
    designation: 'Representative',
    company: 'Rm Holdings Ltd',
    country: 'Sri Lanka',
    message: "Intex is very useful for Sri Lankan textile and garment manufacturers. We are looking for cotton and synthetic fabrics, new qualities, techniques and a wide variety of products. Since our local sources are limited, Intex gives us a great opportunity to explore new fabric qualities at competitive prices and develop new garments.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  {
    id: 'BT_26_03',
    logo: '/assets/intex-srilanka/img/buyertestinomial/buyers-testimonial-26/forhad-hossain.png',
    name: 'Forhad Hossain',
    designation: 'Head Of Business Development & Owner',
    company: 'JBCI APPAREL EXCHANGE',
    country: 'Bangladesh',
    message: "I'm here to source fabrics and accessories at Intex Sri Lanka. I attended Intex Bangladesh in 2022 and have now come to the Colombo fair. We found a lot of fabrics that match our requirements, and I believe we can benefit greatly from this exhibition. This is my first time in Sri Lanka, and I'm impressed by the good environment. Thank you to Intex for inviting us.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  {
    id: 'BT_26_04',
    logo: '/assets/intex-srilanka/img/buyertestinomial/buyers-testimonial-26/lucy-merrin.png',
    name: 'Lucy Merrin',
    designation: 'Representative',
    company: 'Next Sourcing',
    country: 'United Kingdom',
    message: "This is our third year coming to Intex Sri Lanka, and we always find it great for building relationships and networking with Sri Lankan and international suppliers. Itâ€™s really great for Sri Lanka and one of the key events of the year for us.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  {
    id: 'BT_26_05',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Manish Gangwani',
    designation: 'Partner',
    company: 'Manjay International FZCO',
    country: 'UAE',
    message: "Intex Sri Lanka has been a wonderful experience for us. We are one of the biggest wholesalers in Dubai, and this was our first visit. We explored around 10 exhibitors and found a wide range of fabrics, including knitting and shirting items suitable for our market. Intex is an excellent platform to connect with manufacturers and explore future business opportunities.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  {
    id: 'BT_26_06',
    logo: '/assets/intex-srilanka/img/buyertestinomial/buyers-testimonial-26/sachini-mikra-maharashi.png',
    name: 'Sachini Mikra Maharashi',
    designation: 'Senior Business Analyst',
    company: 'Panty Promise LLC',
    country: 'USA',
    message: "I'm representing a US-based brand in Sri Lanka, where we are doing manufacturing. This is my second time participating in Intex and InMac. I learned a lot in terms of knowledge and got many of my suppliers from Intex. Now we have a strong supplier range for our business.",
    showName: 'Intex Sri Lanka',
    dates: '5-7 August',
    showCountry: 'Sri Lanka',
    year: 2026
  },
  // Bangladesh 2026 Records
  {
    id: 'BT_BD_26_01',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/jorge%20.png',
    name: 'Jorge Grucki',
    designation: 'Buyer',
    company: 'Indaltex SA',
    country: 'Argentina',
    message: "We are from Argentina, where we have our own brand and 20 stores. We are very happy to be here in Bangladesh. Since this is a new market for us, being here at Intex and meeting so many suppliers is extremely important. Having the opportunity to make new contacts, understand the market and explore different suppliers is very valuable for us.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  {
    id: 'BT_BD_26_02',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/abdus-satter.PNG',
    name: 'Abdus Satter',
    designation: 'Buyer',
    company: 'Pretty Group',
    country: 'Bangladesh',
    message: "Intex is very important for us as it helps us discover new suppliers and sourcing opportunities. If we can source everything, we need from Bangladesh, we donâ€™t have to travel abroad for fairs. A platform like Intex is essential for staying competitive in terms of pricing and sourcing.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  {
    id: 'BT_BD_26_03',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/masfiq-hassan.PNG',
    name: 'Masfiq Hassan',
    designation: 'Buyer',
    company: 'Nine United Bangladesh Limited',
    country: 'Bangladesh',
    message: "Intex is a great opportunity for everyone involved in sourcing. We are very interested in exploring new suppliers and sourcing opportunities. The platform gives us the chance to discover new products, explore textile solutions and identify potential suppliers for our business.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  {
    id: 'BT_BD_26_04',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/nafis-habib.PNG',
    name: 'Nafis Habib',
    designation: 'Buyer',
    company: 'Pds (North America)',
    country: 'North America',
    message: "Intex is very helpful for discovering sourcing facilities, meeting new suppliers and identifying new trends. We have made many valuable contacts and received samples for our upcoming seasons.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  {
    id: 'BT_BD_26_05',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/shahul-hameed.PNG',
    name: 'Shahul Hameed Mohammed Shakir',
    designation: 'Buyer',
    company: 'Royal Apparel Lanka Pvt Ltd',
    country: 'Sri Lanka',
    message: "I am very happy to visit Intex Bangladesh. It helped me discover different fabrics, fashions and new ways to improve my business in Sri Lanka. I found two or three companies from India and Bangladesh and look forward to developing business with them.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  {
    id: 'BT_BD_26_06',
    logo: '/assets/intex-bangladesh/buyer-testimonial-bangladesh-2026/aditya-puri.PNG',
    name: 'Aditya Puri',
    designation: 'Buyer',
    company: 'Whizzo Textiles Pvt Ltd',
    country: 'India',
    message: "Intex Bangladesh has been a great opportunity for us to discover new suppliers, potential customers and innovative textiles. We connected with companies from Bangladesh, China and India, helping us explore new products, fulfil our sourcing needs and discover opportunities to expand our business.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2026
  },
  // 2025 Records
  {
    id: 'BT_25_01',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/2025/norlanka.png',
    name: 'Lalindu',
    designation: 'Sourcing and Technical Department',
    company: 'Norlanka',
    country: 'Sri Lanka',
    message: "This is the third time we have visited Intex Sri Lanka, and we have found a lot of newness in terms of fabrics. We discovered many potential exhibitors who can cater to our requirements and help us grow our business in terms of quality and service.",
    showName: 'Intex Sri Lanka',
    dates: '10-12 August',
    showCountry: 'Sri Lanka',
    year: 2025
  },
  {
    id: 'BT_25_02',
    logo: 'https://bd.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/2025/mayoral.png',
    name: 'Imran Khan',
    designation: 'Country Manager',
    company: 'Mayoral',
    country: 'Bangladesh',
    message: "Intex is very professional, with multiple product categories and a wide variety of products on display. I am particularly keen to explore kidswear, especially for winter wear. Thank you, and all the very best.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2025
  },
  {
    id: 'BT_25_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/2025/bernatali.png',
    name: 'Ruhan Rodrigues',
    designation: 'General Manager',
    company: 'Bernatali Sourcing Studios Pvt Ltd',
    country: 'Sri Lanka',
    message: "I have been visiting Intex for a long time, both since it started in Sri Lanka and also in India. I am very impressed by the number of exhibitors, the services, and the offerings for the industry.",
    showName: 'Intex Sri Lanka',
    dates: '10-12 August',
    showCountry: 'Sri Lanka',
    year: 2025
  },
  {
    id: 'BT_25_04',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/2025/russian-association-of-fahsion.png',
    name: 'Natalia',
    designation: 'Development Director',
    company: 'Russian Association of Fashion and Industry',
    country: 'Russia',
    message: "We are here for the second time, visiting with a group of Russian buyers to explore the opportunities in this market. We are particularly interested in natural fabrics, and we find Intex Sri Lanka to be a valuable platform.",
    showName: 'Intex Sri Lanka',
    dates: '10-12 August',
    showCountry: 'Sri Lanka',
    year: 2025
  },
  {
    id: 'BT_25_05',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Ishara Wijemanne',
    designation: 'Head of Marketing and Sales',
    company: 'Garment Services Ltd',
    country: 'Sri Lanka',
    message: "I am here to look at the new fabrics, itâ€™s really nice to have an exhibition like this for us to see whatâ€™s happening in the textile world. Having an exhibition of this scale, with all the amazing suppliers here, is fantastic.",
    showName: 'Intex Sri Lanka',
    dates: '10-12 August',
    showCountry: 'Sri Lanka',
    year: 2025
  },
  // Bangladesh 2025 Records
  {
    id: 'BT_BD_25_01',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Gardin',
    designation: 'Manager',
    company: 'Artextile',
    country: 'Spain',
    message: "We are based in Spain our company name is Artextile our company is into garments and purchasing fancy yarns, we are here to check some new innovations of yarn do the sourcing of new supplier. we are finding many interesting things that will be helpful for our business we are happy to be here at Intex.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2025
  },
  {
    id: 'BT_BD_25_02',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Jan Russell',
    designation: 'Country Manager',
    company: 'Sports Group',
    country: 'Denmark',
    message: "We are a sportswear company based in Denmark, and weâ€™re here at Intex to explore performance fabrics, synthetics, and discover new fabric suppliers. During the exhibition, we connected with several promising suppliers primarily from India with whom we are looking to establish future collaborations. I came across some truly innovative materials and concepts this year. We attend Intex every year, and it continues to be a valuable platform for us. Thank you, Intex, for inviting us and for consistently creating such an impactful event.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2025
  },
  {
    id: 'BT_BD_25_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Md. Janib ul Haq',
    designation: 'DGM R&D',
    company: 'FCIBD LTD (Fashion Club International)',
    country: 'Bangladesh',
    message: "Itâ€™s a good initiative by Intex to organize such exhibitions. Events like these bring together a wide range of exhibitors showcasing innovation and the latest developments in the industry. One of the key advantages is the opportunity to discover new technologies and sourcing solutions. For those looking to build or strengthen their supply chains, this exhibition offers a valuable platform. Often, sourcing certain raw materials or specialized fabrics can be challengingâ€”but here, we find all the suppliers under one roof, making the process much more efficient and beneficial for us.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2025
  },
  {
    id: 'BT_BD_25_04',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Tushar',
    designation: 'Senior Merchandiser',
    company: 'Sainsbury (India)',
    country: 'India',
    message: "we are a supermarket based out of UK and we have office in Bangladesh as well and we have offices in major sourcing countries. I am here for the yarn point of view, this is the first time it is very good from networking point of view. From yarn sourcing we get to meet different set of mills. From sustainability perspective there are different set of mills. So, it is really good to visit. The overall experience is really good. Thank you Intex.",
    showName: 'Intex Bangladesh',
    dates: '18-20 June',
    showCountry: 'Bangladesh',
    year: 2025
  },
  // 2024 Records
  {
    id: 'BT_24_01',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/star.png',
    name: 'Representative',
    designation: 'Purchasing Team',
    company: 'Star Garments',
    country: 'Sri Lanka',
    message: "We found lots of interesting fabrics and mills for our future development. Overall itâ€™s a positive experience to be here at Intex.",
    showName: 'Intex Sri Lanka',
    dates: '07-09 August',
    showCountry: 'Sri Lanka',
    year: 2024
  },
  {
    id: 'BT_24_02',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/brandix.png',
    name: 'Sourcing Team',
    designation: 'Management',
    company: 'Brandix Group',
    country: 'Sri Lanka',
    message: "Our whole team came here at Intex across 3 days. It was really a great experience. We found many suppliers who we are looking forward to work in the future.",
    showName: 'Intex Sri Lanka',
    dates: '07-09 August',
    showCountry: 'Sri Lanka',
    year: 2024
  },
  {
    id: 'BT_24_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/amante.png',
    name: 'Design Lead',
    designation: 'Design Department',
    company: 'Amante / Timex Garments',
    country: 'Sri Lanka',
    message: "Itâ€™s a very insightful exhibition. We are still going through, but we managed to get contacts of quite a few suppliers which will be useful for our future work. Thank you Intex for organizing this.",
    showName: 'Intex Sri Lanka',
    dates: '07-09 August',
    showCountry: 'Sri Lanka',
    year: 2024
  },
  {
    id: 'BT_24_04',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/mas.png',
    name: 'Sourcing Manager',
    designation: 'Procurement',
    company: 'MAS Intimates',
    country: 'Sri Lanka',
    message: "We are looking for athleisure and sportswear. So this show was very helpful where we can find all in one location. Mostly we are having supplier visits, but here together we have a very good variation.",
    showName: 'Intex Sri Lanka',
    dates: '07-09 August',
    showCountry: 'Sri Lanka',
    year: 2024
  },
  {
    id: 'BT_24_05',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/buyer-testimonials/sigma.png',
    name: 'Mr. Abbas Addhara',
    designation: 'Indian Buyer Delegation Organiser',
    company: 'SIGMA / English Colors',
    country: 'India',
    message: "Congratulation to the whole team of Intex. I am deeply impressed by the exhibitors, their collections, the variety from different countries. I am leading a delegation with 14 eminent businessmen from South India.",
    showName: 'Intex Sri Lanka',
    dates: '07-09 August',
    showCountry: 'Sri Lanka',
    year: 2024
  },
  // Bangladesh 2024 Records
  {
    id: 'BT_BD_24_01',
    logo: '/assets/img/buyertestinomial/BD/cotton.png',
    name: 'Anup Kanti Datta',
    designation: 'SEO - Procurement',
    company: 'Cotton Group',
    country: 'Bangladesh',
    message: "We visited the show looking for fibers & yarns. We majorly source from India, China, Thailand and Indonesia. We are happy with the product mix of exhibitors here at Intex. We have met many suppliers in the exhibition. The facilities and ambience is very good. Overall, this is a good exhibition in our country.",
    showName: 'Intex Bangladesh',
    dates: '30 May - 01 June',
    showCountry: 'Bangladesh',
    year: 2024
  },
  {
    id: 'BT_BD_24_02',
    logo: '/assets/img/buyertestinomial/BD/synargia.png',
    name: 'Md. Minhaz Ahmed',
    designation: 'Merchandiser',
    company: 'Synergies Worldwide',
    country: 'Bangladesh',
    message: "We are an international buying office in Bangladesh. Our team and myself visited Intex looking for yarns and clothing accessories. We are quite satisfied with the mix of exhibitors here. Intex has helped to identify new suppliers for our business. We would be definetely visiting the next edition too.",
    showName: 'Intex Bangladesh',
    dates: '30 May - 01 June',
    showCountry: 'Bangladesh',
    year: 2024
  },
  {
    id: 'BT_BD_24_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Md. Bakul Hossain',
    designation: 'Partner',
    company: 'Casestudy Europe',
    country: 'Bangladesh',
    message: "We are based out of Amsterdam and Los Angeles. Our company designs, develops and produce items for the fashion industry. We were able to identify suppliers exhibiting here for our future business. We are happy to be here at Intex and would recommend this show to other stakeholders in Bangladesh.",
    showName: 'Intex Bangladesh',
    dates: '30 May - 01 June',
    showCountry: 'Bangladesh',
    year: 2024
  },
  {
    id: 'BT_BD_24_04',
    logo: '/assets/img/buyertestinomial/BD/zz.png',
    name: 'Md. Mokhlesur Rahman',
    designation: 'Deputy Manager - Procurement',
    company: 'Zaber & Zuber Fabrics',
    country: 'Bangladesh',
    message: "We have been sourcing textiles from South Korea, Pakistan, Turkey and Italy for our export business. Intex is a good show. It has helped to find new suppliers of fibres, yarns and fabrics. Overall we are happy with the product mix and facilities at the exhibition.",
    showName: 'Intex Bangladesh',
    dates: '30 May - 01 June',
    showCountry: 'Bangladesh',
    year: 2024
  },
  {
    id: 'BT_BD_24_05',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Md. Imtiaz',
    designation: 'Asst. Manager - Fabrics',
    company: 'HOW are you textile industry (Crystal Martin Group - Hong Kong)',
    country: 'Bangladesh',
    message: "The show helped us to connect with suppliers from differernt countries of fibers, yarns and fabrics that we are looking for our garment manufacturing business here. Thank you for organising Intex in Bangladesh. We will visit again next year.",
    showName: 'Intex Bangladesh',
    dates: '30 May - 01 June',
    showCountry: 'Bangladesh',
    year: 2024
  }
];

const BuyersTestimonialPage: React.FC = () => {
  const [filterLocation, setFilterLocation] = useState('ALL');
  const [filterYear, setFilterYear] = useState('ALL');

  const filteredData = useMemo(() => {
    const regionRank = (c: string) => {
      const upper = c.toUpperCase();
      return upper === 'SRI LANKA' ? 0 : upper === 'BANGLADESH' ? 1 : 2;
    };
    return BUYERS_TESTIMONIALS.filter(item => {
      const locationMatch = filterLocation === 'ALL' || item.showCountry.toUpperCase() === filterLocation;
      const yearMatch = filterYear === 'ALL' || item.year.toString() === filterYear;
      return locationMatch && yearMatch;
    }).sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return regionRank(a.showCountry) - regionRank(b.showCountry);
    });
  }, [filterLocation, filterYear]);

  const locations = ['ALL', 'SRI LANKA', 'BANGLADESH'];
  const years = ['ALL', '2026', '2025', '2024'];

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Header */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-20">
        <div className="flex flex-col gap-12">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-bold tracking-tight leading-[1.08] text-archive-charcoal uppercase">
              Buyer <br />
              <span className="text-white">Testimonials</span>
            </h1>
          </div>

          {/* Logic Filters */}
          <div className="flex flex-col lg:flex-row gap-12 border-y border-archive-charcoal/10 py-12">
            <div className="space-y-4">
              <span className="text-[14px] font-black tracking-widest opacity-40">Sourcing Node</span>
              <div className="flex flex-wrap gap-2">
                {locations.map(loc => (
                  <button
                    key={loc}
                    onClick={() => setFilterLocation(loc)}
                    className={`px-8 py-3 text-[14px] font-black tracking-widest border transition-all ${filterLocation === loc ? 'bg-archive-charcoal text-white border-archive-charcoal' : 'border-archive-charcoal/10 text-archive-charcoal/40 hover:text-archive-charcoal'}`}
                  >
                    {loc.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[14px] font-black tracking-widest opacity-40">Archive Cycle</span>
              <div className="flex gap-2">
                {years.map(yr => (
                  <button
                    key={yr}
                    onClick={() => setFilterYear(yr)}
                    className={`px-8 py-3 text-[14px] font-black tracking-widest border transition-all ${filterYear === yr ? 'bg-archive-clay border-archive-clay text-white' : 'border-archive-charcoal/10 text-archive-charcoal/40 hover:text-archive-charcoal'}`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Testimonials */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto">
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredData.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.02 }}
                  className="bg-white p-10 md:p-12 group flex flex-col min-h-[300px] border border-dotted border-archive-charcoal/40"
                >
                  <div className="space-y-8 flex-grow">
                    <div className="flex justify-between items-start">
                      <div className="w-28 h-28 border border-archive-charcoal/5 p-1.5 bg-archive-cream/30 flex items-center justify-center relative overflow-hidden group-hover:bg-white transition-colors duration-500">
                        <img loading="lazy" decoding="async"
                          src={item.logo}
                          alt={item.company}
                          className="max-w-full max-h-full object-contain transition-all duration-700"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${item.company}&background=DBD3D0&color=2F2C2C&bold=true`;
                          }}
                        />
                      </div>
                      <Quote size={20} className="text-archive-clay opacity-10" />
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h3 className="text-lg font-black text-archive-charcoal tracking-tight group-hover:text-archive-clay transition-colors uppercase">{item.name}</h3>
                        <div className="flex flex-col">
                          <span className="text-[14px] font-black tracking-widest text-archive-charcoal/40 uppercase">{item.designation}</span>
                          <span className="text-[14px] font-black tracking-widest text-archive-clay uppercase">{item.company}</span>
                        </div>
                      </div>

                      <p className="text-[14px] font-medium leading-relaxed text-archive-charcoal/80 tracking-tight">
                        "{item.message}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-10 pt-6 border-t border-archive-charcoal/5 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-[14px] font-bold text-archive-charcoal/60 tracking-widest">
                      <div className="w-1.5 h-1.5 bg-archive-clay rotate-45"></div>
                      {item.showName.toUpperCase()} | {item.year}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="h-[400px] flex flex-col items-center justify-center border border-dashed border-archive-charcoal/20 text-center bg-white/50">
            <Search size={40} className="text-archive-clay/20 mb-6" />
            <span className="text-[14px] font-black tracking-[0.5em] text-archive-charcoal/30 uppercase">No matching buyer records found.</span>
            <button
              onClick={() => { setFilterLocation('ALL'); setFilterYear('ALL'); }}
              className="mt-8 px-8 py-4 border border-archive-charcoal text-[14px] font-black tracking-widest hover:bg-archive-charcoal hover:text-white transition-all"
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default BuyersTestimonialPage;
