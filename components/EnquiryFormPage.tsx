import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { APPLICATION_FORM_PDF } from '../constants/applicationForm';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send
} from 'lucide-react';

interface FormDataState {
  exhibit_type: string;
  exhibit_country: string[];
  fname: string;
  designation: string;
  organisation: string;
  nob: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  tel_countrycode: string;
  tel_citycode: string;
  telephone: string;
  mobile_countrycode: string;
  mobile: string;
  primary_email: string;
  alternative_email: string;
  website: string;
  product_cat: string[];
  product_cat_other: string;
  agree: boolean;
}

interface FormErrors {
  exhibit_country?: string;
  fname?: string;
  designation?: string;
  organisation?: string;
  nob?: string;
  address?: string;
  city?: string;
  country?: string;
  pincode?: string;
  mobile?: string;
  primary_email?: string;
  agree?: string;
}

const EnquiryFormPage: React.FC = () => {
  const location = useLocation();

  type TargetEventType = 'srilanka' | 'bangladesh' | 'india' | 'indonesia' | null;

  const targetEvent: TargetEventType = useMemo(() => {
    const search = location.search.toLowerCase();
    const hash = location.hash.toLowerCase();
    const path = location.pathname.toLowerCase();
    const all = `${search} ${hash} ${path}`;

    if (all.includes('indonesia') || all.includes('asean') || all.includes('jakarta') || search.includes('event=id') || hash.includes('event=id')) {
      return 'indonesia';
    }
    if (all.includes('srilanka') || all.includes('sri-lanka') || all.includes('sri_lanka') || all.includes('colombo') || search.includes('event=sl') || hash.includes('event=sl')) {
      return 'srilanka';
    }
    if (all.includes('bangladesh') || all.includes('dhaka') || search.includes('event=bd') || hash.includes('event=bd')) {
      return 'bangladesh';
    }
    if (all.includes('india') || all.includes('delhi') || search.includes('event=in') || hash.includes('event=in')) {
      return 'india';
    }
    return null;
  }, [location.search, location.hash, location.pathname]);

  const getEventCountry = (t: TargetEventType): string => {
    switch (t) {
      case 'indonesia': return 'Indonesia';
      case 'srilanka': return 'Sri Lanka';
      case 'bangladesh': return 'Bangladesh';
      case 'india': return 'India';
      default: return 'Sri Lanka';
    }
  };

  const isSponsorEnquiry = useMemo(() => {
    const all = `${location.search} ${location.hash} ${location.pathname}`.toLowerCase();
    return all.includes('type=sponsor') || all.includes('sponsor');
  }, [location.search, location.hash, location.pathname]);

  const [formData, setFormData] = useState<FormDataState>({
    exhibit_type: isSponsorEnquiry ? 'I would like to be one of the Sponsor' : 'I would like to Exhibit',
    exhibit_country: targetEvent === 'india' ? [] : targetEvent ? [getEventCountry(targetEvent)] : ['Sri Lanka'],
    fname: '',
    designation: '',
    organisation: '',
    nob: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    tel_countrycode: '',
    tel_citycode: '',
    telephone: '',
    mobile_countrycode: '',
    mobile: '',
    primary_email: '',
    alternative_email: '',
    website: '',
    product_cat: [],
    product_cat_other: '',
    agree: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (targetEvent) {
      setFormData((prev) => ({
        ...prev,
        exhibit_country: targetEvent === 'india' ? [] : [getEventCountry(targetEvent)],
      }));
    }
  }, [targetEvent]);

  useEffect(() => {
    if (isSponsorEnquiry) {
      setFormData((prev) => ({
        ...prev,
        exhibit_type: 'I would like to be one of the Sponsor',
      }));
    }
  }, [isSponsorEnquiry]);
  const [statusModal, setStatusModal] = useState<{
    show: boolean;
    type: 'success' | 'error';
    title: string;
    message: string;
  }>({
    show: false,
    type: 'success',
    title: '',
    message: '',
  });

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (targetEvent !== 'india' && formData.exhibit_country.length === 0) {
      newErrors.exhibit_country = 'Please select at least one exhibit location';
      isValid = false;
    }
    if (!formData.fname.trim()) {
      newErrors.fname = 'Name is required';
      isValid = false;
    }
    if (!formData.designation.trim()) {
      newErrors.designation = 'Designation is required';
      isValid = false;
    }
    if (!formData.organisation.trim()) {
      newErrors.organisation = 'Organisation is required';
      isValid = false;
    }
    if (!formData.nob.trim()) {
      newErrors.nob = 'Nature of business is required';
      isValid = false;
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
      isValid = false;
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
      isValid = false;
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
      isValid = false;
    }
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode/Zipcode is required';
      isValid = false;
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required and should be 10 digits';
      isValid = false;
    }
    if (!formData.primary_email.trim()) {
      newErrors.primary_email = 'Primary email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.primary_email)) {
      newErrors.primary_email = 'Please enter a valid email address';
      isValid = false;
    }
    if (!formData.agree) {
      newErrors.agree = 'You must agree to the privacy policy terms';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;

      if (name === 'agree') {
        setFormData((prev) => ({ ...prev, agree: checked }));
        if (checked && errors.agree) {
          setErrors((prev) => ({ ...prev, agree: undefined }));
        }
      } else if (name === 'exhibit_country') {
        setFormData((prev) => {
          const list = checked
            ? [...prev.exhibit_country, value]
            : prev.exhibit_country.filter((item) => item !== value);
          return { ...prev, exhibit_country: list };
        });
        if (checked && errors.exhibit_country) {
          setErrors((prev) => ({ ...prev, exhibit_country: undefined }));
        }
      } else if (name === 'product_cat') {
        setFormData((prev) => {
          const list = checked
            ? [...prev.product_cat, value]
            : prev.product_cat.filter((item) => item !== value);
          return { ...prev, product_cat: list };
        });
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      const firstErrorElement = document.querySelector('.ring-red-500');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('exhibit_type', formData.exhibit_type);
      params.append('fname', formData.fname);
      params.append('designation', formData.designation);
      params.append('organisation', formData.organisation);
      params.append('nob', formData.nob);
      params.append('address', formData.address);
      params.append('city', formData.city);
      params.append('state', formData.state);
      params.append('country', formData.country);
      params.append('pincode', formData.pincode);
      params.append('tel_countrycode', formData.tel_countrycode);
      params.append('tel_citycode', formData.tel_citycode);
      params.append('telephone', formData.telephone);
      params.append('mobile_countrycode', formData.mobile_countrycode);
      params.append('mobile', formData.mobile);
      params.append('primary_email', formData.primary_email);
      params.append('alternative_email', formData.alternative_email);
      params.append('website', formData.website);
      params.append('product_cat_other', formData.product_cat_other);
      params.append('agree', formData.agree ? 'agree' : '');

      formData.exhibit_country.forEach((country) => {
        params.append('exhibit_country[]', country);
      });

      formData.product_cat.forEach((cat) => {
        params.append('product_cat[]', cat);
      });

      const response = await fetch(
        'https://api.intexfair.com/intexworldexpo_booth_booking_enquiry.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
          },
          body: params.toString(),
        }
      );

      let result: { status?: string; message?: string } | null = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      setLoading(false);

      if (response.ok && result?.status === 'Success') {
        setStatusModal({
          show: true,
          type: 'success',
          title: 'Enquiry submitted successfully!',
          message:
            result.message ||
            'Thank you for showing interest in participating at the Intex 2027 Shows. We shall contact you soon with more details.',
        });
        setFormData({
          exhibit_type: isSponsorEnquiry ? 'I would like to be one of the Sponsor' : 'I would like to Exhibit',
          exhibit_country: targetEvent === 'india' ? [] : targetEvent ? [getEventCountry(targetEvent)] : ['Sri Lanka'],
          fname: '',
          designation: '',
          organisation: '',
          nob: '',
          address: '',
          city: '',
          state: '',
          country: '',
          pincode: '',
          tel_countrycode: '',
          tel_citycode: '',
          telephone: '',
          mobile_countrycode: '',
          mobile: '',
          primary_email: '',
          alternative_email: '',
          website: '',
          product_cat: [],
          product_cat_other: '',
          agree: false,
        });
      } else {
        setStatusModal({
          show: true,
          type: 'error',
          title: 'Submission Notice',
          message:
            result?.message ||
            'Unable to submit your enquiry right now. Please try again later.',
        });
      }
    } catch (err) {
      setLoading(false);
      setStatusModal({
        show: true,
        type: 'error',
        title: 'Submission Failed',
        message: 'Could not connect to the server. Please check your internet connection and try again.',
      });
    }
  };

  const ALL_EXHIBIT_LOCATIONS = [
    {
      id: 'bd',
      value: 'Bangladesh',
      label: 'Intex Bangladesh',
      dates: '22-23-24 June, 2027',
      venue: 'ICCB, Dhaka'
    },
    {
      id: 'sl',
      value: 'Sri Lanka',
      label: 'Intex Sri Lanka',
      dates: '4-5-6 August, 2027',
      venue: 'BMICH, Colombo'
    },
    {
      id: 'in',
      value: 'India',
      label: 'Intex India',
      dates: '',
      venue: 'Dates & Venue Announcing Soon'
    },
    {
      id: 'id',
      value: 'Indonesia',
      label: 'Intex Indonesia',
      dates: '1st Edition Â· 11-12-13 November, 2027',
      venue: 'JICC, Jakarta'
    }
  ];

  const EXHIBIT_LOCATIONS = useMemo(() => {
    if (!targetEvent) return ALL_EXHIBIT_LOCATIONS;
    const country = getEventCountry(targetEvent);
    return ALL_EXHIBIT_LOCATIONS.filter((loc) => loc.value === country);
  }, [targetEvent]);

  const getBannerDetails = () => {
    switch (targetEvent) {
      case 'srilanka':
        return {
          badge: 'Intex South Asia Â· 17th Edition Â· Colombo',
          title: 'Intex Sri Lanka Â· Booth Booking Enquiry',
          desc: 'Reserve your booth or explore partnership & sponsorship opportunities at Intex Sri Lanka (BMICH, Colombo) â€” South Asiaâ€™s premier international textile sourcing exhibition.'
        };
      case 'bangladesh':
        return {
          badge: 'Intex South Asia Â· 18th Edition Â· Dhaka',
          title: 'Intex Bangladesh Â· Booth Booking Enquiry',
          desc: 'Reserve your booth or explore partnership & sponsorship opportunities at Intex Bangladesh (ICCB, Dhaka) â€” South Asiaâ€™s fastest growing garment & textile manufacturing hub.'
        };
      case 'india':
        return {
          badge: 'Intex South Asia Â· India Edition',
          title: 'Intex India Â· Booth Booking Enquiry',
          desc: 'Reserve your booth or explore partnership & sponsorship opportunities at Intex India â€” the gateway to Indiaâ€™s massive domestic & export textile markets.'
        };
      case 'indonesia':
        return {
          badge: 'Intex ASEAN Â· Jakarta Edition',
          title: 'Intex Indonesia Â· Booth Booking Enquiry',
          desc: 'Reserve your booth or explore partnership & sponsorship opportunities at Intex Indonesia (JICC, Jakarta) â€” connecting global suppliers with Indonesia and ASEAN textile & apparel manufacturers.'
        };
      default:
        return {
          badge: 'Exhibitor & sponsor registration',
          title: 'Booth booking enquiry form',
          desc: "Reserve your booth or explore partnership & sponsorship opportunities at Intex 2027 â€” premier textile sourcing international exhibitions across South Asia & ASEAN."
        };
    }
  };

  const banner = getBannerDetails();

  const PRODUCT_CATEGORIES = [
    'Apparel Fabric',
    'Clothing Accessories',
    'Dyes & Chemicals',
    'Allied Services',
    'Fibers',
    'Yarns',
    'Others'
  ];

  const inputStyle = (hasError?: boolean) =>
    `w-full h-10 px-3 rounded-lg border-0 bg-gray-100 text-archive-charcoal text-sm placeholder-gray-400 focus:outline-none focus:ring-2 ${
      hasError ? 'ring-2 ring-red-500/80 bg-red-50/50' : 'focus:ring-archive-clay/40'
    } transition-all`;

  return (
    <div className="bg-archive-cream min-h-screen pt-32 pb-24 overflow-hidden selection:bg-archive-clay selection:text-white">
      {/* Header Banner */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto mb-12">
        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[2px] bg-archive-clay"></div>
              <span className="text-sm font-semibold text-archive-clay uppercase tracking-wider">
                {banner.badge}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-[62px] font-sora font-bold tracking-tight text-archive-charcoal">
              {banner.title}
            </h1>
          </div>

          <p className="text-base text-archive-charcoal/80 max-w-3xl leading-relaxed">
            {banner.desc}
          </p>
        </div>
      </section>

      {/* Main Form Container */}
      <section className="px-6 md:px-12 max-w-[1440px] mx-auto space-y-6">
        {/* Banner to the official Booth Application Form (PDF) */}
        <div className="bg-archive-charcoal text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl border border-white/10">
          <div className="space-y-1">
            <span className="text-sm font-black uppercase tracking-widest text-archive-clay">
              Official Contract & Space Reservation
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              Ready to apply for booth space?
            </h3>
            <p className="text-sm text-white/70 max-w-xl">
              Download the official Exhibitor Space Application & Contract Form (PDF), fill it in and email it to intexfair@worldexindia.com.
            </p>
          </div>
          <a
            href={APPLICATION_FORM_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-archive-clay hover:bg-white hover:text-archive-charcoal text-white text-sm font-black tracking-widest uppercase rounded-xl transition-all shrink-0 text-center shadow-lg"
          >
            Download Application Form (PDF)
          </a>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-archive-charcoal/10 shadow-xl p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-10">

            {/* Section 1: Option & Exhibit Country Selection */}
            <div className="space-y-6">
              {/* Exhibit Type Radio Selection */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-archive-charcoal block">
                  Select from the options:*
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'I would like to Exhibit',
                    'I would like to be one of the Sponsor'
                  ].map((option) => {
                    const isSelected = formData.exhibit_type === option;
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-2.5 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          isSelected
                            ? 'bg-archive-clay/10 text-archive-charcoal font-semibold ring-1 ring-archive-clay/40'
                            : 'bg-gray-100 hover:bg-gray-200/70 text-archive-charcoal/80'
                        }`}
                      >
                        <input
                          type="radio"
                          name="exhibit_type"
                          value={option}
                          checked={isSelected}
                          onChange={handleInputChange}
                          className="w-4 h-4 accent-archive-clay cursor-pointer"
                        />
                        <span className="text-sm">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Exhibit Country Checkboxes */}
              <div className="space-y-3 pt-2 border-t border-archive-charcoal/10">
                <h2 className="text-[17px] font-semibold text-archive-charcoal pt-2">
                  {targetEvent === 'india'
                    ? 'Selected event edition (Optional):'
                    : targetEvent
                    ? 'Selected event edition:*'
                    : 'Select exhibit country:*'}
                </h2>
                <div className={`grid gap-3 ${targetEvent ? 'grid-cols-1 max-w-md' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4'}`}>
                  {EXHIBIT_LOCATIONS.map((loc) => {
                    const isChecked = formData.exhibit_country.includes(loc.value);
                    return (
                      <label
                        key={loc.id}
                        className={`relative flex flex-col p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                          isChecked
                            ? 'bg-archive-clay/10 text-archive-charcoal font-semibold shadow-sm border border-archive-clay/40'
                            : 'bg-gray-100 hover:bg-gray-200/70 text-archive-charcoal/80'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <span className="font-semibold text-base text-archive-charcoal">
                            {loc.label}
                          </span>
                          <input
                            type="checkbox"
                            name="exhibit_country"
                            value={loc.value}
                            checked={isChecked}
                            onChange={handleInputChange}
                            disabled={!!targetEvent && targetEvent !== 'india'}
                            className="w-4 h-4 accent-archive-clay rounded cursor-pointer mt-1"
                          />
                        </div>
                        {loc.dates && (
                          <span className="text-sm text-archive-clay font-medium">
                            [{loc.dates}]
                          </span>
                        )}
                        {loc.venue && (
                          <span className="text-sm text-archive-charcoal/60 mt-1">
                            {loc.venue}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
                {errors.exhibit_country && (
                  <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={14} /> {errors.exhibit_country}
                  </p>
                )}
              </div>
            </div>

            {/* Section 2: Contact Person Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-archive-charcoal block">
                    Enter your name*
                  </label>
                  <input
                    type="text"
                    name="fname"
                    value={formData.fname}
                    onChange={handleInputChange}
                    placeholder="Enter your name*"
                    className={inputStyle(!!errors.fname)}
                  />
                  {errors.fname && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.fname}
                    </p>
                  )}
                </div>

                {/* Designation */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-archive-charcoal block">
                    Enter your designation*
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleInputChange}
                    placeholder="Enter your designation*"
                    className={inputStyle(!!errors.designation)}
                  />
                  {errors.designation && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.designation}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 3: Telephone & Mobile */}
            <div className="space-y-4">
              {/* Telephone */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-archive-charcoal block">
                  Telephone:*
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    name="tel_countrycode"
                    value={formData.tel_countrycode}
                    onChange={handleInputChange}
                    placeholder="Country Code"
                    className={inputStyle()}
                  />
                  <input
                    type="text"
                    name="tel_citycode"
                    value={formData.tel_citycode}
                    onChange={handleInputChange}
                    placeholder="City Code"
                    className={inputStyle()}
                  />
                  <input
                    type="text"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    placeholder="Enter your telephone number"
                    className={inputStyle()}
                  />
                </div>
              </div>

              {/* Mobile */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-archive-charcoal block">
                  Mobile:*
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    name="mobile_countrycode"
                    value={formData.mobile_countrycode}
                    onChange={handleInputChange}
                    placeholder="Country Code"
                    className={inputStyle()}
                  />
                  <div className="md:col-span-2 space-y-1">
                    <input
                      type="text"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="Enter your 10 digit mobile number*"
                      minLength={10}
                      maxLength={10}
                      className={inputStyle(!!errors.mobile)}
                    />
                    {errors.mobile && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Emails & Website */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-archive-charcoal block">
                    Enter your primary e-mail*
                  </label>
                  <input
                    type="email"
                    name="primary_email"
                    value={formData.primary_email}
                    onChange={handleInputChange}
                    placeholder="Enter your primary e-mail*"
                    className={inputStyle(!!errors.primary_email)}
                  />
                  {errors.primary_email && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.primary_email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-archive-charcoal block">
                    Enter your alternative e-mail
                  </label>
                  <input
                    type="email"
                    name="alternative_email"
                    value={formData.alternative_email}
                    onChange={handleInputChange}
                    placeholder="Enter your alternative e-mail"
                    className={inputStyle()}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-archive-charcoal block">
                    Enter your website
                  </label>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="Enter your website"
                    className={inputStyle()}
                  />
                </div>
              </div>
            </div>

            {/* Section 4: Company Details */}
            <div className="space-y-4">
              <div className="border-b border-archive-charcoal/10 pb-3">
                <h2 className="text-[17px] font-semibold text-archive-charcoal">
                  Company Details:*
                </h2>
              </div>

              <div className="space-y-4">
                {/* Organisation */}
                <div className="space-y-1.5">
                  <input
                    type="text"
                    name="organisation"
                    value={formData.organisation}
                    onChange={handleInputChange}
                    placeholder="Enter your organisation*"
                    className={inputStyle(!!errors.organisation)}
                  />
                  {errors.organisation && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.organisation}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div className="space-y-1.5">
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address*"
                    className={inputStyle(!!errors.address)}
                  />
                  {errors.address && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.address}
                    </p>
                  )}
                </div>

                {/* City & State */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter your city*"
                      className={inputStyle(!!errors.city)}
                    />
                    {errors.city && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="Enter your state \ province name"
                      className={inputStyle()}
                    />
                  </div>
                </div>

                {/* Country & Pincode */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      placeholder="Enter your country name*"
                      className={inputStyle(!!errors.country)}
                    />
                    {errors.country && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.country}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      placeholder="Enter your Pincode/Zipcode*"
                      className={inputStyle(!!errors.pincode)}
                    />
                    {errors.pincode && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.pincode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Nature of Business */}
                <div className="space-y-1.5">
                  <input
                    type="text"
                    name="nob"
                    value={formData.nob}
                    onChange={handleInputChange}
                    placeholder="Enter your Nature of Business*"
                    className={inputStyle(!!errors.nob)}
                  />
                  {errors.nob && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <AlertCircle size={14} /> {errors.nob}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 5: Product Category */}
            <div className="space-y-4">
              <div className="border-b border-archive-charcoal/10 pb-3">
                <h2 className="text-[17px] font-semibold text-archive-charcoal">
                  Product Category:*
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const isChecked = formData.product_cat.includes(cat);
                  return (
                    <label
                      key={cat}
                      className={`flex items-center gap-2.5 p-3 rounded-lg border-0 transition-all duration-200 cursor-pointer ${
                        isChecked
                          ? 'bg-archive-clay/10 text-archive-charcoal font-semibold'
                          : 'bg-gray-100 text-archive-charcoal/80 hover:bg-gray-200/70'
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="product_cat"
                        value={cat}
                        checked={isChecked}
                        onChange={handleInputChange}
                        className="w-4 h-4 accent-archive-clay rounded cursor-pointer"
                      />
                      <span className="text-sm">{cat}</span>
                    </label>
                  );
                })}
              </div>

              {formData.product_cat.includes('Others') && (
                <div className="pt-1">
                  <label className="text-sm font-semibold text-archive-charcoal mb-1 block">
                    Please specify other category
                  </label>
                  <input
                    type="text"
                    name="product_cat_other"
                    value={formData.product_cat_other}
                    onChange={handleInputChange}
                    placeholder="Specify category"
                    className={`${inputStyle()} max-w-md`}
                  />
                </div>
              )}
            </div>

            {/* Section 6: Agreement */}
            <div className="space-y-4 pt-2 border-t border-archive-charcoal/10">
              <div className="p-4 rounded-xl bg-gray-100 border-0 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleInputChange}
                    className="w-4 h-4 accent-archive-clay rounded cursor-pointer mt-0.5"
                  />
                  <span className="text-sm text-archive-charcoal/90 leading-relaxed">
                    I hereby agree to all the below terms & I have read and acknowledged the{' '}
                    <a
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-archive-clay font-medium underline hover:text-black transition-colors"
                    >
                      privacy policy
                    </a>{' '}
                    of Worldex India Exhibition & Promotion Pvt Ltd.
                  </span>
                </label>
                {errors.agree && (
                  <p className="text-sm text-red-500 font-medium flex items-center gap-1 pl-7">
                    <AlertCircle size={14} /> {errors.agree}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center justify-center pt-2">
              <button
                type="submit"
                disabled={loading}
                className="group relative inline-flex items-center justify-center gap-2 px-10 py-3.5 bg-gray-800 text-white font-medium text-base rounded-xl overflow-hidden shadow-lg hover:bg-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-archive-clay" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>SUBMIT &raquo;</span>
                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Status Modal */}
      <AnimatePresence>
        {statusModal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-lg w-full border border-archive-charcoal/10 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-center">
                {statusModal.type === 'success' ? (
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={32} />
                  </div>
                ) : (
                  <div className="w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    <AlertCircle size={32} />
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-archive-charcoal">
                  {statusModal.title}
                </h3>
                <p className="text-archive-charcoal/70 text-sm leading-relaxed">
                  {statusModal.message}
                </p>
              </div>

              <button
                onClick={() => setStatusModal((prev) => ({ ...prev, show: false }))}
                className="w-full py-3 bg-gray-800 text-white font-medium rounded-xl hover:bg-black transition-colors cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnquiryFormPage;
