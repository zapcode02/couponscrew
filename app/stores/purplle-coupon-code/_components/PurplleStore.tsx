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
import { Coupon, PURPLLE_COUPONS } from './purplleCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.purplle.com/';

export default function PurplleStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = PURPLLE_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Purplle Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-28 h-28 bg-[#F8F0FF] border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698968/purplle-logo_xdj1js.webp" alt="Purplle Logo" className="w-full h-auto object-contain" />
                  </a>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.6 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Purplle Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Refresh your beauty routine for less with the latest Purplle coupon code offers this Dec 2026. Save up to 70% during the beauty sale, enjoy up to 65% OFF on Bath & Body products, and get up to 50% OFF on Korean Beauty and Stay Quirky collections. You'll also find deals on Lakmé, Garnier, L'Oréal Paris, POND'S, and The Derma Co. Looking for a Purplle discount code? We regularly verify the latest offers to help you save on skincare, makeup, haircare, fragrances, and beauty essentials.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="bg-[#5B4FBE] hover:bg-[#6424A0] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Purplle</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#F8F0FF]">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698968/purplle-logo_xdj1js.webp" alt="Purplle Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div className="w-11 h-11 bg-[#F3E8FF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 50% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹500+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Purplle Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Purplle coupon codes & beauty deals.</p>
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
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#5B4FBE] hover:bg-[#6424A0] text-white'}`}>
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
    How to read Purplle offer terms before you apply a code
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      Offer terms decide what a code is worth, and the headline percentage can mislead. Here is a past Purplle promotion's structure, used as an example of what to look for: a flat percentage off on an order above a minimum value, a maximum discount amount, and a share of the bill returned as wallet cashback.
    </p>
    <p>
      The cap matters more than the percentage. If a promotion gives 10% off with a maximum saving of ₹100, the cap is reached at a ₹1,000 order. Spending more than that does not raise the saving, so the real percentage falls as the cart grows. On a ₹700 order, the same offer saves ₹70.
    </p>
    <p>
      Wallet cashback is not cash. In the terms of one past promotion, cashback was credited to the Purplle wallet within 24 hours of shipment. A wallet balance could pay for at most 25% of an order, capped at ₹500, and only on orders above ₹100. So cashback lowers your next purchase, not your current one, and only part of it. The figures above come from that one promotion and may differ today, so read the current terms on the offer.
    </p>
  </div>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Purplle beauty products and own brands
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Purplle is an Indian online beauty store founded in 2012 and based in Mumbai, selling makeup, skincare, haircare and fragrance from more than 1,000 brands. Its own brands are DERMDOC, Alps Goodness, Good Vibes, NY Bae, Carmesi and Faces Canada. Purplle beauty products on the site fall under skincare, makeup, haircare, fragrance, and bath, body and personal care.
    </p>
    <p>
      <strong>Good Vibes Purplle.</strong> Good Vibes is a natural-ingredient skincare brand launched by Purplle, which introduced it in 2018. Purplle's own site lists its 10% Niacinamide Face Serum as the top seller in the serum category on Purplle.
    </p>
    <p>
      <strong>Kaja Beauty Purplle.</strong> Kaja is a Korean-inspired makeup brand with a brand page on Purplle covering lip, eye and face products. Listings mark many Kaja items as cruelty-free and vegan, and stock on the page changes often.
    </p>
    <p>
      <strong>Glamrs by Purplle.</strong> Glamrs has a brand page on Purplle for body care, including a brightening body cream and a post-hair-removal lotion at the time of writing.
    </p>
    <p>
      <strong>Why this matters for coupons.</strong> Own-brand products and third-party brands can be treated differently by an offer. A code that works for one brand may exclude another, so check the offer's category and brand details rather than assuming it covers everything in the cart.
    </p>
  </div>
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
          Purplle Coupon Code: Working Offers and How to Save on Beauty Orders (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Purplle coupon code is a code you enter at checkout on purplle.com or in the Purplle app to take money off a beauty order. Most are a flat percentage or a fixed amount, usually with a minimum order value and a cap on the saving. A Purplle discount code or Purplle promo code only helps when your cart meets those terms, so this page also explains how to read them before you pay.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Purplle Coupon Offers and Deals</caption>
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
            Christmas Sale
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 70% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Coupon Code – Up to 70% off beauty, skincare, haircare, and makeup plus free mini gifts on ₹499+ eligible orders.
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
            DermDoc Skincare
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 40% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Coupon Code – Up to 40% off selected DermDoc items including 2% Kojic Acid Serum while stock lasts.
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
            Lakmé Peach Milk
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 45% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Promo Code – Up to 45% off selected Lakmé Peach Milk Repair &amp; Restore barrier-care products.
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
            Korean Beauty
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 50% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Promo Code – Up to 50% off eligible K-beauty skincare and glass-skin collections.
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
            Stay Quirky Makeup
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 50% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Discount Code – Up to 50% off eligible Stay Quirky eye, lip, and face makeup deals.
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
            Bath &amp; Body
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 65% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Discount Code – Up to 65% off selected body washes, lotions, scrubs, and personal care items.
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
            POND&apos;S Hydra Miracle Gel
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              32% OFF (₹231)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Coupon Code – Super Light Gel (100g) for ₹231 instead of ₹340 for light daily hydration while stock lasts.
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
            Good Vibes Sunscreen
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              17% OFF (₹199)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Promo Code – SPF 50 PA++++ (50g) for ₹199 instead of ₹240; selected orders include a free gift.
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
            Garnier Vitamin C Serum
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              30% OFF (₹433)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Discount Code – 30ml face serum with Niacinamide &amp; Salicylic Acid for ₹433 instead of ₹619.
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
            L&apos;Oréal Paris Shampoo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              23% OFF (₹398)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Coupon Code – Hyaluron Pure 340ml for ₹398 instead of ₹519, suited for oily scalp and dry hair.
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
            FACES CANADA Perfume
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              11% OFF (₹578)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Promo Code – STAY Oud Till Dawn 50ml EDP for ₹578 instead of ₹649; eligible orders get a free gift.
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
            The Derma Co Vitamin C Serum
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              SPECIAL DEAL
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Purplle Discount Code – 10% Vitamin C with 5% Niacinamide to brighten skin and fade dark spots while stock lasts.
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
                How to use a Purplle coupon code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Pick an offer from the list above and copy its code.</li>
                <li>Add your products to the cart on purplle.com or in the app.</li>
                <li>Open the cart and find the coupon or offers section.</li>
                <li>Paste the code and apply it. Check that the order total drops before you continue.</li>
                <li>If the code is rejected, read the message under the field. It normally says whether the minimum order value, the brand or the app-only condition was the problem.</li>
              </ol>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where Purplle savings actually come from
              </h3>

              <p>
                Purplle&apos;s savings come in layers, and a coupon code is only one of them. The store also runs promo pages, product-level price cuts and wallet cashback, which stack in different ways. The Purplle site has an Offers tab and promo tiles such as a Live Deal of the Day and a Clearance Store, and Purplle says some offers are available only in its app.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Layer</th>
                      <th className="p-4 font-bold">What it is</th>
                      <th className="p-4 font-bold">What to check</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Product price</td>
                      <td className="p-4">The discount already shown on the product page</td>
                      <td className="p-4">Whether a coupon can be added on top</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Coupon code</td>
                      <td className="p-4">Typed in at the cart</td>
                      <td className="p-4">Minimum order, cap, brand exclusions, app-only</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Promo stores and sale pages</td>
                      <td className="p-4">Curated pages of discounted products</td>
                      <td className="p-4">Stock, which changes quickly</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Wallet cashback</td>
                      <td className="p-4">Credit added to your Purplle wallet after an order</td>
                      <td className="p-4">When it is credited and how much of the next order it can pay for</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Purplle 99 sale and the Under 99 store
              </h3>

              <p>
                The Purplle 99 sale is not a single event. Purplle has promo pages such as a 99 Store and a Super Savers Store for products priced at ₹99 or under. These pages list small-ticket items, and many sell out, so a product you saw yesterday may show &quot;out of stock&quot; today. Add items to the cart early, and check the final total including any delivery charge on the cart screen, because Purplle&apos;s pages do not state a delivery threshold in one place.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Purplle app, website and the Purplle beauty app experience
              </h3>

              <p>
                The Purplle app is the same store in app form, with a few extras. Purplle says app users get an AI Beauty Assistant for skin-type and concern-based recommendations, and some offers are app-only. If a code fails on the website, try it in the Purplle beauty app before assuming it has expired.
              </p>

              <p>
                For cosmetics, the app is also useful for reading ratings before you buy. Purplle states that product pages carry ratings from verified purchasers.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Staying safe: the official Purplle store
              </h3>

              <p>
                The official Purplle store is purplle.com and the Purplle app on the Play Store and App Store. Some people type searches like &quot;letspurplle online&quot; or other variants, so check the address bar before you log in or pay. A different domain is not the Purplle store, whatever its page says.
              </p>

              <p>
                Purplle lists credit and debit cards as accepted, and cash on delivery where an order is eligible. Returns depend on product eligibility, and Purplle&apos;s policy takes extra care with personal-care, hygiene and opened products. If you are buying a Purplle cosmetics item you are not sure about, read the return policy on the product page first.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Purplle or Nykaa: which to check?
              </h3>

              <p>
                The two are separate beauty retailers. Each has its own catalogue, own brands and own offers, so a code from one will not work on the other. If a product is missing or priced differently on one site, check the other. Our Nykaa coupon code page covers its offers, and the beauty category lists more beauty stores.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Does your cart meet the minimum order value?</li>
                <li>Is the offer for the app only, the website only, or both?</li>
                <li>Does the cap on the saving cut the percentage on a large order?</li>
                <li>Is the item a Purplle own brand, or a third-party brand that may be excluded?</li>
                <li>Is the product in stock, especially in the 99 and clearance pages?</li>
                <li>Did you check the final total, including delivery, before paying?</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to use CouponsCrew for Purplle offers
              </h3>

              <p>
                Each Purplle offer on this page lists who it is for, which categories or brands it covers, the conditions and the validity date. Check these against what the Purplle cart shows. If the cart and the offer disagree, the cart is correct, and the offer likely does not apply to your order.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Purplle coupon code: common questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Purplle have a coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Purplle runs coupon codes and promo pages through its Offers tab and app, so which codes work depends on your cart and platform. Check the offer cards on this page against your Purplle cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why is my Purplle promo code not working?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The usual reasons are an unmet minimum order value, a brand exclusion, an app-only offer used on the website, or an expired code. Read the message shown under the code field.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is Purplle the same as Nykaa Purplle?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. &quot;Nykaa Purplle&quot; is a search phrase some people use, but Nykaa and Purplle are separate beauty retailers with separate offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What is the Purplle 99 sale?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It refers to Purplle&apos;s promo pages for products priced at ₹99 or under, such as the 99 Store. Stock is limited and changes quickly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Purplle app better than the website for offers?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Purplle says some offers are app-only, so the app can show deals the website does not. Prices and codes can differ between the two, so compare on the cart screen.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Which brands does Purplle own?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Purplle&apos;s own brands are DERMDOC, Alps Goodness, Good Vibes, NY Bae, Carmesi and Faces Canada.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Choose the offer whose terms match your cart, check the cap, and look at the final total before you pay. A Purplle coupon code is worth using when the total drops, and this page is updated as offers change.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Purplle Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Purplle Coupons", "Purplle 99 Store", "Beauty App Offers", "Wallet Cashback", "Good Vibes Deals", "NY Bae Offers", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Purplle checkout for instant discounts.</p>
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
              <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="w-full bg-[#5B4FBE] hover:bg-[#6424A0] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to Purplle</span>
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
