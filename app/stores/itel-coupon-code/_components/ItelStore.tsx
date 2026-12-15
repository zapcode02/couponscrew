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
import { Coupon, ITEL_COUPONS } from './itelCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function ItelStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = ITEL_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">itel Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097573/itel-logo_jqnetn.webp" alt="itel Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">itel Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Explore the latest Itel coupon code offers this Dec 2026, including the City 300 from ₹14,999, Zeno 100 Lite from ₹7,999, and Zeno 20 Max from just ₹5,899. You can also shop the Buds Ace ANC from ₹1,299 or the Roar 54 Pro earbuds from ₹819 for affordable audio upgrades. Looking for an Itel discount code? We regularly verify the latest deals to help you save on Itel smartphones, earbuds, smartwatches, and home appliances.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit itel</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#E31837]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097573/itel-logo_jqnetn.webp" alt="itel Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 35% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹300+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">itel Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified itel Coupon Codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.id} className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#1A1A2E] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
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
                                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1A2E]" />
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
    How to get the lowest itel price
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Write down the exact model name and RAM+storage. "itel A50" and "itel A50C" are different phones.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the listing on Amazon and on Flipkart and compare the final payable amount, not the discount percentage.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Look for a coupon tick-box on the product page and apply it before you pay.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check card offers at checkout. itel's A70 launched with a flat ₹800 discount on card payments, for example.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        If you buy through a telecom plan, read the cashback terms before you pay.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Keep the invoice. itel launched the A50 with a 100-day free screen replacement, so ask whether your phone has a similar scheme.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Naming traps that cost shoppers money
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A50 is not A50C.</span>{" "}
      <span className="text-[#2C2C40]">
        The A50C is the cheaper 2GB+32GB model with a 4,000 mAh battery. The A50 has 3GB or 4GB RAM, 64GB storage and a 5,000 mAh battery. A coupon for one will not apply to the other.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A70's "12GB RAM" is partly virtual.</span>{" "}
      <span className="text-[#2C2C40]">
        itel's launch release called the A70 the first phone with 256GB storage and 12GB RAM, but the 12GB is 4GB physical plus 8GB virtual. Read the listing: "4GB+256GB" is the hardware.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A60 and A60s are different phones.</span>{" "}
      <span className="text-[#2C2C40]">
        The A60 has 2GB+32GB. The A60s uses a different Unisoc chip and, per GSMArena, launched with 4GB RAM at ₹6,299, while one tracker lists ₹6,499.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A23, A23 Pro and A23s are three phones.</span>{" "}
      <span className="text-[#2C2C40]">
        The A23 launched in 2019 and one tracker lists it as permanently discontinued with a last known price of ₹3,899. The A23 Pro was reported at ₹3,899 at launch, and the A23s trackers show ₹4,898 to ₹4,999. Searches often spell it "i tel A23", but the brand writes its name as "itel".
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A25 has a price conflict.</span>{" "}
      <span className="text-[#2C2C40]">
        One source lists the launch price as ₹3,999. Another launch report says ₹4,999. A tracker shows ₹4,800 for the 1GB+16GB model.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A49 launch price differs by outlet.</span>{" "}
      <span className="text-[#2C2C40]">
        Most launch reports and itel's own release quote ₹6,499. Gizmochina printed ₹6,999. We use ₹6,499.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">A48 has two launch dates.</span>{" "}
      <span className="text-[#2C2C40]">
        A finance site gives 14 October 2020. Gizmochina says the A49 followed an August 2021 A48 launch. Check the box and listing, because these are old phones.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Magic 2 4G is a feature phone.</span>{" "}
      <span className="text-[#2C2C40]">
        If you searched "itel phone" for a smartphone, the Magic 2 4G is not one. It has a 2.4" screen and 1,900 mAh battery. The older Magic 2 is a 2G phone with a 1,200 mAh battery.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Stale listings.</span>{" "}
      <span className="text-[#2C2C40]">
        One tracker shows the A70 as "upcoming, expected December 2025", yet the A70 went on sale in January 2024. Use launch reports and live listings, not placeholder pages.
      </span>
    </li>
  </ul>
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
          itel Coupon Code: What Actually Works on itel Phones in India (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            We could not verify an itel coupon code that works on every phone, and the itel India homepage we checked lists none. itel discounts in India come as launch bank offers, Amazon sale prices, marketplace coupons and telecom cashback, each tied to one phone or one sale. This page explains each type, labels past codes as expired, and lists launch prices for the A-series and Magic phones.
          </p>

          <p>
            Last researched: December 2026. Launch prices are launch prices, not today&apos;s prices. Confirm the final amount at checkout.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Why one itel coupon code rarely works across phones
              </h3>

              <p>
                An itel discount code, when one exists, is normally a marketplace coupon on a single listing or a cross-brand sale code that runs for days. The itel India homepage (itel-india.com) calls itself the brand&apos;s India site, though we could not verify that independently. It showed no coupons, prices or buy links when we checked, so there is no brand-wide code to copy.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">How it works</th>
                      <th className="p-4 font-bold">Past example (not live)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Launch card offer</td>
                      <td className="p-4">Flat discount on card payments in launch week</td>
                      <td className="p-4">itel A70: ₹800 off the 128GB variant, taking ₹6,799 to ₹5,999 effective</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Cross-brand coupon</td>
                      <td className="p-4">One code across several brands on Amazon</td>
                      <td className="p-4">DIWALI300: ₹300 extra off selected Tecno, itel and Lava phones, 30 October to 5 November</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Telecom cashback</td>
                      <td className="p-4">Coupons credited through a recharge or plan</td>
                      <td className="p-4">Airtel &quot;Mera Pehla Smartphone&quot;: ₹1,800 cashback coupons on itel A44, A44 Pro and S42</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Operator price support</td>
                      <td className="p-4">Instant price cut for a network&apos;s customers</td>
                      <td className="p-4">itel A48 launch: ₹512 instant price support for Jio customers</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Festive sale</td>
                      <td className="p-4">Marketplace discount across categories</td>
                      <td className="p-4">itel festive sale: up to 30% off phones, earbuds and wearables on Amazon and select offline stores, ending 10 October</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Past itel promo code examples (expired, do not rely on them)
              </h3>

              <p>
                These show how short-lived itel codes are. We list them for context only.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>DIWALI300 (Amazon): ₹300 extra off selected Tecno, itel and Lava phones, valid only from 30 October to 5 November.</li>
                <li>Amazon coupon on the itel S23: a deal page showed the phone at ₹8,799 plus an extra ₹200 coupon, and marks the deal expired.</li>
                <li>Airtel cashback coupons: ₹1,800 of coupons on three itel phones, plus ₹2,000 cashback over three years, in an older Airtel partnership.</li>
              </ul>

              <p>
                A good itel promo code is rarely a code at all. It is usually a coupon card, a card offer or a telecom scheme, so check the listing before you search for a code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                itel launch prices by model
              </h3>

              <p>
                India launch prices from launch reports. Where reports disagreed, we say so in the next section.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">India launch</th>
                      <th className="p-4 font-bold">Launch price</th>
                      <th className="p-4 font-bold">Key specs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">itel Magic 2 4G</td>
                      <td className="p-4">June 2021</td>
                      <td className="p-4">₹2,349</td>
                      <td className="p-4">Feature phone, 2.4&quot; screen, 1,900 mAh, dual 4G VoLTE</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">itel A25</td>
                      <td className="p-4">January 2020</td>
                      <td className="p-4">₹3,999 or ₹4,999 (reports differ)</td>
                      <td className="p-4">5&quot; screen, 1GB+16GB, 3,020 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">itel A27</td>
                      <td className="p-4">February 2022</td>
                      <td className="p-4">₹5,999 (2GB+32GB)</td>
                      <td className="p-4">5.45&quot; screen, 4,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">itel A49</td>
                      <td className="p-4">March 2022</td>
                      <td className="p-4">₹6,499 (2GB+32GB)</td>
                      <td className="p-4">6.6&quot; HD+ waterdrop screen, 4,000 mAh, fingerprint scanner</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">itel A60</td>
                      <td className="p-4">March 2023</td>
                      <td className="p-4">₹5,999 (2GB+32GB)</td>
                      <td className="p-4">6.6&quot; HD+ screen, 5,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">itel A60s</td>
                      <td className="p-4">July 2023</td>
                      <td className="p-4">₹6,299 (4GB+64GB)</td>
                      <td className="p-4">Unisoc SC9863A, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">itel A70</td>
                      <td className="p-4">January 2024</td>
                      <td className="p-4">₹6,299 (4GB+64GB), ₹6,799 (4GB+128GB), ₹7,299 (4GB+256GB)</td>
                      <td className="p-4">Unisoc T603, 5,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">itel A50</td>
                      <td className="p-4">August 2024</td>
                      <td className="p-4">₹6,099 (3GB+64GB), ₹6,499 (4GB+64GB)</td>
                      <td className="p-4">Unisoc T603, 6.6&quot; HD+, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">itel A50C</td>
                      <td className="p-4">August 2024</td>
                      <td className="p-4">₹5,599 (2GB+32GB)</td>
                      <td className="p-4">Same screen and chip as A50, 4,000 mAh</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The itel A48 was priced at ₹5,999 per a launch report, with a 6.1&quot; screen. Its launch date is disputed (see below).
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                &quot;A26 Samsung price&quot;: a different brand and budget
              </h3>

              <p>
                The Galaxy A26 5G is a Samsung phone, not an itel phone, so no itel code applies. For comparison, it launched in India in March 2025 at ₹24,999 for 8GB+128GB and ₹27,999 for 8GB+256GB, with a ₹2,000 instant discount on SBI credit cards. Samsung&apos;s own release said starting at ₹22,999 as a net effective price, which is consistent with the list price minus that discount.
              </p>

              <p>
                Trackers disagree on its current price, from about ₹20,690 for a 6GB+128GB variant to ₹27,990 on another site. That is roughly three to four times itel&apos;s A-series launch prices, so make sure you are comparing the right tier.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Older itel models: check stock first
              </h3>

              <p>
                Many itel phones people search for are no longer sold new.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>A23: one tracker lists it as permanently discontinued.</li>
                <li>A23 Pro: a finance site says it was discontinued in India.</li>
                <li>A27, A49, A60: trackers show them out of stock, with last known prices of ₹5,599, ₹5,999 and ₹5,999.</li>
                <li>Magic 2 4G: one tracker says it is not available in any online store, while others still list ₹2,304 to ₹2,600.</li>
                <li>A70 and A50: current tracker prices vary. The 4GB+64GB A70 shows ₹6,188 on one site and ₹7,299 on another, and some listings show out of stock.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is the listing the exact model, RAM and storage you want?</li>
                <li>Does the coupon box show a saving in the cart?</li>
                <li>Does your card qualify for the card offer?</li>
                <li>Is the seller itel&apos;s listing or a third party?</li>
                <li>Is the same phone cheaper on the other marketplace?</li>
                <li>Is the phone still sold new?</li>
              </ul>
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
                Is there a working itel coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one. Past codes such as DIWALI300 were tied to specific sales and ended. Check the coupon tick-box on the live listing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the itel A70 really 12GB RAM?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Not physically. It has 4GB RAM plus up to 8GB of virtual RAM, which itel counts as 12GB.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the itel A50 the same as the A50C?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. The A50C has 2GB+32GB and a 4,000 mAh battery. The A50 has more RAM, 64GB storage and a 5,000 mAh battery.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What is the itel Magic 2 4G?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It is a feature phone launched in June 2021 at ₹2,349, with a 2.4&quot; screen, 1,900 mAh battery and dual 4G VoLTE. It is not a smartphone.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Samsung A26 an itel phone?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. It is a Samsung Galaxy A26 5G, launched at ₹24,999, in a much higher price tier than itel&apos;s A-series.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
            Before you check out
          </h3>

          <p>
            Treat any itel coupon code, promo code or discount code you find as a hint to look for a coupon card, card offer or telecom scheme, not a guarantee. The real savings come from comparing the final price on Amazon and Flipkart, checking your card offer, and picking the right A50, A60s or A70 version.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular itel Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["itel Coupons", "itel A70", "itel A50", "itel Magic 2 4G", "itel A60s", "Amazon itel Deals", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at itel checkout for instant discounts.</p>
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
                <span>Continue to itel</span>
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
