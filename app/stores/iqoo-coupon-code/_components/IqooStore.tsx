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
import { Coupon, IQOO_COUPONS } from './iqooCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.iqoo.com/in/';

export default function IqooStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = IQOO_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">iQOO Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/iQOO-logo_nd9fk8.webp" alt="iQOO Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">iQOO Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Grab the latest iQOO Coupon Code offers in Dec 2026 and save up to 41% on the Z11 Lite 44W 5G or 34% on the Z10 Lite 5G. You can also enjoy 39% off selected Z11x 5G models and 23% off the flagship iQOO 15R. These verified deals cover budget and premium smartphones, making it easier to upgrade for less. Check every working iQOO Discount Code before checkout to maximize your savings on eligible devices.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit iQOO</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/iQOO-logo_nd9fk8.webp" alt="iQOO Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
            </a>
          </div>
        </div>
      </section>

      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><Tag size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">3+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div></div>
          </div>
          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#FFF2ED] text-[#FF5722] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to ?4,000</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">iQOO Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified iQOO Coupon Codes & offers.</p>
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
                            <span className="bg-[#FF5722]/10 text-[#FF5722] text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">{coupon.type || 'Best Offer'}</span>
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
                         
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#FF5722] hover:bg-[#E64A19] text-white'}`}>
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
    iQOO Promo Code for Students and New Users
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      iQOO's e-store registration page gives new accounts a ₹1,000 voucher that is valid for 90 days and works only on the mobiles listed under that programme. The page has no date, so check the current terms on the e-store.
    </p>
    <p>
      The iQOO Student Program works like this: sign in on the iQOO website or app, verify through a third-party verification service, and receive a coupon of up to ₹1,000. iQOO's community post says the coupon expires after a fixed period, works only on eligible devices on the iQOO e-store, cannot be transferred or exchanged for cash, and can be used once per student.
    </p>
  </div>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Real iQOO Sale Prices From 2026
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    These show how much stacking saved on live listings.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-6">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">iQOO 15 (Flagship Days, June 8 to 11):</span>{" "}
      <span className="text-[#2C2C40]">
        ₹66,999 against an MRP of ₹72,999, made up of a ₹4,000 coupon and a ₹2,000 bank offer, with no-cost EMI up to 24 months. Sold only on the iQOO e-store and Amazon.in.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">iQOO 15R (same sale):</span>{" "}
      <span className="text-[#2C2C40]">
        ₹42,999 against ₹46,999, with a ₹2,000 coupon and a ₹2,000 bank offer.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">iQOO Neo 10 (same sale):</span>{" "}
      <span className="text-[#2C2C40]">
        ₹34,999 against ₹37,999 with a ₹3,000 bank offer.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">iQOO 15 (Diwali 2026 on Amazon):</span>{" "}
      <span className="text-[#2C2C40]">
        ₹77,999, down from ₹85,999, with an ICICI Amazon Pay credit card bank offer of up to ₹8,000 on the iQOO 15 and ₹4,000 on the iQOO Z11. The offers ran until November 5, and the Z11, Z11x and Z11xa also carried coupons of up to ₹5,000.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">iQOO Z11 5G (Flagship Days, ended December 6):</span>{" "}
      <span className="text-[#2C2C40]">
        listed at ₹34,999 for the 6GB+128GB variant, and under ₹31,000 with eligible bank offers.
      </span>
    </li>
  </ul>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    iQOO 5G Phones: Which Series Gets Which Offers
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    iQOO's 5G lineup in India has three tiers, and sale offers follow them.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Z series (iQOO Z10, iQOO Z11 and the Z11x variants):</span>{" "}
      <span className="text-[#2C2C40]">
        the entry to mid-range models. In the 2026 Diwali offers, the Z11, Z11x and Z11xa all carried Amazon coupons of up to ₹5,000.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Neo series:</span>{" "}
      <span className="text-[#2C2C40]">
        iQOO reintroduced the Neo 10 in new colours in 2026 instead of launching a successor, and the sources I found did not confirm an India launch for the iQOO Neo 11. The Neo 10 is the Neo model with live deals.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Numbered flagships (iQOO 15 and iQOO 15R):</span>{" "}
      <span className="text-[#2C2C40]">
        these carry the biggest coupons and are also sold at vivo exclusive stores and offline stores.
      </span>
    </li>
  </ul>
