
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FileText, BarChart3, History, HelpCircle, Download, ArrowUpRight } from 'lucide-react';
import { RESOURCES } from '../constants';

const iconMap: Record<string, any> = {
  FileText,
  BarChart3,
  History,
  HelpCircle,
};

const Resources: React.FC = () => {
  return (
    <section className="py-14 md:py-16 bg-archive-cream text-archive-charcoal border-t border-archive-charcoal/5 relative overflow-hidden" id="resources">
      {/* Large background decorative text */}
      <div className="absolute top-0 right-0 h-full flex items-center pointer-events-none select-none">
        <span className="text-[12vw] font-black text-archive-charcoal opacity-[0.02] rotate-90 leading-none uppercase tracking-tighter">COLLATERALS</span>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-10 md:mb-12 space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2.5px] rounded-full bg-archive-clay" />
            <span className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-archive-clay">
              Resources
            </span>
          </div>
          <h2 className="font-sora text-[28px] sm:text-[40px] md:text-[50px] font-bold tracking-tight leading-[1.08] text-archive-charcoal">
            Download <span className="text-archive-clay">Collaterals</span>
          </h2>
          <div className="relative w-full h-px bg-archive-charcoal/15 mt-4">
            <span className="absolute left-0 top-0 h-[3px] w-20 rounded-full bg-archive-clay -translate-y-[1px]" />
          </div>
        </div>

        {/* Premium Modular Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RESOURCES.map((resource, index) => (
            <ResourceModule key={resource.id} resource={resource} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ResourceModule: React.FC<{ resource: any; index: number }> = ({ resource, index }) => {
  const IconComponent = iconMap[resource.icon];
  const navigate = useNavigate();

  // 1st and 3rd are white, 2nd and 4th are charcoal
  const bgClass = (index === 0 || index === 2) ? 'bg-white' : 'bg-archive-charcoal';

  const isDarkBg = bgClass === 'bg-archive-charcoal';
  const isTitleOrange = true;

  const handleClick = () => {
    if (resource.link.startsWith('http')) {
      window.open(resource.link, '_blank', 'noopener,noreferrer');
    } else {
      navigate(resource.link);
      window.scrollTo(0, 0);
    }
  };

  return (
    <motion.div
      onClick={handleClick}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative min-h-[380px] sm:min-h-[420px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between rounded-3xl border border-archive-charcoal/10 overflow-hidden cursor-pointer transition-all duration-700 ${bgClass} ${isDarkBg ? 'text-white' : 'text-archive-charcoal hover:brightness-95 shadow-sm'}`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-t ${isDarkBg ? 'from-black/40' : 'from-archive-charcoal/5'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>

      {/* Center Icon & Title */}
      <div className="relative z-10 space-y-8">
        <div className={`relative w-16 h-16 border ${isDarkBg ? 'border-white/20 bg-white/10' : 'border-archive-charcoal/10 bg-white'} flex items-center justify-center transition-all duration-500 group-hover:border-archive-clay group-hover:bg-archive-clay group-hover:text-white`}>
          {IconComponent && <IconComponent size={24} strokeWidth={1.5} className={isDarkBg ? 'text-white group-hover:text-white' : 'text-archive-clay group-hover:text-white'} />}

          {/* Decorative Brackets */}
          <div className={`absolute -top-1 -left-1 w-2 h-2 border-t border-l ${isDarkBg ? 'border-white' : 'border-archive-clay'} group-hover:opacity-100 transition-opacity`}></div>
          <div className={`absolute -bottom-1 -right-1 w-2 h-2 border-b border-r ${isDarkBg ? 'border-white' : 'border-archive-clay'} group-hover:opacity-100 transition-opacity`}></div>
        </div>

        <div className="space-y-4">
          <h3 className={`font-sora text-xl sm:text-2xl font-bold tracking-tight leading-snug transition-colors duration-500 ${isTitleOrange ? 'text-archive-clay' : (isDarkBg ? 'text-white group-hover:text-white/80' : 'text-archive-charcoal group-hover:text-archive-clay')}`}>
            {resource.title}
          </h3>
          <p className={`text-sm sm:text-base font-medium leading-relaxed transition-colors duration-500 ${isDarkBg ? 'text-white/95 group-hover:text-white' : 'text-archive-charcoal/90 group-hover:text-archive-charcoal'}`}>
            {resource.description}
          </p>
        </div>
      </div>

      <div className="relative z-10 pt-6 mt-8">
        <div className={`flex w-full items-center justify-center gap-3 py-3.5 px-6 rounded-full transition-all duration-500 ${isDarkBg ? 'bg-white/15 text-white hover:bg-white hover:text-archive-charcoal' : 'bg-white text-archive-charcoal hover:bg-archive-charcoal hover:text-white border border-archive-charcoal/15'}`}>
          <span className="text-sm sm:text-base font-bold tracking-wide">View Details</span>
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </div>
      </div>


    </motion.div>
  );
};

export default Resources;
