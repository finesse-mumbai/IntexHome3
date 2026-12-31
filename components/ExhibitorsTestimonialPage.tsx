import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Quote, Search, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Testimonial {
  id: string;
  logo: string;
  name: string;
  designation: string;
  company: string;
  country: string;
  message: string;
  showName: string;
  year: number;
  region: string;
}

const TESTIMONIALS_CONTENT: Testimonial[] = [
  // SRI LANKA 2026
  {
    id: 'ET_SL_26_01',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/WINTEX.png',
    name: 'Bora Aytekin',
    designation: 'Representative',
    company: 'WINTEX CHEMICAL (PVT) LTD',
    country: 'Sri Lanka',
    message: "We have been doing business in Sri Lanka for more than 20 years, and Intex Inmac is a great venue for us to meet our customers. Here, customers are more relaxed and open-minded, allowing us to discuss new projects as well as business. We had many visitors and are considering committing to the next edition with our partner.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_02',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/jayjay.png',
    name: 'CHANDIMA MENDIS',
    designation: 'Representative',
    company: 'JAY JAY CORPORATION',
    country: 'Korea',
    message: "We started operations in 2023, so Intex Inmac was the ideal chance for us to do some advertising and create brand awareness. The response from buyers has been very good, with factories and brands visiting us and showing interest in our products. Having Intex and Inmac at one venue gives us more exposure and more chances to showcase our products to customers.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_03',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/SinaPataruna.png',
    name: 'Glen Go',
    designation: 'Representative',
    company: 'PT Sina Pataruna',
    country: 'Indonesia',
    message: "We always receive a good response at Intex Sri Lanka. While we have existing customers, we are looking to connect with more garment factories. As buyers are increasingly focusing on green and sustainable solutions, our certifications make us well-suited to meet their requirements. Overall, the response and engagement have been very positive.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_04',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/OWNWAY.png',
    name: 'LING CHIEN',
    designation: 'Representative',
    company: 'OWN WAY',
    country: 'Taiwan (ROC)',
    message: "This is our second time joining Intex Sri Lanka, and we are happy to be back. We are excited to reconnect with the old buyers we met last year and meet new potential customers this year. We are also glad to have the chance to showcase our latest collection and build stronger partnerships in the Sri Lankan market.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_05',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/SQUARECORP.png',
    name: 'Nitika Mahajan',
    designation: 'Representative',
    company: 'SQUARE CORPORATION',
    country: 'India',
    message: "Sri Lanka is a very niche and highly value-added market, with garment manufacturers working with prestigious global brands. For us as fabric manufacturers and spinners, building associations with Sri Lankan manufacturers is very enriching. Intex is a great platform for us. The footfall has been very good, and our discussions with important buyers have been very fruitful.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_06',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/jayashreetextile.png',
    name: 'Akash Deep Goyal',
    designation: 'Representative',
    company: 'Grasim Industries Ltd - Jayashree Textile',
    country: 'India',
    message: "Sri Lanka is a very important market for us as one of the largest garment manufacturers. We exhibited to present our range of wool yarn, wool worsted yarn, linen yarns and linen fabrics, using completely natural fibers. We have received very good interest from buyers who find our products relevant to the coming industry as a sustainable powerhouse.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_26_07',
    logo: '/assets/intex-srilanka/img/exhibitortestinomial/2026/SUZHOUCOLORFULFISHTEXTILE.png',
    name: 'Representative',
    designation: 'Management',
    company: 'SUZHOU COLORFUL FISH TEXTILE CO LTD',
    country: 'China',
    message: "This is our first time at Intex Sri Lanka, and it has been a great experience. We’ve met many professional buyers and seen strong sourcing activity. Buyers have shown great interest in our products, selected high-quality samples, and we have already started building strong business relationships with them.",
    showName: 'Intex Sri Lanka',
    year: 2026,
    region: 'SRI LANKA'
  },
  // BANGLADESH 2026
  {
    id: 'ET_BD_26_01',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/gopinath.PNG',
    name: 'Harshal Shah',
    designation: 'Representative',
    company: 'Gopinath Chem Tech Ltd.',
    country: 'India',
    message: "Intex has been a valuable platform for us to explore the Bangladeshi textile market. We connected with Intex through Chemexcil and, based on positive feedback, decided to participate. The show helped us connect with potential local partners and explore opportunities to grow our business in Bangladesh.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_02',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Dhaera Shah',
    designation: 'Representative',
    company: 'Kewalram Textiles Pvt. Ltd.',
    country: 'India',
    message: "Intex has been a very good platform for us to connect with international buyers, especially in Bangladesh. We are hoping to meet our existing customers, connect with new buyers and explore new channels. It's always a great opportunity to connect.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_03',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/mittal.PNG',
    name: 'Tapesh Agarwal',
    designation: 'Representative',
    company: 'Mittal Silk Mills Pvt. Ltd. / Cords Sewing',
    country: 'India',
    message: "It’s been a very nice experience at Intex. This is our first time here, and the turnout has been quite good. Bangladesh is a major textile market, and Intex is a great platform to connect with textile buyers.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_04',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/premco.PNG',
    name: 'Chirag Jhaveri',
    designation: 'Representative',
    company: 'Premco Global',
    country: 'India',
    message: "Our experience at Intex has been very good, with a very positive response from customers. Bangladesh is a very big market for us, and the exhibition is helping us create brand awareness, connect with potential customers, generate inquiries, and explore new business opportunities.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_05',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/fujiyan-yaoyuan-textile.PNG',
    name: 'Leo',
    designation: 'Representative',
    company: 'Fujian Yaoyuan Textile Technology Co., Ltd.',
    country: 'China',
    message: "It has been a very nice experience at Intex. We are happy to meet new customers and connect with potential buyers. Everything has been good, and we are very pleased with our experience at the show.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_06',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/tianmen-shenghe-nylon.PNG',
    name: 'Helen Liu',
    designation: 'Representative',
    company: 'Tianmen Shenghe Nylon Technology Co., Ltd.',
    country: 'China',
    message: "Bangladesh has a really big and potential market for us. This is our second time participating in Intex. The quality of customers is really higher, and we have received a very good response.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_07',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/gimatex.png',
    name: 'Anurag Mohota',
    designation: 'Representative',
    company: 'Gimatex Industries Pvt. Ltd.',
    country: 'India',
    message: "Intex is an excellent platform to connect with local and international buyers, offering great opportunities to showcase our products and connect with buyers seeking quality yarns, grey fabrics, and finished fabrics.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_08',
    logo: '/assets/intex-bangladesh/exhibitor-testimonial-bangladesh-2026/Frederick-U-Salcedo.PNG',
    name: 'Frederick U. Salcedo',
    designation: 'Representative',
    company: 'L.V.W Group Co., Ltd.',
    country: 'Thailand',
    message: "Intex is a good platform to promote our business and build strong relationships with our partners. Through Intex, we see great opportunities for partnerships with Bangladesh and international stakeholders.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_09',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Abdul Majid',
    designation: 'Representative',
    company: 'Shahzad Textile Mills Ltd.',
    country: 'Pakistan',
    message: "Intex Bangladesh is a great platform to showcase our socks capabilities and capacities, develop good connections with local and international buyers, and explore business opportunities worldwide.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_10',
    logo: '/assets/img/exhibitortestinomial/BD/nvtex.png',
    name: 'MD Babul',
    designation: 'Representative',
    company: 'NSV Sourcing',
    country: 'Bangladesh',
    message: "Intex provides an excellent opportunity to expand our yarn and fabric business, connect with apparel buyers, and explore new export markets across Bangladesh, India, China.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_26_11',
    logo: 'https://sl.intexsouthasia.com/assets/img/Download-Logo.png',
    name: 'Ashim Biswas',
    designation: 'Representative',
    company: 'Purnima International',
    country: 'Bangladesh',
    message: "Intex Bangladesh has received a positive response for us, helping us connect with quality buyers and explore promising business opportunities.",
    showName: 'Intex Bangladesh',
    year: 2026,
    region: 'BANGLADESH'
  },
  // BANGLADESH 2025
  {
    id: 'ET_BD_25_01',
    logo: '/assets/img/exhibitortestinomial/BD/Acme-Yarns.png',
    name: 'Acme Yarns',
    designation: 'Representative',
    company: 'Acme Yarns',
    country: 'India',
    message: "I owe all the gratitude to Mrs arti bhagat for organising such a show, this is an excellent opportunity for both the countries to display their products and improve the business relationship, Intex provides us the opportunities where buyers and seller can come and meet directly and this an excellent thing for business, and we would like have it more often instead once an a year so would like to request Intex to have atleast twice an year. thank you so much and all the very best.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_02',
    logo: '/assets/img/exhibitortestinomial/BD/Alok-Industries.png',
    name: 'ALOK',
    designation: 'Representative',
    company: 'ALOK Industries',
    country: 'India',
    message: "we have been participating in Intex since last two years, and we have a good customer base in Bangladesh, it’s been a great platform to connect with existing as well as new buyers, the footfalls were very good as expected, thank you Intex.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_03',
    logo: '/assets/img/exhibitortestinomial/BD/Bansal-spinning.png',
    name: 'Bansal Spinning',
    designation: 'Representative',
    company: 'Bansal Spinning',
    country: 'India',
    message: "Intex has done a fantastic job in bringing leading textile companies at one single platform, it has given us a very big opportunity for company like us to come and present our product to all the Bangladeshi and international customers, it is indeed a very big opportunity thank you Intex.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_04',
    logo: '/assets/img/exhibitortestinomial/BD/Talisman.png',
    name: 'Nadeem Talisman Performance',
    designation: 'Representative',
    company: 'Nadeem Talisman Performance',
    country: 'Bangladesh',
    message: "We are manufacturer of activewear, formal wear, jacquards, and a diverse range of synthetic fibers, Intex has given our brand great exposure, we have got lots of buyer and connections that were really good, the overall experience at Intex was really positive.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_05',
    logo: '/assets/img/exhibitortestinomial/BD/Fujian-Yaoyuan-Textile.png',
    name: 'Yaoyuan Textile',
    designation: 'Representative',
    company: 'Fujian Yaoyuan Textile',
    country: 'China',
    message: "We're from Yaoyuan Textile China. We are into performance wear manufacturing of the psf polyester fiber and chips, polyester spun yarn and polyester filament yarn. it been 2nd time we been exhibiting in Intex the experience is very good and getting more and more better, this time we have seen many good buyers and have build connection with business owner, the overall experience was very good.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_06',
    logo: '/assets/img/exhibitortestinomial/BD/Ningbo-Baina-Fashion.png',
    name: 'Ningbo Phynex',
    designation: 'Representative',
    company: 'Ningbo Phynex',
    country: 'China',
    message: "Intex has been a very professionally organized fair. This year, we connected with many potential and professional buyers, my overall experience with Intex was very exciting and I would love to be a part of Intex again next year.",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_25_07',
    logo: '/assets/img/exhibitortestinomial/BD/Credence-Ecofibre.png',
    name: 'Credence',
    designation: 'Representative',
    company: 'Credence Ecofibre',
    country: 'India',
    message: "We are the manufacturer of recycled polyester fiber, this is the first time we have exhibited in Intex Bangladesh, Intex has help us to build up connection and explore different set of buyers, thank you Intex",
    showName: 'Intex Bangladesh',
    year: 2025,
    region: 'BANGLADESH'
  },
  // BANGLADESH
  {
    id: 'ET_BD_01',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/lvw.png',
    name: 'LVW Group Co. Ltd',
    designation: 'Representative',
    company: 'LVW Group Co. Ltd',
    country: 'Thailand',
    message: "The show has been quite good for us. Over the past two days there have been many agents and buyers showing interest and talking to us. We have connected with them and hopefully we can do business with them in the future. The buyer quality is really good at this show. They have high standards and so do we, so I think we can handle business here.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_02',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/Hoahan.png',
    name: 'Suzhou Haohan Textile Technology Co. Ltd',
    designation: 'Representative',
    company: 'Suzhou Haohan Textile Technology Co. Ltd',
    country: 'China',
    message: "This is our second time exhibiting at Intex Bangladesh and this year I have observed many more buyers than last time, so I can see that the market is growing faster. My experience here is good. In fact, we are extremely busy just collecting visiting cards of the buyers who are visiting our booth. After this fair, I shall connect and visit their offices to discuss further business with them.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_03',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/nvtex.png',
    name: 'NSV Sourcing',
    designation: 'Representative',
    company: 'NSV Sourcing',
    country: 'Bangladesh',
    message: "We have our office in Bangladesh for the last 18 years but we are participating in a fair for the first time and the experience here at Intex is good. The market is growing and we are growing along with the Bangladesh market. I feel there are still a lot of opportunities for us to grow. This is a good platform as there are new companies and new customers coming up all the time hence we are connecting with new buyers, new customers and new contacts at Intex Bangladesh.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_04',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/ganga.png',
    name: 'Ganga Acrowools Ltd.',
    designation: 'Representative',
    company: 'Ganga Acrowools Ltd.',
    country: 'India',
    message: "Intex has been tremendous. We have got to meet so many new customers, big customers and new brands from across the globe. I mean, we have met brands from Germany, from Japan and some from the US as well. Overall, we got to meet many international brands at this one location.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_05',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/sulochna.png',
    name: 'Sulochana Spinning Mills',
    designation: 'Representative',
    company: 'Sulochana Spinning Mills',
    country: 'India',
    message: "This is the 4th time we are participating in Intex Bangladesh. The show has always been encouraging for us and we get good walk-ins. We are already doing nominated business in Bangladesh and yes, overall, we see good opportunity. Sustainability is something which has more focus now-a-days and since Sulochana is a company focused on sustainability, I think there are lot of opportunities and everyone over here is very interested and keen to look at and understand our sustainable activities which is a great thing.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  {
    id: 'ET_BD_06',
    logo: 'https://bd.intexsouthasia.com/assets/img/exhibitortestinomial/nivada.png',
    name: 'Nahar Textile Pvt Ltd',
    designation: 'Representative',
    company: 'Nahar Textile Pvt Ltd',
    country: 'India',
    message: "Good footfall, good lead generation and we are getting the right buyers in this field, so we are very happy with participating at Intex. Quality of buyers has been good and we are very pleased to get buyers with a range of experience from management level to junior level. So that's a good mix overall.",
    showName: 'Intex Bangladesh',
    year: 2024,
    region: 'BANGLADESH'
  },
  // SRI LANKA 2025
  {
    id: 'ET_SL_25_01',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/UmiTextile.png',
    name: 'Binisha',
    designation: 'Export Manager',
    company: 'Ummi Textile',
    country: 'Pakistan',
    message: "It has been a great experience being part of Intex Sri Lanka. We had the chance to meet a lot of potential buyers, and the response has been really positive. We are glad to be here and are excited about the business opportunities this platform offers.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_02',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/OwnWayTextile.png',
    name: 'Own Way Textile',
    designation: 'Representative',
    company: 'Own Way Textile',
    country: 'Taiwan - PRC',
    message: "We specialize in functional activewear fabrics. This was our first time participating in Intex Sri Lanka, and it has been a good show. We look forward to participating again next year.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/Modacrea.png',
    name: 'Jeanette Lee',
    designation: 'Management',
    company: 'Modecrea',
    country: 'Korea',
    message: "Our specialty is in print design. We develop our own textile designs and print them on various gowns, swimwear, innerwear, woven, and knit fabrics. At Intex, we had many visitors requesting our authentic designs, especially for swimwear and innerwear. We have received a great response from buyers and connected with many of them during the event. Therefore, we are definitely looking forward to participating in next year’s Intex Sri Lanka.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_04',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/LiJunTextile.png',
    name: 'Ramond',
    designation: 'Representative',
    company: 'Li Jun (HK) Industrial Co. Ltd',
    country: 'Hong Kong - PRC',
    message: "We are primarily into knitting fabrics of lilac and polyester base, and this being our first time exhibiting at Intex Sri Lanka, I am honored to say it has been a very good opportunity to recommend our products to the people of Sri Lanka. Thank you.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_05',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/HeroZippers.png',
    name: 'Sohan Gamagre',
    designation: 'General Manager',
    company: 'Hero Zipper',
    country: 'Sri Lanka',
    message: "We have been in the business since 1997 and are one of the biggest zipper manufacturers in Sri Lanka. Intex has been very useful to us, as we are meeting a lot of potential buyers. I would like to wish Worldex and Intex all the best, and we look forward to joining Intex again next year.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_06',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/LeMeriteExports.png',
    name: 'Representative',
    designation: 'Management',
    company: 'Le Merite Exports',
    country: 'India',
    message: "We are exporters of yarn and grey fabrics, supplying around 1,500 to 20,000 cotton yarns to major countries such as Bangladesh, Korea, Turkey, Iran, and Egypt. Recognized as a major export house, we are now exploring Sri Lanka to understand the market potential for our products. This is the second time we have exhibited with Intex, and we have connected with a few potential customers. Thank you, Intex.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_07',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/Shramanji-Industries.png',
    name: 'Dhruv',
    designation: 'Managing Director',
    company: 'Sharmanji Industries Pvt. Ltd',
    country: 'India',
    message: "Our goal was to connect with more buyers and the market in Sri Lanka, and we have been meeting many good buyers and suppliers at the show. We will definitely attend Intex again next year, as it has been a great platform. We would also recommend it to others.",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_25_08',
    logo: 'https://sl.intexsouthasia.com/assets/img/exhibitortestinomial/ABPF.png',
    name: 'Linda Chuai',
    designation: 'Management',
    company: 'Phoenix Flame Holdings LTD',
    country: 'China',
    message: "This is our first time here, and we hope to connect with the right customers in Sri Lanka. I am very pleased to have chosen this exhibition, as I have heard a lot of good things about it. This exhibition is truly excellent, and I wish it great success. I believe it will help Chinese companies, as well as fabric and accessories suppliers, to find the right customers here. Thank you",
    showName: 'Intex Sri Lanka',
    year: 2025,
    region: 'SRI LANKA'
  },
  // SRI LANKA 2024
  {
    id: 'ET_SL_24_01',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/exhibitor-testimonials/heyleys.png',
    name: 'Rohan Goonetilleke',
    designation: 'Managing Director/CEO',
    company: 'Hayleys Fabric PLC',
    country: 'Sri Lanka',
    message: "We are the largest manufacturers of knitted fabrics in Sri Lanka with 40% market share and are supplying fabrics to the top 5 to 6 global brands that are sourcing from Sri Lanka. At Intex, we have found a useful forum for our company to be known internationally. This exhibition has been fruitful for us as from day one we have seen a lot of interest from visitors attending the show who are specially coming to visit our stall.",
    showName: 'Intex Sri Lanka',
    year: 2024,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_24_02',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/exhibitor-testimonials/amf.png',
    name: 'Zohaib Mehboob',
    designation: 'Marketing Manager',
    company: 'Artistic Fabric Mills',
    country: 'Pakistan',
    message: "We are one of the leading denim fabric mills in Pakistan mainly working with USA buyers but we have also been working in Sri Lanka with Hirdaramani, Orit Apparels, Indochine, etc. We are here to connect with the domestic and export market buyers in Sri Lanka. The exhibition is really good for us and the high level of customer interest and footfall has been very promising.",
    showName: 'Intex Sri Lanka',
    year: 2024,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_24_03',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/exhibitor-testimonials/sambandam.png',
    name: 'Mr. S. Dinakaran',
    designation: 'Managing Director',
    company: 'Sambandam Spinning Mills Limited',
    country: 'India',
    message: "Over the last two days we have received a lot of footfalls from Sri Lanka buyers who are very interested in our sustainability products and new products. I am looking forward to even more buyers visiting us in the coming days.",
    showName: 'Intex Sri Lanka',
    year: 2024,
    region: 'SRI LANKA'
  },
  {
    id: 'ET_SL_24_04',
    logo: 'https://sl.intexsouthasia.com/assets/img/testimonials/exhibitor-testimonials/rrr.png',
    name: 'Mr. Somwang Boonthongrungtawee',
    designation: 'CEO',
    company: 'Numrung Rayon Co. Ltd.',
    country: 'Thailand',
    message: "We are a nylon yarn spinning company and we actually have a few customers here, but this is the first time we are exhibiting at Intex Sri Lanka. I am pleased to say that in the past 2 days, we have found many new customers interested in our new technology dope dyed-yarn which is a sustainable and eco-friendly product. WIth the positive response we are getting, we are very happy to be here and hope to come back next year.",
    showName: 'Intex Sri Lanka',
    year: 2024,
    region: 'SRI LANKA'
  },
];

