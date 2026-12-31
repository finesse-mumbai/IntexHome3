
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Phone, Mail, Download, MapPin, ArrowUpRight, Info, Clock, UserCheck } from 'lucide-react';

interface Hotel {
  name: string;
  address: string;
  website: string;
  star: number;
  roomType: string;
  rates: {
    single: string;
    double: string;
    twin?: string;
  };
  distance: string;
  image: string;
  airportTransfers?: string;
  remarks?: string;
}

const HOTELS_DATA: Record<string, Hotel[]> = {
  'Sri Lanka': [
    {
      name: "Sheraton Colombo",
      address: "265 Galle Road, Kollupitiya, Colombo, Western 3000",
      website: "https://www.marriott.com/en-us/hotels/cmbsi-sheraton-colombo-hotel/",
      star: 5,
      roomType: "Deluxe Room",
      rates: {
        single: "US $160 (All Incl.)",
        double: "US $165 (All Incl.)",
        twin: "US $165 (All Incl.)"
      },
      distance: "3.5 kms - 9 mins",
      image: "/assets/img/hotel/2025/Sheratone.jpeg",
    },
    {
      name: "The Kingsbury",
      address: "No 48 Janadhipathi Mawatha, Colombo, Western 00100",
      website: "https://www.thekingsburyhotel.com/",
      star: 5,
      roomType: "Deluxe Room",
      rates: {
        single: "US $115 (All Incl.)",
        double: "US $120 (All Incl.)",
        twin: "US $120 (All Incl.)"
      },
      distance: "6 kms - 15 mins",
      image: "/assets/img/hotel/2025/The Kingsbury.jpeg",
    },
    {
      name: "Cinnamon Grand",
      address: "77 Galle Road, Colombo, Western 00300",
      website: "https://www.cinnamonhotels.com/",
      star: 5,
      roomType: "Premium Room",
      rates: {
        single: "US $140 (All Incl.)",
        double: "US $145 (All Incl.)",
        twin: "US $145 (All Incl.)"
      },
      distance: "5.3 kms - 13 mins",
      image: "/assets/img/hotel/2025/Cinamon Grand Hotel.png",
    },
    {
      name: "Cinnamon Lakeside",
      address: "115, Sir Chittampalam A Gardiner Mawatha, Colombo, Western Province 00200",
      website: "https://www.cinnamonhotels.com/cinnamonlakesidecolombo",
      star: 5,
      roomType: "Superior Room",
      rates: {
        single: "US $110 (All Incl.)",
        double: "US $115 (All Incl.)",
        twin: "US $115 (All Incl.)"
      },
      distance: "5 kms - 11 mins",
      image: "/assets/img/hotel/2025/Cinnamon Grand Lakeside.jpg",
    },
    {
      name: "Taj Samudra",
      address: "25, Galle Face Centre Road, Colombo, Colombo District 09411",
      website: "https://www.tajhotels.com/en-in/taj/taj-samudra-colombo/",
      star: 5,
      roomType: "Deluxe City Facing Room",
      rates: {
        single: "US $115 (All Incl.)",
        double: "US $120 (All Incl.)",
        twin: "US $120 (All Incl.)"
      },
      distance: "5.3 kms - 17 mins",
      image: "/assets/img/hotel/2025/Taj Samudra.jpeg",
    },
    {
      name: "Hilton Colombo",
      address: "2 Sir Chittampalam A Gardiner Mawatha, Colombo 02, Colombo, Colombo District",
      website: "https://www.hilton.com/en/hotels/colhitw-hilton-colombo/",
      star: 5,
      roomType: "Superior Room",
      rates: {
        single: "US $125 (All Incl.)",
        double: "US $135 (All Incl.)",
        twin: "US $135 (All Incl.)"
      },
      distance: "6 kms - 15 mins",
      image: "/assets/img/hotel/2025/Hilton Colombo.jpeg",
    },
    {
      name: "Courtyard By Marriott Colombo",
      address: "Colombo City Centre, 137 Muttiah Road, Colombo, Western 00200",
      website: "https://www.marriott.com/en-us/hotels/cmbcy-courtyard-colombo/",
      star: 4,
      roomType: "Superior Room",
      rates: {
        single: "US $100 (All Incl.)",
        double: "US $110 (All Incl.)",
        twin: "US $110 (All Incl.)"
      },
      distance: "3.3 kms - 9 mins",
      image: "/assets/img/hotel/2025/Courtyard by Marriott Colombo.jpg",
    },
    {
      name: "Marino Beach",
      address: "590 Marine Drive, Colombo, Western 00300",
      website: "https://www.marinobeach.com/",
      star: 4,
      roomType: "Superior Room",
      rates: {
        single: "US $115 (All Incl.)",
        double: "US $120 (All Incl.)",
        twin: "US $120 (All Incl.)"
      },
      distance: "3 kms - 9 mins",
      image: "/assets/img/hotel/2025/marina.jpeg",
    },
    {
      name: "Granbell Hotel",
      address: "282/5 Kollupitiya Road, Marine Drive, Colombo, Western Province 00300",
      website: "https://granbellhotel.lk/",
      star: 4,
      roomType: "Standard Room",
      rates: {
        single: "US $85 (All Incl.)",
        double: "US $95 (All Incl.)",
        twin: "US $95 (All Incl.)"
      },
      distance: "3.5 kms - 9 mins",
      image: "/assets/img/hotel/2025/Granbell Colombo.jpg",
    },
    {
      name: "Ramada Colombo",
      address: "30 Sir Mohamed Macan Makar Mawatha, Colombo, 00300",
      website: "https://www.wyndhamhotels.com/ramada/colombo-sri-lanka/",
      star: 4,
      roomType: "Deluxe Room",
      rates: {
        single: "US $85 (All Incl.)",
        double: "US $95 (All Incl.)",
        twin: "US $95 (All Incl.)"
      },
      distance: "4.9 kms - 11 mins",
      image: "/assets/img/hotel/2025/Ramada Colombo.png",
      remarks: "Based on minimum of 15 rooms per night",
    },

    {
      name: "Mandarina Colombo",
      address: "433 Galle Road Colombo 3, Colombo, Western 00300",
      website: "https://www.mandarinacolombo.com/",
      star: 4,
      roomType: "Deluxe Room",
      rates: {
        single: "US $80 (All Incl.)",
        double: "US $90 (All Incl.)",
        twin: "US $90 (All Incl.)"
      },
      distance: "2.8 kms - 9 mins",
      image: "/assets/img/hotel/2025/mandarina.jpeg",
    },
    {
      name: "Radisson Colombo",
      address: "36-38 Clifford Pl, Colombo 00400, Sri Lanka",
      website: "http://www.radissonhotels.com/",
      star: 4,
      roomType: "Superior Room",
      rates: {
        single: "US $105 (All Incl.)",
        double: "US $110 (All Incl.)",
        twin: "US $110 (All Incl.)"
      },
      distance: "2.8 kms - 9 mins",
      image: "/assets/img/hotel/2025/exterior.jpg",
    }
  ],
  'Bangladesh': [
    {
      name: "Hotel Dhaka Regency",
      address: "Airport Road, Nikunja 2, Dhaka 1229, Bangladesh",
      website: "https://www.dhakaregency.com",
      star: 5,
      roomType: "Standard",
      rates: {
        single: "US $85 (All Inclusive)",
        double: "US $100 (All Inclusive)",
        twin: "US $100 (All Inclusive)"
      },
      distance: "4.2 km - 10 mins",
      image: "/assets/img/hotel/2025/Dhaka_Regency.jpg",
      airportTransfers: "Airport Transfers Complimentary",
    },
    {
      name: "Renaissance Dhaka Gulshan Hotel",
      address: "78 Gulshan Avenue Dhaka 1212, Bangladesh",
      website: "http://renaissancedhakagulshan.com/",
      star: 5,
      roomType: "Deluxe Room",
      rates: {
        single: "US $100 (All Inclusive)",
        double: "US $123 (All Inclusive)"
      },
      distance: "12 km - 30 min",
      image: "/assets/img/hotel/2025/renessiance.jpg",
      airportTransfers: "US $50 with taxes",
    },
    {
      name: "Crowne Plaza Dhaka Gulshan",
      address: "6/A North Avenue, C/A Gulshan-2, Dhaka, Dhaka Division 1212",
      website: "https://www.ihg.com/crowneplaza/hotels/us/en/dhaka/daccr/hoteldetail",
      star: 5,
      roomType: "Standard King Room",
      rates: {
        single: "US $99 (All Inclusive)",
        double: "US $130 (All Inclusive)"
      },
      distance: "7.3 km - 16 mins",
      image: "/assets/img/hotel/2025/Crowne Plaza.jpg",
      airportTransfers: "US $28 per way per person",
    },
    {
      name: "Le Meridien",
      address: "79/A Commercial Area, Airport Road, Nikunja 02, Khilkhet, Dhaka 1229, Bangladesh",
      website: "https://www.marriott.com/en-us/hotels/dacmd-le-meridien-dhaka/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0",
      star: 5,
      roomType: "Standard King Room",
      rates: {
        single: "US $165 (All Inclusive)",
        double: "US $200 (All Inclusive)"
      },
      distance: "3.2 km - 7 minutes",
      image: "/assets/img/hotel/2025/LeMeridien.webp",
      airportTransfers: "US $26 per way per person",
    },
    {
      name: "Best Western PLUS Runway",
      address: "Plot 1C -2C, 17-18, Road Kobi Farooq Shoroni, Dhaka, Dhaka Division 1229",
      website: "https://bwplusrunway.com",
      star: 4,
      roomType: "Standard King Room",
      rates: {
        single: "US $90 (All Inclusive)",
        double: "US $120 (All Inclusive)"
      },
      distance: "3.7 km - 9 mins",
      image: "/assets/img/hotel/2025/Best Western Plus Runway.jpg",
      airportTransfers: "Airport Transfers Complimentary",
    },
    {
      name: "Ascott Palace Dhaka",
      address: "Baridhara Diplomatic Area, House 14, Road 6, Dhaka 1212, Bangladesh",
      website: "https://www.ascottpalace.com/",
      star: 4,
      roomType: "Superior Room",
      rates: {
        single: "US $85 (All Inclusive)",
        double: "US $110 (All Inclusive)"
      },
      distance: "5.1 km - 16 mins",
      image: "/assets/img/hotel/2025/Ascott Palace.jpg",
      airportTransfers: "Airport Transfers Complimentary",
    },
    {
      name: "Hotel Bengal Blueberry",
      address: "House # 1/A, Road # 90, Gulshan-2, Gulshan, Dhaka 1212",
      website: "https://www.bengalblueberry.com",
      star: 4,
      roomType: "Deluxe Room",
      rates: {
        single: "US $70 (All Inclusive)",
        double: "US $80 (All Inclusive)"
      },
      distance: "5.1 km - 16 mins",
      image: "/assets/img/hotel/2025/Bengal Blueberry.jpg",
      airportTransfers: "Airport Transfers Complimentary",
    },
    {
      name: "Royal Park Residence Hotel",
      address: "No.85, Road No.25A, Block A, Banani, Gulshan, Dhaka 1213",
      website: "https://www.royalparkdhaka.com",
      star: 3,
      roomType: "Superior Queen Room",
      rates: {
        single: "US $82 (All Inclusive)",
        double: "US $101 (All Inclusive)"
      },
      distance: "6.2 km - 13 mins",
      image: "/assets/img/hotel/2025/Royal Park.jpg",
      airportTransfers: "Airport Transfers Complimentary",
      remarks: "Royal King Room: Single Occupancy - US $95 (All Inclusive), Double Occupancy - US $114 (All Inclusive)",
    },
    {
      name: "Hotel Lake Castle",
      address: "Plot # 1A, Road # 68/A, Gulshan-2, Rd No 63, Dhaka, Dhaka Division 1212",
      website: "https://hotellakecastle.com/",
      star: 3,
      roomType: "Deluxe Single Room",
      rates: {
        single: "US $70 (All Inclusive)",
        double: "US $90 (All Inclusive)"
      },
      distance: "6.7 km - 14 mins",
      image: "/assets/img/hotel/2025/Lake Castle.jpg",
      airportTransfers: "Airport Transfers Complimentary",
    }
  ]
};


