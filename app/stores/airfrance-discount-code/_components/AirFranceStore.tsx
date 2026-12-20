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
import { Coupon, AIR_FRANCE_COUPONS } from './airFranceCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.airfrance.co.in/';

export default function AirFranceStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = AIR_FRANCE_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Air France Discount Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-28 h-28 bg-[#F0F4FF] border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698965/air-france-logo_iwrymc.webp" alt="Air France Logo" className="w-full h-auto object-contain" />
                  </a>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.7 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Air France Discount Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Book your next trip for less with the latest Air France Promo Code, featuring up to 25% off eligible flight tickets and $55 off selected flight bookings in Dec 2026. You can also save $50 on bookings over $500, £20 off eligible flights, or enjoy 10% off selected fares on international and regional routes. Looking for an Air France Discount Code? We regularly verify and update working offers to help you save on domestic and international travel with confidence.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="bg-[#5B4FBE] hover:bg-[#001A45] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Air France</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#F0F4FF]">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698965/air-france-logo_iwrymc.webp" alt="Air France Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div className="w-11 h-11 bg-[#EBF0FF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 25% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹10,000+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Air France Deals &amp; Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Air France Discount Codes &amp; offers.</p>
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
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#5B4FBE] hover:bg-[#001A45] text-white'}`}>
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
    Air France student discount code: it is a fare, not a code
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    There is no student discount code to type in. Air France sells Youth and Student fares, which you choose by selecting Youth or Student as the passenger type at the start of your search.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Youth fare:</span>{" "}
      <span className="text-[#2C2C40]">
        travellers aged 12 to 24.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Student fare:</span>{" "}
      <span className="text-[#2C2C40]">
        travellers aged 18 to 29 who are enrolled in an educational institution.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Documents:</span>{" "}
      <span className="text-[#2C2C40]">
        you must show proof at check-in or at the gate, such as a student card, an acceptance letter or proof of enrolment.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Cabin:</span>{" "}
      <span className="text-[#2C2C40]">
        Economy only, subject to availability.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Changes:</span>{" "}
      <span className="text-[#2C2C40]">
        tickets can be changed without a fee, and you pay any difference in fare.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Baggage:</span>{" "}
      <span className="text-[#2C2C40]">
        Air France's Spanish site lists up to two checked bags of 23 kg each, and conditions vary by market.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Exclusions:</span>{" "}
      <span className="text-[#2C2C40]">
        trips departing from the United States, Canada and Mexico are not allowed with these fares.
      </span>
    </li>
  </ul>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    For an intercontinental trip, the US site says these fares need a stay of at least 7 days. Availability depends on route and market, so run the search with Student selected and see whether the fare appears. Any website that sells you an "Air France student code" for a fee is not Air France.
  </p>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Air France also offers a Youth Pass for ages 12 to 24, priced at €49 a year on its French site, with up to 30% off on eligible flights.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Why an Air France code does not work
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Most failures come from a short list of causes.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The booking date or travel date falls outside the code's window.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The fare is below the minimum spend.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The flight is operated by a partner airline.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The ticket is a reward ticket bought with miles.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Another offer is already applied.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The cabin or fare type is excluded.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        The code was entered after payment.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Run the same search with and without the code. If the price does not change, the booking likely does not qualify, and no extra effort will fix that.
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
          Air France Discount Code: How It Works, What It Covers and Smarter Ways to Save (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            An Air France discount code is a code you enter on the payment page of the Air France website or app to reduce the price of a flight booking. Each code has its own rules: a booking window, a travel window, eligible flights and often a minimum spend. This page explains how to apply a code, how to read its terms, and where else the savings on Air France flights come from.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Air France Coupon Offers and Deals</caption>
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
            Flight Bookings ($500+)
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              $50 OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Promo Code – Save $50 on Bookings Over $500. Valid till 31 Dec 2026 (Verified).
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
              20% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Promo Code – Save 20% on Flight Bookings on eligible fares. Valid till 31 Dec 2026 (Verified).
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
            Eligible Flights
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              £20 OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Discount Code – Save £20 on Eligible Flights for international &amp; regional travel. Valid till 31 Dec 2026 (Verified).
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
            Selected Bookings
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              10% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Discount Code – Get 10% OFF Selected Bookings on eligible fares. Valid till 31 Dec 2026 (Verified).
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
            Flight Tickets
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              25% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Coupon Code – Save Up to 25% on Flight Tickets for eligible routes &amp; fare types. Valid till 31 Dec 2026 (Verified).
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
            Flight Tickets
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              10% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Coupon Code – Get 10% OFF Flight Tickets for business &amp; leisure travel. Valid till 31 Dec 2026 (Verified).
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
            Long-Haul Flights
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              $55 OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Air France Voucher Code – Save $55 on Flight Bookings for international &amp; long-haul trips. Valid till 31 Dec 2026 (Verified).
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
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
                How to use an Air France discount code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Search your route on the official Air France website or app and pick your flight.</li>
                <li>Choose a fare and fill in the passenger details.</li>
                <li>On the payment page, find the field for a discount code, voucher or gift card.</li>
                <li>Enter the code and press Apply. The price should update before you pay.</li>
                <li>Check the new total. If nothing changed, the booking does not meet the code&apos;s conditions.</li>
              </ol>

              <p>
                Enter the code before you pay. Air France&apos;s own terms for past codes say the discount cannot be added once the reservation has been paid for.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France coupon code or promo code: what the terms usually say
              </h3>

              <p>
                The words coupon code, promo code, voucher code and discount code all point to the same field at checkout. What differs is the fine print, and past Air France offers show the pattern. Read these points on the offer before you search for flights.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Term</th>
                      <th className="p-4 font-bold">What it means for your booking</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Booking window</td>
                      <td className="p-4">The code only works if you buy before a set date</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Travel window</td>
                      <td className="p-4">Your flights must be completed within a stated period</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Eligible flights</td>
                      <td className="p-4">Past codes covered flights operated by Air France and KLM</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Minimum spend</td>
                      <td className="p-4">The fare must reach a set amount before the code applies</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Per booking or per person</td>
                      <td className="p-4">Some past codes took a fixed sum off the whole booking, others off each passenger</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Other offers</td>
                      <td className="p-4">Past codes could not be combined with other offers</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Reward tickets</td>
                      <td className="p-4">Tickets bought with Flying Blue miles were not eligible</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The per-booking or per-person detail changes the maths. As a made-up example, a code worth ₹2,000 per booking saves ₹2,000 for a family of four. The same ₹2,000 per passenger saves ₹8,000. Check which one applies before you decide whether to split a trip into separate bookings.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France voucher code and gift card: same box, different money
              </h3>

              <p>
                The payment page field covers discount codes, vouchers and gift cards in one place. An Air France voucher code from a refund or a compensation credit is treated as payment value, while a promotional discount code reduces the fare. Keep the two apart when you check the total, because a voucher lowers what you pay without changing the fare the code is judged against.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where Air France deals really come from
              </h3>

              <p>
                Most savings on Air France flights do not need a code at all. The cheapest result usually depends on three things.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Promotional fares. Air France advertises promotional fares on selected routes, and these change often.</li>
                <li>Flexible dates. Moving a trip by a day or two can change the fare more than any code.</li>
                <li>Fare type. The headline price differs between Light, Standard and Flex, which is covered next.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Economy Light, Standard and Flex
              </h3>

              <p>
                Light is the cheapest fare. It has no checked bag and no flexibility for changes, and the ticket is non-refundable. Standard adds one checked bag of up to 23 kg and allows changes for a fee plus any fare difference. Flex allows changes without a fee, though you still pay any fare difference, and the ticket is refundable.
              </p>

              <p>
                If you know you will check a bag, compare the Light fare plus the bag fee against the Standard fare. The gap is often small, and Standard may come out cheaper overall. A code applied to a Light fare can look good in the basket and still lose to a Standard fare once the bag is added.
              </p>

              <p>
                Air France also sells a Basic Economy fare that includes less. A hand baggage item can be added as an option, so read the baggage line on the fare screen before you pay.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France trolley size: the cabin bag rules
              </h3>

              <p>
                An Air France trolley, meaning the wheeled cabin bag, can be up to 55 x 35 x 25 cm including wheels, pockets and handles. The weight limit is shared. In Economy, your hand bag and small bag together can weigh up to 12 kg.
              </p>

              <p>
                Here is how it works by cabin, according to Air France&apos;s baggage pages.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Cabin</th>
                      <th className="p-4 font-bold">Hand baggage</th>
                      <th className="p-4 font-bold">Small bag</th>
                      <th className="p-4 font-bold">Combined weight</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Economy</td>
                      <td className="p-4">0 to 1, depending on the fare</td>
                      <td className="p-4">1</td>
                      <td className="p-4">Up to 12 kg</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Premium</td>
                      <td className="p-4">2</td>
                      <td className="p-4">1</td>
                      <td className="p-4">Up to 12 kg</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Business and La Première</td>
                      <td className="p-4">2</td>
                      <td className="p-4">1</td>
                      <td className="p-4">Up to 18 kg</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The small bag, such as a handbag or laptop bag, is generally listed at 40 x 30 x 15 cm. Air France checks bags before boarding, so weigh your packed trolley at home. If one of your flights is operated by a partner airline, its own baggage rules apply on that flight, and you should follow the strictest limit across your trip.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France classe premium: what you get for the extra fare
              </h3>

              <p>
                Air France classe premium, now just called Premium, is a separate cabin between Economy and Business. Air France renamed Premium Economy to Premium in September 2024. The cabin sits behind a divider and is available across the long-haul network.
              </p>

              <p>
                On selected Boeing 777 and Airbus A350 aircraft, the recliner seat tilts back up to 124 degrees and offers 94 to 97 cm of legroom. Passengers get a comfort kit, a noise-reducing headset, a blanket and a pillow. You also get a second hand baggage item compared with many Economy fares.
              </p>

              <p>
                Cabin limits can matter for codes. Some past codes were open to Economy, Premium and Business, while others were not, so check the cabin line in the offer terms.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Delta Air France: flying on both airlines
              </h3>

              <p>
                Delta and Air France run a joint venture with KLM and Virgin Atlantic, so a single trip can combine them. Members of Flying Blue, SkyMiles or Flying Club can earn miles across the joint venture network, redeem rewards on all four airlines and receive reciprocal recognition of elite status, according to Delta&apos;s own partner updates.
              </p>

              <p>
                For code users, the practical point is simple. Past Air France codes covered flights operated by Air France and KLM, so a segment flown by Delta may not qualify even when it carries an Air France flight number or ticket. Baggage can differ too: Air France sets a 12 kg combined cabin limit in Economy, while Delta has not set a weight limit on carry-on bags.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France low cost airline: is there one?
              </h3>

              <p>
                Air France is a full-service airline, not a low-cost one. Its cheapest option inside the airline is the Light fare, which strips out checked baggage and changes. The group&apos;s low-cost brand is Transavia France, based at Paris Orly, which Air France-KLM says will fly 230 routes to 109 destinations in 33 countries in summer 2026.
              </p>

              <p>
                Air France once ran a lower-cost airline called Joon. It started in December 2017 and ceased operations in June 2019, when its aircraft and crew returned to Air France. Transavia sells its own tickets, so a discount code from Air France is meant for Air France bookings, and its terms are the final word.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Air France flights from India
              </h3>

              <p>
                Air France connects Delhi, Mumbai and Bengaluru with its Paris Charles de Gaulle hub. If you are booking flights from India, compare the Light, Standard and Flex fares for the same dates, and check the currency shown on the payment page before applying a code.
              </p>

              <p>
                For Air France booking, use only the official Air France website or app. A code from anywhere else should be treated with caution until it passes at the payment page. Air France flight tickets bought through a third-party seller are also harder to change, because Air France may point you back to the seller.
              </p>

              <p>
                Browse more travel offers on our travel and flights stores page.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Common questions about Air France codes
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a working code today?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Air France issues time-limited codes, and each one has its own booking and travel dates. Check the offer cards on this page against the dates on your own search.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where do I enter an Air France promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enter it on the payment page, in the field for a discount code, voucher or gift card, then press Apply. Do this before you pay.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a code on a ticket bought with miles?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Air France&apos;s terms for past codes excluded reward tickets.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there an Air France student discount code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Air France offers Youth fares for ages 12 to 24 and Student fares for ages 18 to 29, both chosen as the passenger type when you search.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Air France have a low-cost airline?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Not under its own name. Its group sister Transavia France is the low-cost brand, and the Joon airline closed in 2019.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use an Air France code on a Delta flight?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Past codes covered flights operated by Air France and KLM, so a Delta-operated segment may not qualify. Read the terms of the specific offer.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Choose the offer whose dates, fares and flights match your trip, and check the total before you pay. An Air France discount code is worth using when the price drops, and the fare type you pick often matters more than the code.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Air France Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Air France Coupons", "Economy Light & Standard", "Cabin Bag Rules", "Premium Cabin", "Flying Blue Miles", "Flights From India", "CouponsCrew Home"].map(tag => (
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
              <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Air France checkout for instant discounts.</p>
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
              <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="w-full bg-[#5B4FBE] hover:bg-[#001A45] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to Air France</span>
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
