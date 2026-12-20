'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
  Tag,
  ShieldCheck,
  ExternalLink,
  Check,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { Coupon, QATAR_AIRWAYS_COUPONS } from './qatarAirwaysCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.qatarairways.com/en-in/';

export default function QatarAirwaysStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = QATAR_AIRWAYS_COUPONS;

  const handleCopyCode = (coupon: Coupon) => {
    navigator.clipboard.writeText(coupon.code);
    setCopiedCode(coupon.code);
    setActiveModalCoupon(coupon);
    setShowModal(true);
    setTimeout(() => { setCopiedCode(null); }, 3000);
  };

  const handleGetDeal = () => {
    window.open(AFFILIATE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      <section className="w-full bg-[#FFFFFF] pt-6 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs md:text-sm text-[#4A4A6A] select-none mb-6">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors font-medium">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href="/stores" className="hover:text-[#5B4FBE] transition-colors font-medium">Stores</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-[#5B4FBE] font-semibold">Qatar Airways Promo Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-28 h-28 bg-[#FDF5F9] border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698966/qatar-holidays-logo_ut9z9x.webp" alt="Qatar Airways Logo" className="w-full h-auto object-contain" />
                  </a>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.9 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Qatar Airways Promo Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Travel farther for less with the latest Qatar Airways promo code and enjoy verified savings in Dec 2026. Eligible travellers can save up to 50% with Cash + Avios, up to 40% on Doha holiday packages, and up to 30% on selected international flight bookings. You can also unlock up to 14% off base fares with extra baggage, 12% off F1 travel packages, and bonus Privilege Club Avios offers. Looking for a Qatar Airways discount code? We regularly verify working deals to help you book flights and holiday packages at better prices.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="bg-[#5B4FBE] hover:bg-[#4A0E34] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Qatar Airways</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#FDF5F9]">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698966/qatar-holidays-logo_ut9z9x.webp" alt="Qatar Airways Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
            </a>
          </div>
        </div>
      </section>

      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><Tag size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">8+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div></div>
          </div>
          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#FDF0F5] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 20% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹5,000+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
          </div>
          <div className="flex items-center gap-3.5 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><ShieldCheck size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">100%</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Verified Offers</div></div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <main className="flex-1 space-y-10 order-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E8F0] select-none">
              <div>
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Qatar Airways Promo Codes & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Qatar Airways promo codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.id} className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#5B4FBE] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
                        <div className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>
                        <div className="absolute -right-3 -bottom-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>
                        <span className="text-[9px] sm:text-[11px] uppercase tracking-[1px] font-medium opacity-90 text-center">{coupon.badgeType || 'UP TO'}</span>
                        <span className="text-xl sm:text-3xl lg:text-[38px] font-black leading-none tracking-tight my-1.5 text-center">{coupon.badge ? coupon.badge.replace('UP TO ', '').replace('FLAT ', '') : '10%'}</span>
                        <span className="text-[9px] sm:text-[11px] uppercase tracking-[1px] font-medium opacity-90 text-center">OFF</span>
                      </div>
                      <div className="flex-1 flex flex-col lg:flex-row items-stretch">
                        <div className="flex-1 p-4 sm:p-5 lg:p-6 flex flex-col justify-center">
                          <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                            <span className="bg-[#5B4FBE]/10 text-[#5B4FBE] text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">{coupon.type || 'Best Offer'}</span>
                            <span className="bg-[#E6F7ED] text-[#00A854] text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">{coupon.verified || 'Verified'}</span>
                          </div>
                          <h3 className="text-base sm:text-lg lg:text-[22px] font-black text-[#0B1A30] leading-snug tracking-tight">{coupon.title}</h3>
                          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed max-w-2xl">{coupon.description}</p>
                          {coupon.points && coupon.points.length > 0 && (
                            <button onClick={() => setExpandedCouponId(isExpanded ? null : coupon.id)} className="mt-3 flex items-center gap-1 text-xs sm:text-sm font-bold text-[#5B4FBE] hover:opacity-80 w-fit transition-opacity">
                              View Details
                              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          )}
                          {isExpanded && coupon.points && (
                            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 border-t border-dashed border-slate-200 pt-4">
                              {coupon.points.map((point, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="lg:w-64 w-full border-t lg:border-t-0 lg:border-l border-dashed border-slate-300 p-4 sm:p-5 lg:p-6 flex flex-col justify-center items-center lg:items-stretch bg-transparent gap-3">
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#5B4FBE] hover:bg-[#4A0E34] text-white'}`}>
                            {isCopied ? 'Copied!' : 'Get Deal'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </main>

          <aside className="w-full lg:w-80 flex-shrink-0 self-start space-y-6 order-2">

            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    How Qatar Airways promo codes actually work
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Qatar Airways promo codes are not a flat cut on everything you buy. The terms published on Qatar Airways offer pages follow the same pattern from campaign to campaign:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The code must be entered before the flight search starts.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The saving applies to the base fare only, not to taxes, fees or airport charges.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        It cannot be combined with publicly available promotional fares.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Seats at the discounted fare are limited.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Past campaigns applied only to flights operated by Qatar Airways, not to codeshare or interline flights.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Many member offers are limited to Privilege Club members and to a set booking window and travel window.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Recent member offers have been capped at up to 10% off, with a few event campaigns going a little higher. Treat any page promising far more than that with caution, since Qatar Airways states its own limits on every offer.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Qatar Avios and Privilege Club
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Privilege Club is the Qatar Airways frequent flyer programme, and its reward currency is Avios. Qatar Airways switched to Avios in March 2022, moving existing balances over on a 1:1 basis. Members earn Avios on eligible flights and can spend them on award flights, upgrades, or as part payment through Cash + Avios.
  </p>

  <p className="text-xs font-extrabold text-[#1A1A2E] mb-3">
    A few points that affect real decisions:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Avios expire 36 months after the last earning or redemption activity on the account, so a single small transaction keeps a balance alive.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Avios accounts can be combined with a British Airways Executive Club account, with no transfer fee between the two.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Tiers run from Burgundy to Silver, Gold and Platinum. Silver needs 300 Qpoints earned within any 12-month period.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    If you fly Qatar Airways even once a year, joining Privilege Club before your Qatar Airways booking makes sense, because many member offers cannot be used without an account.
  </p>
</div>


          </aside>
        </div>
      </section>

      <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          Qatar Airways Coupon Code: Working Promo Codes and Booking Tips (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Qatar Airways coupon code is a promo code entered on qatarairways.com or in the Qatar Airways app that takes a percentage off the base fare of an air ticket. It is usually tied to a travel window, a route or a fare type, and to Privilege Club membership. A Qatar Airways discount code or Qatar Airways promo code only works when the booking matches those conditions, so read them before you search for flights.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Qatar Airways Coupon Offers and Deals</caption>
      <thead>
        <tr className="bg-gradient-to-r from-[#5B4FBE] via-[#6B5CE7] to-[#4F46E5] text-white">
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            Category
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            Discount / Price
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider">
            Offer Highlights
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            User Eligibility
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 text-sm">
        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            US Destinations
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 20% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Promo Code – Up to 20% off eligible US routes and travel dates for leisure and business flyers.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Base Fares &amp; Baggage
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 14% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Promo Code – Up to 14% off eligible base fares plus up to 45kg extra baggage on selected routes.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Doha Holidays
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 40% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Discount Code – Up to 40% off eligible Doha holiday packages for a limited time.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Flight Bookings
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 10% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Discount Code – Up to 10% off eligible destinations and fare types during the limited-time offer.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            F1 Grand Prix Packages
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 12% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Coupon Code – Up to 12% off eligible Formula 1 travel packages with flight and hospitality options.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            International Routes
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 30% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Coupon Code – Up to 30% off eligible international flight bookings made within the promo window.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Sports Travel
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              FLAT 12% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Offers – Flat 12% off Business and Economy Class fares to selected international sporting events.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Cash + Avios Bookings
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 50% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Offers – Up to 50% savings with Cash + Avios on selected flights for eligible Privilege Club members.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-inset ring-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Privilege Club
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Visa Card Payments
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 12% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Voucher Code – Up to 12% off eligible routes and travel dates when paying with qualifying Visa cards.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 ring-1 ring-inset ring-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              Visa Cardholders
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Selected Flight Tickets
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              FLAT 30% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Voucher Code – Flat 30% off eligible international tickets during the promotional period.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Signature Collections
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 30% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Sales – Up to 30% off luxury Signature Collection packages on eligible destinations.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Privilege Club Join Bonus
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 2,000 AVIOS
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Sales – Earn up to 2,000 bonus Avios after joining Privilege Club and flying within the offer window.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 ring-1 ring-inset ring-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Privilege Club
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Extra Flight Savings
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              EXTRA 5% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Offers – Extra 5% off selected international routes for a limited time.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Student Baggage Perk
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              EXTRA BAGGAGE
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Qatar Airways Offers – Extra baggage allowance on eligible international student fares, subject to eligibility terms.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 ring-1 ring-inset ring-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              Students
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to use a Qatar Airways coupon code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Pick an offer from the list above and note its code, travel dates and conditions.</li>
                <li>Log in to your Privilege Club account on qatarairways.com or in the app. Most member offers need a login.</li>
                <li>Enter the promo code before you start the flight search. Entering it later does not apply the discount.</li>
                <li>Search your route and dates. Fares that accept the code are marked with a coupon tag and a message saying the promo code was applied.</li>
                <li>Check the payment summary before you pay. The discount is deducted from the fare per passenger shown there.</li>
              </ol>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Why the same code can give different savings
              </h3>

              <p>
                The discount depends on the fare type you pick, not only on the code. In one past member campaign, the same code took 10% off the base fare on some Economy booking classes, 5% on others, and nothing on the most flexible ones.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Fare group in that campaign</th>
                      <th className="p-4 font-bold">Discount on base fare</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Economy Convenience</td>
                      <td className="p-4">10%</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Economy Classic</td>
                      <td className="p-4">5%</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Economy Comfort and First Elite</td>
                      <td className="p-4">0%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                So if your total looks unchanged after applying a code, compare the cheaper fare families before assuming the code failed.
              </p>

              <p>
                What the saving is worth on the full price. Because the discount only touches the base fare, the saving on your total is smaller than the headline percentage. As a hypothetical illustration, 10% off a base fare of ₹40,000 is ₹4,000. If taxes and charges add ₹12,000, the total is ₹52,000, so the real saving is about 7.7%. The amounts are made up to show the arithmetic. Your own payment summary shows the real figures.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Offer code, voucher code, discount code: are they different?
              </h3>

              <p>
                For a Qatar Airways ticket booking, an offer code, a voucher code, a discount code and a promo code usually point to the same thing: a code typed into the promo field before the flight search. Qatar Airways itself uses &quot;promo code&quot; on its offer pages.
              </p>

              <p>
                A gift voucher or a travel credit is a different product with its own balance, and is normally applied at payment. If a page lists a Qatar Airways voucher code, check whether it is a promo code for a percentage off or a stored-value voucher before you rely on it.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Other ways to lower your Qatar Airways ticket price
              </h3>

              <p>
                A promo code is one lever. These sit alongside it, and some can be used together depending on the terms of each.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Method</th>
                      <th className="p-4 font-bold">How it works</th>
                      <th className="p-4 font-bold">What to check</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Promo code</td>
                      <td className="p-4">Percentage off the base fare</td>
                      <td className="p-4">Booking class, travel window, membership, Qatar Airways-operated flights only</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Cash + Avios</td>
                      <td className="p-4">Pay part of the ticket with Avios</td>
                      <td className="p-4">Your Avios balance and the fare rules</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Booking early</td>
                      <td className="p-4">Some offers are built for early bookings</td>
                      <td className="p-4">The offer&apos;s booking and travel dates</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Fare family choice</td>
                      <td className="p-4">Cheaper family, fewer inclusions</td>
                      <td className="p-4">Baggage, seat selection, date changes</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Stopover package</td>
                      <td className="p-4">Hotel in Doha bundled in</td>
                      <td className="p-4">Route eligibility and hotel star rating</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Fares shown on Qatar Airways pages include taxes, fees and airport surcharges, are subject to availability, and are refreshed daily. The Qatar Airways ticket price you see this morning can differ by evening, so do not treat an old screenshot as a quote.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Qatar Airways alliance: what oneworld membership means for you
              </h3>

              <p>
                Qatar Airways has been a member of the oneworld alliance since 2013. In practice that means you can earn and spend Avios across other oneworld airlines, and Privilege Club tiers map to oneworld tiers: Silver to Ruby, Gold to Sapphire and Platinum to Emerald. Top-tier members get lounge access across partner airlines.
              </p>

              <p>
                For a traveller from India, the useful part is onward travel. A single booking can connect through Doha to a long list of cities worldwide, and the miles from those legs go into one account.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Qatar Airways Holidays: a Doha stopover
              </h3>

              <p>
                If your route goes through Doha, Qatar Airways Holidays sells stopover packages with a hotel for transits between 12 and 96 hours. Packages start from USD 14 per person, based on one night in a shared double room, and the price rises with the hotel star rating and the length of stay.
              </p>

              <p>
                The packages include four and five-star hotels, can be paid with Cash + Avios, and earn Avios and Qpoints. Eligibility depends on the route, and Qatar Airways pages show some routes as not offering a stopover, so confirm on your own itinerary before planning around it.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Flying Qatar Airways from India
              </h3>

              <p>
                Qatar Airways flies to its hub at Hamad International Airport in Doha from Indian cities including Delhi, Bengaluru, Hyderabad and Ahmedabad. Nagpur joined the network from 21 May 2026. Some Indian cities are also linked through a codeshare with IndiGo, which matters for promo codes because a code that is limited to Qatar Airways-operated flights will not apply to a codeshare ticket.
              </p>

              <p>
                Some travellers search for the airline as &quot;Doha airlines&quot;. The Qatar Airways airline is the national carrier of the State of Qatar, and every booking is made under that name.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short air ticket checklist
              </h3>

              <p>
                Most disappointments with a Qatar Airways flight booking come from small details noticed after payment, not before. Run through this list on the payment screen:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is the fare family right for your baggage and date-change needs?</li>
                <li>Did the promo code get accepted? Look for the applied message and a reduced fare per passenger.</li>
                <li>Are names exactly as on the passports?</li>
                <li>Is the flight operated by Qatar Airways, or is it a codeshare?</li>
                <li>If you are using Cash + Avios, does the total after Avios look right?</li>
                <li>Do you need a transit or entry document for Doha or your final destination?</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to use CouponsCrew for Qatar Airways offers
              </h3>

              <p>
                Each offer on this page lists who it is for, which fares or cabins it covers, the conditions and the validity date. Check those four details against what the Qatar Airways checkout shows. If an offer on this page and the checkout disagree, the checkout is correct, and the offer is probably not valid for your route or fare.
              </p>

              <p>
                If you are comparing airlines or building a wider trip, our IndiGo coupon code page covers domestic and short-haul flights, and our Booking.com coupon code page covers the hotel side. You can browse more offers in the travel category.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Qatar Airways coupon code: common questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Qatar Airways have a coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Qatar Airways regularly publishes promo codes on its offers page, mostly for Privilege Club members. Which ones are active depends on your country, route and travel dates, so check the offer details here against the Qatar Airways India offers page before you book.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why did my Qatar Airways promo code not work?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The common reasons are entering the code after starting the flight search, picking a fare type the offer excludes, booking outside the offer period, or choosing a codeshare flight. Start the search again with the code entered first.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a promo code and Avios together?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Often yes, because Cash + Avios is a payment method and the promo code lowers the fare. The terms of each offer decide, and the payment summary shows the final result.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the discount applied to the full ticket price?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. The saving applies to the base fare only, so taxes, fees and airport charges are not discounted.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What is the cheapest way to book a Qatar Airways ticket?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                There is no single cheapest way. Compare fare families on your dates, check whether an early-booking or member promo code applies, and see whether part-paying with Avios helps. Fares are refreshed daily, so compare on the day you plan to buy.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Qatar Airways have a hotel and flight package?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. Qatar Airways Holidays sells Doha stopover packages from USD 14 per person for a one-night shared-room stay, with the price depending on hotel and length of stay.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Pick the offer whose conditions match your route and fare, enter the code before you search, and compare the final payment summary. A Qatar Airways coupon code earns its place only when the number at the bottom of that screen is lower, and this page is updated as offers change.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Qatar Airways Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Qatar Airways Coupons", "Privilege Club Offers", "Cash + Avios", "Doha Stopover Packages", "oneworld Alliance", "Flight Booking Tips", "CouponsCrew Home"].map(tag => (
              <span
                key={tag}
                className="bg-white px-4 py-2.5 rounded-full text-[12px] font-black text-[#5B4FBE] uppercase tracking-widest shadow-sm border border-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {showModal && activeModalCoupon && (
        <div onClick={() => setShowModal(false)} className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-xs select-none">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl border border-[#E8E8F0] shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <Check size={28} className="stroke-[3]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#1A1A2E]">Promo Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Qatar Airways checkout for instant discounts.</p>
            </div>
            <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
              <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">{activeModalCoupon.code}</span>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">Copied</span>
            </div>
            <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 justify-center bg-gray-50 py-2.5 px-4 rounded-xl border border-gray-100">
              <AlertCircle size={14} className="text-gray-400" />
              <span>Make sure to paste code before finalizing payment.</span>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="w-full bg-[#5B4FBE] hover:bg-[#4A0E34] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to Qatar Airways</span>
                <ExternalLink size={14} />
              </a>
              <button onClick={() => setShowModal(false)} className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer">Close Window</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