</div>
            
          </aside>
        </div>
      </section>

      <>
      
        <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          iQOO Coupon Code: Real Ways to Save on iQOO Phones in India
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            An iQOO coupon code is a discount you apply on the iQOO e-store or claim on Amazon, where most iQOO phones are sold. iQOO also runs bank offers, exchange bonuses and sale prices that need no code at all. iQOO is a vivo-owned brand, so its offers are separate from the vivo store but follow a similar pattern: a coupon, a bank offer and an exchange, stacked during a sale.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use an iQOO Coupon Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>On the iQOO e-store (website or app), sign in and add an eligible phone to your cart.</li>
                <li>Apply the coupon or voucher at checkout. Student and new-user coupons are credited to your account first.</li>
                <li>On Amazon, look for the coupon badge on the iQOO product page and claim it before you add the phone to the cart.</li>
                <li>Pay with the bank card named in the offer, since bank discounts are tied to specific cards.</li>
                <li>Check the discount in the order summary before you confirm.</li>
              </ol>

              <p>
                Amazon&apos;s iQOO coupons are claim buttons on the product page. There is usually no code to type.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                iQOO Discount Code vs Other iQOO Offers
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Deal type</th>
                      <th className="p-4 font-bold">Where</th>
                      <th className="p-4 font-bold">How it works</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">New user voucher</td>
                      <td className="p-4">iQOO e-store</td>
                      <td className="p-4">₹1,000 voucher on registration, valid 90 days on listed mobiles</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Student coupon</td>
                      <td className="p-4">iQOO e-store, app</td>
                      <td className="p-4">Verify student status, get a coupon worth up to ₹1,000, one use per student</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Amazon coupon</td>
                      <td className="p-4">Amazon</td>
                      <td className="p-4">Claim on the product page, for example ₹4,000 to ₹6,000 on selected phones in 2026 sales</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Bank card offer</td>
                      <td className="p-4">Amazon, iQOO e-store</td>
                      <td className="p-4">Applied at payment for named cards such as ICICI, HDFC, Axis and SBI</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Exchange bonus</td>
                      <td className="p-4">Amazon, iQOO e-store</td>
                      <td className="p-4">Extra value on top of the old phone&apos;s quote</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">No-cost EMI</td>
                      <td className="p-4">Amazon, iQOO e-store</td>
                      <td className="p-4">Offered on selected models for up to 24 months in some sales</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Older iQOO Models: iQOO 11, 10, 9, 9 Pro, 7, Neo 7, Z7, Z7 Pro and Z6
              </h3>

              <p>
                Searches for older models (iQOO 11, also typed iQOO11, iQOO 10 or iQOO10, iQOO 9, iQOO 9 Pro, iQOO 7, iQOO Neo 6, iQOO Z6 and iQOO Z7) mostly lead to old sale prices. Here is the most reliable data I found, from Amazon Great Indian Festival 2023, so treat it as history and not as a live price:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">MRP then</th>
                      <th className="p-4 font-bold">Festival effective price (2023)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">iQOO 11</td>
                      <td className="p-4">₹59,999</td>
                      <td className="p-4">₹47,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">iQOO 9</td>
                      <td className="p-4">₹42,990</td>
                      <td className="p-4">₹27,990</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">iQOO 9 Pro</td>
                      <td className="p-4">₹64,990</td>
                      <td className="p-4">₹37,990</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">iQOO Neo 7</td>
                      <td className="p-4">₹27,999</td>
                      <td className="p-4">₹25,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">iQOO Z7 Pro</td>
                      <td className="p-4">₹23,999</td>
                      <td className="p-4">₹21,499</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                I could not verify current offers for the iQOO 7, iQOO 10, iQOO Neo 6 or iQOO Z6, so check live Amazon stock and the iQOO e-store before you plan around any of these. Older models often sell out, and a refurbished listing is a different product with a different warranty.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Best Time to Buy an iQOO Phone: 2026 Sale Calendar
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Sale</th>
                      <th className="p-4 font-bold">When in 2026</th>
                      <th className="p-4 font-bold">Where</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Republic Day Sale</td>
                      <td className="p-4">January 16 to 22</td>
                      <td className="p-4">Amazon, iQOO e-store</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Quest Days</td>
                      <td className="p-4">February 9 to 12</td>
                      <td className="p-4">Amazon</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Amazon Great Summer Sale</td>
                      <td className="p-4">From May 8 (Neo 10 early access May 5)</td>
                      <td className="p-4">Amazon</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Flagship Days</td>
                      <td className="p-4">June 8 to 11</td>
                      <td className="p-4">iQOO e-store, Amazon</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Amazon Great Indian Festival</td>
                      <td className="p-4">From October 8</td>
                      <td className="p-4">Amazon</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">iQOO Diwali offers</td>
                      <td className="p-4">Until November 5</td>
                      <td className="p-4">Amazon</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Flagship Days</td>
                      <td className="p-4">Ended December 6</td>
                      <td className="p-4">Amazon</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            FAQ
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a working iQOO coupon code for every phone?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. iQOO coupons are tied to a model, a sale or a programme such as the student offer, so treat any &quot;universal&quot; iQOO promo code with suspicion.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Do I type a coupon code on Amazon for iQOO?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Usually not. On Amazon you claim the coupon on the product page, and the discount shows in your cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is iQOO the same as vivo?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                iQOO is a vivo-owned brand. It has its own e-store, its own models and its own offers, so check the iQOO offer page and not the vivo one before you rely on a coupon.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I stack a coupon, a bank offer and an exchange?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                On Amazon and the iQOO e-store these have been combined in the sales listed above. Check the checkout summary to see which ones apply to your cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                When is the cheapest time to buy an iQOO phone?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The deepest cuts in 2026 came during the Amazon festival sale in October, the Diwali offers and Flagship Days. Prices move, so check the live listing.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            The best iQOO deal comes from stacking a coupon, a bank offer and an exchange during a sale, not from one code. Read the offer terms for your phone and your card before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular iQOO Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["iQOO Coupons", "iQOO E-Store Deals", "Amazon iQOO Offers", "Student Discount", "Bank Card Discounts", "Exchange Bonus", "CouponsClouds Home"].map(tag => (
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

  {/* ==========================================
      INTERACTIVE CODE COPYING MODAL / POPUP
      ========================================== */}
  {showModal && activeModalCoupon && (
    <div
      onClick={() => setShowModal(false)}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-xs select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl border border-[#E8E8F0] shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative space-y-5 animate-in fade-in zoom-in-95 duration-200"
      >

        {/* Success icon */}
        <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
          <Check size={28} className="stroke-[3]" />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-semibold">
            Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at iQOO checkout for instant discounts.
          </p>
        </div>

        {/* Code Box */}
        <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
          <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">
            {activeModalCoupon.code}
          </span>
          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">
            Copied
          </span>
        </div>

        <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 justify-center bg-gray-50 py-2.5 px-4 rounded-xl border border-gray-100">
          <AlertCircle size={14} className="text-gray-400" />
          <span>Make sure to paste code before finalizing payment.</span>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            onClick={() => setShowModal(false)}
            className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
          >
            <span>Continue to iQOO</span>
            <ExternalLink size={14} />
          </a>

          <button
            onClick={() => setShowModal(false)}
            className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  )}
</>

      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-xs select-none">
          <div className="bg-white rounded-3xl border border-[#E8E8F0] shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <Check size={28} className="stroke-[3]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at iQOO checkout for instant discounts.</p>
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
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" onClick={() => setShowModal(false)} className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to iQOO</span>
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