const ExhibitorsTestimonialPage: React.FC = () => {
  const [filterLocation, setFilterLocation] = useState('ALL');
  const [filterYear, setFilterYear] = useState('ALL');

  const filteredData = useMemo(() => {
    const regionRank = (r: string) => {
      const upper = r.toUpperCase();
      return upper === 'SRI LANKA' ? 0 : upper === 'BANGLADESH' ? 1 : 2;
    };
    return TESTIMONIALS_CONTENT.filter(item => {
      const locationMatch = filterLocation === 'ALL' || item.region.toUpperCase() === filterLocation;
      const yearMatch = filterYear === 'ALL' || item.year.toString() === filterYear;
      return locationMatch && yearMatch;
    }).sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return regionRank(a.region) - regionRank(b.region);
    });
  }, [filterLocation, filterYear]);



  const locations = [
    { value: 'ALL', label: 'All' },
    { value: 'SRI LANKA', label: 'Sri Lanka' },
    { value: 'BANGLADESH', label: 'Bangladesh' },
  ];
  const years = [
    { value: 'ALL', label: 'All' },
    { value: '2026', label: '2026' },
    { value: '2025', label: '2025' },
    { value: '2024', label: '2024' },
  ];

  /* Strict 2-size typography tokens used consistently across the entire page */
  const HEADING_SIZE = 'text-2xl sm:text-3xl';
  const BODY_SIZE = 'text-base';

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Page Title & Filters */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="space-y-8"
        >
          <div className="border-b border-archive-charcoal/20 pb-8 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-[3px] rounded-full bg-archive-clay" />
              <span className={`${BODY_SIZE} font-bold tracking-wide text-archive-clay`}>
                Exhibitor Voices
              </span>
            </div>
            <h1 className="font-sora text-4xl sm:text-5xl md:text-[62px] font-extrabold tracking-tight leading-[1.06] text-archive-charcoal">
              Exhibitor <span className="text-archive-clay">Testimonials</span>
            </h1>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-archive-charcoal/15 pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`${BODY_SIZE} font-bold text-archive-charcoal/70 mr-1`}>
                Show Location:
              </span>
              {locations.map((loc) => (
                <button
                  key={loc.value}
                  type="button"
                  onClick={() => setFilterLocation(loc.value)}
                  className={`px-5 py-2 rounded-full ${BODY_SIZE} font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                    filterLocation === loc.value
                      ? 'bg-archive-clay text-white shadow-md'
                      : 'bg-white/80 text-archive-charcoal hover:bg-white border border-archive-charcoal/10'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className={`${BODY_SIZE} font-bold text-archive-charcoal/70 mr-1`}>
                Edition Year:
              </span>
              {years.map((yr) => (
                <button
                  key={yr.value}
                  type="button"
                  onClick={() => setFilterYear(yr.value)}
                  className={`px-5 py-2 rounded-full ${BODY_SIZE} font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                    filterYear === yr.value
                      ? 'bg-archive-charcoal text-white shadow-md'
                      : 'bg-white/80 text-archive-charcoal hover:bg-white border border-archive-charcoal/10'
                  }`}
                >
                  {yr.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Grid */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto min-h-[420px]">
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-7 sm:p-8 group flex flex-col justify-between h-full border border-archive-charcoal/10 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-archive-clay/40 transition-all duration-300"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-start gap-4">
                    <div className="w-24 h-20 rounded-xl border border-archive-charcoal/10 p-2 bg-archive-cream/40 flex items-center justify-center overflow-hidden group-hover:bg-white transition-colors duration-300 shrink-0">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={item.logo}
                        alt={item.company}
                        className="max-w-full max-h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.company)}&background=DBD3D0&color=2F2C2C&bold=true`;
                        }}
                      />
                    </div>
                    <Quote size={22} className="text-archive-clay/25 shrink-0" />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className={`font-sora ${BODY_SIZE} font-extrabold text-archive-charcoal tracking-tight group-hover:text-archive-clay transition-colors`}>
                        {item.name}
                      </h2>
                      <p className={`${BODY_SIZE} font-medium text-archive-charcoal/60 leading-snug`}>
                        {item.designation}
                      </p>
                      <p className={`${BODY_SIZE} font-bold text-archive-clay leading-snug`}>
                        {item.company}
                      </p>
                    </div>

                    <p className={`${BODY_SIZE} font-medium leading-[1.8] text-archive-charcoal text-justify`}>
                      &ldquo;{item.message}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-archive-charcoal/10 flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-2 ${BODY_SIZE} font-semibold text-archive-charcoal/75`}>
                    <span className="w-2 h-2 rounded-full bg-archive-clay shrink-0" />
                    {item.showName} · {item.year}
                  </span>
                  <span className={`${BODY_SIZE} font-medium text-archive-charcoal/60`}>
                    {item.country}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-28 rounded-3xl flex flex-col items-center justify-center border border-dashed border-archive-charcoal/20 text-center bg-white/60 px-6">
            <Search size={36} className="text-archive-clay/40 mb-4" />
            <span className={`${BODY_SIZE} font-bold text-archive-charcoal/70`}>
              No Testimonials Found for Selected Filters
            </span>
            <button
              type="button"
              onClick={() => { setFilterLocation('ALL'); setFilterYear('ALL'); }}
              className={`mt-6 px-6 py-2.5 rounded-full bg-archive-charcoal text-white ${BODY_SIZE} font-bold tracking-wide hover:bg-archive-clay transition-colors cursor-pointer`}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mt-20">
        <div className="bg-archive-charcoal rounded-3xl border-l-4 border-archive-clay px-8 py-14 md:px-14 md:py-16 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-[360px] h-[360px] bg-archive-clay/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-5">
            <h2 className={`font-sora ${HEADING_SIZE} font-extrabold text-white tracking-tight`}>
              Ready to <span className="text-archive-clay">Join Intex?</span>
            </h2>
            <p className={`text-white/80 ${BODY_SIZE} font-medium max-w-2xl leading-relaxed`}>
              Secure your booth space or register as a buyer for the upcoming editions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3 w-full sm:w-auto">
              <a
                href="#enquiry-form"
                className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal font-bold ${BODY_SIZE} tracking-wide transition-colors w-full sm:w-auto shadow-md`}
              >
                <span>Exhibitor Enquiry</span>
                <ArrowUpRight size={18} />
              </a>
              <Link
                to="/buyer-registration?country=sl"
                className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border-2 border-white/30 text-white hover:bg-white hover:text-archive-charcoal hover:border-white font-bold ${BODY_SIZE} tracking-wide transition-colors w-full sm:w-auto`}
              >
                <span>Buyer Registration</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExhibitorsTestimonialPage;
