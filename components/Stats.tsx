import React from 'react';
import { motion } from 'framer-motion';
import { Archive, Users, Globe, ShoppingBag, MapPin } from 'lucide-react';

const statsData = [
  { icon: Archive, value: '19', label: 'Editions', desc: 'Successfully Completed' },
  { icon: Users, value: '3,500+', label: 'Exhibitors', desc: 'Global Manufacturers' },
  { icon: MapPin, value: '20+', label: 'Exhibiting Countries', desc: 'International Pavilions' },
  { icon: ShoppingBag, value: '75,000+', label: 'Buyers', desc: 'Qualified Trade Visitors' },
  { icon: Globe, value: '45+', label: 'Buying Countries', desc: 'Sourcing Worldwide' },
];

const Stats: React.FC = () => {
  return (
    <section className="bg-archive-cream border-b border-archive-charcoal/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-archive-charcoal/10 border-x border-archive-charcoal/10 bg-white">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`px-6 py-12 md:px-8 md:py-14 text-center group hover:bg-archive-charcoal hover:text-archive-cream transition-all duration-500 flex flex-col items-center justify-center ${
                index === statsData.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <stat.icon size={34} strokeWidth={1.5} className="mb-5 text-archive-clay opacity-85 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-3xl md:text-4xl xl:text-5xl font-black leading-none text-archive-charcoal group-hover:text-archive-cream mb-3.5">{stat.value}</h3>
              <p className="font-sora text-base sm:text-lg md:text-[19px] font-bold tracking-wide leading-snug text-archive-charcoal group-hover:text-archive-clay">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
