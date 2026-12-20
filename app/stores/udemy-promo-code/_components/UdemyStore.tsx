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
import { Coupon, UDEMY_COUPONS } from './udemyCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.udemy.com/';

export default function UdemyStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = UDEMY_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Udemy Promo Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797701402/udmey-logo_q2un0a.webp" alt="Udemy Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Udemy Promo Codes & Offers</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Upgrade your skills for less with the latest Udemy promo code and discover verified learning deals in Dec 2026. Save up to 86% on the Angular and React JS Bundles, up to 85% on featured AI courses and the Microsoft Power BI Bundle, or 78% on Java and JavaScript Bundles. You can also explore discounted Data Analysis and AI Engineering courses with lifetime access on eligible purchases. Looking for a Udemy discount code? We regularly verify working offers to help you save on career-focused online courses.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="bg-[#5B4FBE] hover:bg-[#5B4FBE] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Udemy</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797701402/udmey-logo_q2un0a.webp" alt="Udemy Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 90% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹455 Flat</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Price</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Udemy Promo Codes & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Udemy Promo Codes & offers.</p>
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
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#5B4FBE] hover:bg-[#5B4FBE] text-white'}`}>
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
    What a Udemy course really costs in India
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Udemy course prices in India sit in a narrow band, and the discount shown on the page matters more than most codes. Independent readings of Udemy's logged-out India pages over 2026 put typical course prices between roughly ₹399 and ₹609, depending on the promotion running that day. Udemy's own banner for its November sale said courses were from ₹399 and the sale ended on 18 November.
  </p>

  <p className="text-xs font-extrabold text-[#1A1A2E] mb-3">
    Two things follow from that.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">The struck-through price is a reference price.</span>{" "}
      <span className="text-[#2C2C40]">
        A course may show a list price in the thousands of rupees with a large percentage off. The gap between a sale day and an ordinary day was often only tens of rupees.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A code needs to beat the page price.</span>{" "}
      <span className="text-[#2C2C40]">
        Before you search for a code, look at what the cart already shows. If a code only takes ₹30 off, it is not worth chasing.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Prices change with account, region and promotion, so treat the figures above as a guide and trust the number on your own cart.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Udemy voucher code: gift codes, credits and exam vouchers
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    A Udemy voucher code usually means one of three things, and each works differently.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Gift code:</span>{" "}
      <span className="text-[#2C2C40]">
        redeemed like a coupon, and you need a Udemy account to claim it.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Credits from a promotional code:</span>{" "}
      <span className="text-[#2C2C40]">
        the amount is added to your account, and the expiry date is shown on the redemption page or the credits page.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Exam voucher:</span>{" "}
      <span className="text-[#2C2C40]">
        used for certification practice and retakes, and Udemy has a separate help section for exam vouchers.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    If a seller or social media page offers a Udemy voucher code for a fee, be careful. A code that has not been redeemed through Udemy's own pages may not be refundable by Udemy.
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
          Udemy Promo Code: How Udemy Coupons Work, What Courses Really Cost in India and How to Save (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Udemy promo code is a code, or a link with the code built in, that lowers the price of a course at checkout. Some come from Udemy&apos;s own sales and some from individual instructors. Most Indian learners already see discounted prices, so the real question is whether a code beats the price on the page. This page shows how Udemy codes work, how to redeem them, and what to check before you pay.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Udemy Coupon Offers and Deals</caption>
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
            AI Courses
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              UP TO 85% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Promo Code – Up to 85% off featured AI courses from top-rated instructors with lifetime access on eligible purchases.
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
            The AI Engineer Course 2026
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              85% OFF (₹459)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Promo Code – Complete AI Engineer Bootcamp by 365 Careers for ₹459 instead of ₹3,089 with lifetime access.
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
            2027 AI for Beginners
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              77% OFF (₹449)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Discount Code – Covers ChatGPT, Claude, LLMs, and AI Agents for ₹449 instead of ₹1,919.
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
            Intro to AI Agents
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              44% OFF (₹449)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Discount Code – Practical Agentic AI bestseller for ₹449 instead of ₹799 with lifetime access.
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
            Full Stack AI Engineering Bootcamp
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              44% OFF (₹449)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Coupon Code – End-to-end AI application engineering for ₹449 instead of ₹799.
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
            Java Learning Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              78% OFF (₹968)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Coupon Code – Top-rated Java courses bundle for ₹968 instead of ₹4,348.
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
            Angular Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              86% OFF (₹1,198)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Promo Code – Frontend Angular training bundle for ₹1,198 instead of ₹8,348.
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
            React JS Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              86% OFF (₹1,248)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Discount Code – Modern React JS courses bundle for ₹1,248 instead of ₹8,698.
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
            JavaScript Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              78% OFF (₹968)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Coupon Code – Expert-led JavaScript courses for ₹968 instead of ₹4,348 with lifetime access.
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
            Microsoft Power BI Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              85% OFF (₹968)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Promo Code – Dashboards, reports, and BI analytics bundle for ₹968 instead of ₹6,668.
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
            Data Analysis Bundle
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              76% OFF (₹968)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Udemy Discount Code – Practical data analysis courses for ₹968 instead of ₹3,958 for beginners and pros.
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
                How to use a Udemy promo code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Open the course on the Udemy website and add it to your cart.</li>
                <li>In the cart, find the checkout box that says Enter Coupon.</li>
                <li>Type or paste the code and click Apply.</li>
                <li>Check that the code appears under Promotions and that the total has dropped.</li>
                <li>Pay only after the lower price shows.</li>
              </ol>

              <p>
                Udemy&apos;s help pages list a question about why codes cannot be entered in the mobile app, so apply codes on the website. If an instructor gave you a direct link with the code inside, clicking it applies the code automatically.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy coupon code, Udemy promotion code and discount code: what is the difference?
              </h3>

              <p>
                They all lower the course price, but they come from two different places.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Type</th>
                      <th className="p-4 font-bold">Where it comes from</th>
                      <th className="p-4 font-bold">How you usually get it</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Udemy deal or sale code</td>
                      <td className="p-4">Udemy&apos;s own site-wide promotions</td>
                      <td className="p-4">Applied during a sale, or entered in the cart</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Instructor coupon</td>
                      <td className="p-4">The course creator</td>
                      <td className="p-4">A direct link, or a code shared by the instructor</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Gift code</td>
                      <td className="p-4">Someone bought you a course</td>
                      <td className="p-4">Redeemed from the email or on the site</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Credit or voucher code</td>
                      <td className="p-4">A promotional amount added to your account</td>
                      <td className="p-4">Redeemed once, with an expiry date</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Udemy told instructors in its community that nearly 95% of successful coupon applications come through links, not typed codes. So if a typed Udemy coupon code fails, ask the source for the link version.
              </p>

              <p>
                A Udemy discount code can also fail because the instructor has not joined the current Udemy promotion. Udemy&apos;s own help page says not every course is part of an ongoing sale, and such a course may show a message that it is not included in the promotion.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy courses: how to pick one before you use a code
              </h3>

              <p>
                Udemy online courses number more than 250,000 in 75 languages, including Hindi, Telugu, Urdu and Gujarati, according to Udemy&apos;s own announcement. That range is why the check before buying matters more than the coupon.
              </p>

              <p>
                Look for these on any course page:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>The date the course was last updated.</li>
                <li>The ratings and the number of learners.</li>
                <li>The curriculum and the total hours.</li>
                <li>Whether the free preview lessons suit your pace.</li>
                <li>Any software you need to pay for separately.</li>
              </ul>

              <p>
                Udemy courses are paid individually and kept for life, while Personal Plan is a subscription that gives access to a catalogue only for as long as you subscribe.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy Python course
              </h3>

              <p>
                For a Udemy Python course, check the Python version used and whether the course builds projects rather than only showing slides. Python changes slowly, so an older course can still work, but the install steps may differ.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy Excel course
              </h3>

              <p>
                For a Udemy Excel course, check the Excel version in the course description. Newer functions such as XLOOKUP are missing from older versions of Excel, so a course built on an older version may teach workarounds you no longer need.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy Power BI
              </h3>

              <p>
                For Udemy Power BI, confirm the course uses the current Power BI Desktop, which runs on Windows. Mac users should plan for a Windows route before they buy.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy machine learning and Udemy AI course
              </h3>

              <p>
                A Udemy machine learning course often assumes some Python and basic maths. A Udemy AI course may date quickly because tools change often, so favour the most recently updated one and read the newest reviews.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy graphic design course
              </h3>

              <p>
                A Udemy graphic design course usually teaches a specific tool, such as Photoshop, Illustrator or a free alternative. Check which tool it uses and whether you need a paid licence to follow along.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy web development
              </h3>

              <p>
                For Udemy web development, look for HTML, CSS and JavaScript fundamentals first, then a framework. Courses that end in a finished project are easier to put on a portfolio.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Udemy Business pricing, TCS and Wipro: when your employer pays
              </h3>

              <p>
                Udemy Business is the company version of Udemy, and its pricing is separate from the course prices above. Udemy&apos;s business site lists a Team plan at $30 per user per month, billed annually, which works out to $360 per user per year, and the Enterprise plan is priced through Udemy&apos;s sales team. The group size shown for the Team plan has differed between Udemy pages, so check the current page. Software review sites list a starting price of ₹24,000 per year for India, but treat that as a guide and confirm with Udemy.
              </p>

              <p>
                If you are searching for TCS Global Udemy or Udemy Wipro, you are probably looking for employer-provided access. Udemy&apos;s own account of Wipro describes its blended learning program as using Udemy courses for the early awareness and knowledge levels of a four-step journey that also includes hands-on work, and TCS has been reported to offer Udemy content to its staff alongside other learning providers.
              </p>

              <p>
                Here is what to know if your company gives you access:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Access to a Udemy Business account can only be granted by the company&apos;s administrator.</li>
                <li>You usually receive an email invitation, or sign in through your company&apos;s single sign-on.</li>
                <li>Your company has its own web address, in the form of company.udemy.com.</li>
                <li>A personal Udemy code or coupon applies to the consumer Udemy site, not to your employer&apos;s account.</li>
              </ul>

              <p>
                We could not find an official public page for a &quot;TCS Global Udemy&quot; portal, so use the link your learning team gave you instead of searching for one.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Does the cart already show a low price without a code?</li>
                <li>Is the code a link you can click, rather than something you type?</li>
                <li>Is the course part of the current Udemy promotion?</li>
                <li>Are you on the Udemy website, not the app, when you enter a code?</li>
                <li>Have you read the course&apos;s last-updated date and reviews?</li>
                <li>Do you know the refund terms? A 30-day refund window has been widely reported, so confirm it on Udemy&apos;s own refund page before you buy.</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Udemy codes: common questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a working Udemy code today?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Udemy codes expire, and instructor coupons often run for a short window. Check the dates on the offer cards on this page and then test the code in your cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where do I enter a Udemy coupon code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                In the shopping cart, in the box labelled Enter Coupon, then click Apply. Use the website, not the mobile app.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why is my Udemy code not working?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The most common reasons are that the code has expired, the course is not part of the promotion, or the code needs to be applied through the link the instructor shared.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is a Udemy voucher code the same as a coupon?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. A gift code or credit is redeemed to your account, and an exam voucher is for a certification exam, while a coupon lowers the price of a course.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much does Udemy Business cost?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Udemy lists its Team plan at $30 per user per month, billed annually, and prices the Enterprise plan through sales. Check the current page, because the group size and price vary by region.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a personal Udemy code on my company&apos;s Udemy account?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Generally no. Employer accounts are managed by your company&apos;s administrator and are separate from the consumer site.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Choose the course first, read its details, and use a code only when the cart price actually drops. A Udemy promo code is worth having when it beats the page price, and this page is updated as offers change.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Udemy Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Udemy Coupons", "Python Course", "Web Development", "Excel & Power BI", "Udemy Business", "Instructor Coupons", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Udemy checkout for instant discounts.</p>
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
              <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="w-full bg-[#5B4FBE] hover:bg-[#5B4FBE] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to Udemy</span>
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