const SECTION_HEADING = 'text-xl sm:text-2xl';
const BODY_TEXT = 'text-base';

const HotelsTravelPage: React.FC = () => {
  const [activeShow, setActiveShow] = useState('Sri Lanka');
  const shows = Object.keys(HOTELS_DATA);
  const activeHotels = HOTELS_DATA[activeShow] ?? [];
  const bookingDeadline = activeShow === 'Bangladesh' ? '1st May, 2026' : '15th July, 2026';

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < count ? '#EE7539' : 'none'}
        className={i < count ? 'text-archive-clay' : 'text-archive-charcoal/20'}
      />
    ));
  };

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Header Section */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="border-b border-archive-charcoal/20 pb-8 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-10 h-[3px] rounded-full bg-archive-clay" />
              <span className={`${BODY_TEXT} font-bold tracking-wide text-archive-clay`}>
                Official Partner Hotels &amp; Travel
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-extrabold tracking-tight leading-[1.06] text-archive-charcoal">
              Hotels &amp; <span className="text-archive-clay">Travel</span>
            </h1>
          </div>

          {/* Show Tabs Selector */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {shows.map((show) => {
              const isActive = activeShow === show;
              return (
                <button
                  key={show}
                  type="button"
                  onClick={() => setActiveShow(show)}
                  className={`px-6 py-2.5 rounded-full ${BODY_TEXT} font-bold tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-archive-charcoal text-white shadow-md'
                      : 'bg-white/85 text-archive-charcoal hover:bg-white border border-archive-charcoal/10'
                  }`}
                >
                  {show}
                </button>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Grid of Hotels */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeShow}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {activeHotels.map((hotel) => (
              <div
                key={hotel.name}
                className="group bg-white rounded-2xl border border-archive-charcoal/10 overflow-hidden flex flex-col h-full shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-archive-clay/40 transition-all duration-300"
              >
                {/* Image Frame */}
                <div className="aspect-[16/10] relative overflow-hidden bg-archive-cream/40 shrink-0">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-sm px-3.5 py-1.5 flex items-center gap-1 shadow-sm">
                    {renderStars(hotel.star)}
                  </div>
                </div>

                {/* Content Frame */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-6">
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <h2 className={`font-sora ${SECTION_HEADING} font-bold tracking-tight leading-snug text-archive-charcoal group-hover:text-archive-clay transition-colors`}>
                        {hotel.name}
                      </h2>
                      <div className={`flex items-start gap-2 ${BODY_TEXT} font-medium text-archive-charcoal/75 leading-relaxed`}>
                        <MapPin size={17} className="text-archive-clay mt-1 shrink-0" />
                        <span>{hotel.address}</span>
                      </div>
                    </div>

                    {/* Structured Room & Rate Box */}
                    <div className={`rounded-xl bg-archive-cream/70 border border-archive-charcoal/10 p-4 space-y-2.5 ${BODY_TEXT}`}>
                      <div className="flex items-baseline justify-between gap-3 pb-2 border-b border-archive-charcoal/10">
                        <span className="font-semibold text-archive-charcoal/70 shrink-0">Room Type</span>
                        <span className="font-bold text-archive-charcoal text-right">{hotel.roomType}</span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-archive-charcoal/70 shrink-0">Single</span>
                        <span className="font-bold text-archive-charcoal text-right">{hotel.rates.single}</span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-archive-charcoal/70 shrink-0">Double</span>
                        <span className="font-bold text-archive-charcoal text-right">{hotel.rates.double}</span>
                      </div>
                      {hotel.rates.twin && (
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-semibold text-archive-charcoal/70 shrink-0">Twin</span>
                          <span className="font-bold text-archive-charcoal text-right">{hotel.rates.twin}</span>
                        </div>
                      )}
                      {hotel.airportTransfers && (
                        <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-archive-charcoal/10">
                          <span className="font-semibold text-archive-charcoal/70 shrink-0">Airport Transfers</span>
                          <span className="font-bold text-archive-charcoal text-right">{hotel.airportTransfers}</span>
                        </div>
                      )}
                    </div>

                    {hotel.remarks && (
                      <p className={`${BODY_TEXT} font-medium leading-relaxed text-archive-charcoal/75 text-justify`}>
                        {hotel.remarks}
                      </p>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className={`pt-4 border-t border-archive-charcoal/10 flex flex-wrap items-center justify-between gap-3 ${BODY_TEXT}`}>
                    <div className="inline-flex items-center gap-2 font-semibold text-archive-charcoal/80">
                      <Clock size={16} className="text-archive-clay shrink-0" />
                      <span>{hotel.distance}</span>
                    </div>
                    <a
                      href={hotel.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-archive-clay hover:text-archive-charcoal transition-colors"
                    >
                      <span>Visit Website</span>
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Important Information & Contact Section */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Important Info Column */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 md:p-12 space-y-8 border border-archive-charcoal/10 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="space-y-3 border-b border-archive-charcoal/15 pb-5">
              <div className="inline-flex items-center gap-3">
                <Info size={20} className="text-archive-clay shrink-0" />
                <h2 className={`font-sora ${SECTION_HEADING} font-bold tracking-tight text-archive-charcoal`}>
                  Important Information
                </h2>
              </div>
            </div>

            <ul className="space-y-4">
              {[
                `Kindly send us the duly filled hotel booking form on or before ${bookingDeadline}.`,
                'The room rates include Buffet Breakfast, Wi-Fi & Complimentary In-Room Amenities.',
                'Full payment should be made in advance for booking the rooms.',
                'Above room rates are applicable on a first come, first served basis.',
                'Rooms are subject to availability at the time of booking.',
                'Airport & Venue transfers can be arranged on request at an additional cost.',
              ].map((item, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-3.5 ${BODY_TEXT} font-medium leading-[1.75] text-archive-charcoal/90`}
                >
                  <span className="w-2 h-2 rounded-full bg-archive-clay mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`p-6 rounded-2xl border border-archive-charcoal/10 bg-archive-cream/60 ${BODY_TEXT} font-medium italic text-archive-charcoal leading-relaxed text-justify`}>
            &ldquo;I hereby confirm booking with hotel selected above and would be responsible to pay all relevant charges occurring during the duration of my stay.&rdquo;
          </div>
        </div>

        {/* Contact Registry Column */}
        <div className="lg:col-span-5 bg-archive-charcoal rounded-3xl border-l-4 border-archive-clay p-8 sm:p-10 md:p-12 text-white flex flex-col justify-between gap-10 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-archive-clay/15 rounded-full blur-[90px] pointer-events-none" />

          <div className="space-y-8 relative z-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[2px] rounded-full bg-archive-clay" />
                <span className={`${BODY_TEXT} font-bold text-archive-clay`}>
                  Booking Registry
                </span>
              </div>
              <h3 className={`font-sora ${SECTION_HEADING} font-bold leading-snug text-white`}>
                For More Info &amp; Hotel Bookings
              </h3>
            </div>

            <div className="space-y-4">
              {[
                { name: 'Mr. Vijay Pathak', tel: '+91 9082331784', mail: 'vijay@worldexindia.com' },
              ].map((contact, i) => (
                <div
                  key={i}
                  className="space-y-4 p-6 rounded-2xl bg-white/[0.05] border border-white/15 hover:border-archive-clay/50 transition-colors"
                >
                  <div className={`flex items-center gap-3 ${BODY_TEXT} font-bold text-white`}>
                    <UserCheck size={18} className="text-archive-clay shrink-0" />
                    <span>{contact.name}</span>
                  </div>
                  <div className="space-y-2.5">
                    <a
                      href={`tel:${contact.tel}`}
                      className={`flex items-center gap-3 ${BODY_TEXT} font-medium text-white/85 hover:text-archive-clay transition-colors`}
                    >
                      <Phone size={16} className="text-archive-clay shrink-0" />
                      <span>{contact.tel}</span>
                    </a>
                    <a
                      href={`mailto:${contact.mail}`}
                      className={`flex items-center gap-3 ${BODY_TEXT} font-medium text-white/85 hover:text-archive-clay transition-colors break-all`}
                    >
                      <Mail size={16} className="text-archive-clay shrink-0" />
                      <span>{contact.mail}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <a
              href="/assets/intex-srilanka/pdf/Hotel-Booking-Form.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-4 px-7 rounded-full bg-archive-clay hover:bg-white text-white hover:text-archive-charcoal font-bold ${BODY_TEXT} tracking-wide transition-colors flex items-center justify-center gap-3 group shadow-md`}
            >
              <span>Download Booking Form</span>
              <Download size={18} className="group-hover:translate-y-0.5 transition-transform shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HotelsTravelPage;
