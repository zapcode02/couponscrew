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
import { Coupon, TECNO_COUPONS } from './tecnoCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function TecnoStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = TECNO_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">TECNO Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/tecno_dcvj9m.webp" alt="TECNO Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">TECNO Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Save more with the latest Tecno coupon code this Dec 2026 and enjoy 47% off the POP X 5G, up to 35% off selected Tecno smartphones, and an extra 10% bank discount on eligible purchases over ₹15,000. You can also explore discounted Pova and Spark Series models with great value for everyday use. Looking for a Tecno discount code? We regularly verify the latest offers to help you save on Tecno smartphones with trusted, updated deals.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit TECNO</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#0033A0]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/tecno_dcvj9m.webp" alt="TECNO Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 38% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">TECNO Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified TECNO Coupon Codes & offers.</p>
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
    How to get the lowest Tecno price
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Write down the exact model, RAM and storage. "Pova 8" at 6GB+128GB and 8GB+128GB are different prices.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the same variant on Amazon and Flipkart and compare the final payable amount, not the discount percentage.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Look for a coupon card on the product page and tick it before you pay. Most Tecno coupons work this way, not through a code box.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check the bank offer for your card on the product page and on your bank's own offers page. HDFC Bank, for example, runs a Tecno offers page.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Compare exchange value if you are trading in an old phone.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Keep the invoice. The Tecno India homepage links a Warranty Check page and a Service Centers list.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Naming traps that cost shoppers money
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Tecno uses near-identical names for phones with different prices, so check the full name before applying any coupon.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Spark 10 is three phones.</span>{" "}
      <span className="text-[#2C2C40]">
        The Spark 10 Pro launched at ₹12,499, the Spark 10 5G at ₹12,999, and one report priced the 4G Spark 10 at ₹12,999 too. They differ in chip and screen size, so a coupon for one will not show on another.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Camon 20 has several versions.</span>{" "}
      <span className="text-[#2C2C40]">
        The Camon 20 and Camon 20 Pro 5G launched in India in May 2023. The 5G model's sale began on 15 June. A launch report said the non-5G Camon 20 Pro had not launched in India, yet a tracker has a separate "Camon 20 Pro" page. If the box or listing does not say 5G, ask before paying.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Pop 9 has conflicting launch prices.</span>{" "}
      <span className="text-[#2C2C40]">
        Outlets printed both ₹8,499 and ₹9,499 for the base 4GB+64GB model. The most consistent reading is ₹9,499 list price with a ₹1,000 bank offer, which gives ₹8,499 effective. Check which one your listing shows.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Spark 7 has Pro and 7T cousins.</span>{" "}
      <span className="text-[#2C2C40]">
        Spark 7 started at ₹6,999 with a launch discount. The Spark 7 Pro (₹9,999) and Spark 7T (June 2021, with a ₹1,000 launch-day offer on Amazon) are different phones.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Pova 5G is not Pova 5.</span>{" "}
      <span className="text-[#2C2C40]">
        The Pova 5G of February 2022 was Tecno's first 5G phone in India. The Pova 5 and Pova 5 Pro came later.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Stale pre-launch estimates.</span>{" "}
      <span className="text-[#2C2C40]">
        One finance-site page for the Pova 8 Pro still said the phone had not launched and was rumoured at about ₹22,999. The actual India launch price was ₹49,999. A page for the Pova 8 showed ₹14,999 in a summary line and ₹29,999 elsewhere. Use launch reports and live listings, not pre-launch estimates.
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
          Tecno Coupon Code: What Actually Works in India (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            We could not verify a Tecno coupon code that works on every phone, and the Tecno India homepage (tecno.in) lists none. In India, Tecno discounts come as sale prices, bank offers and short marketplace coupons tied to one phone. This page explains each type, shows past codes labelled as expired, and lists what Spark, Pova, Camon, Phantom and Pop phones launched at.
          </p>

          <p>
            Last researched: December 2026. Launch prices are launch prices, not today&apos;s prices. Always confirm the final price at checkout.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Why one Tecno coupon code rarely works across phones
              </h3>

              <p>
                A Tecno discount code, when one exists, is normally a marketplace coupon attached to one listing for a short window. Our check of the Tecno India homepage found series pages (Phantom, Camon, Pova, Spark, Pop) but no prices, coupons or buy links. The homepage appears to be the official site, though we could not verify the domain independently. So there is no brand-wide code to copy.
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
                      <td className="p-4 font-semibold">Sale price</td>
                      <td className="p-4">Listing price drops on Amazon or Flipkart</td>
                      <td className="p-4">Pova 5 Pro was ₹14,999 against ₹19,999 in an older Amazon sale</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Bank instant discount</td>
                      <td className="p-4">Applies only on named cards</td>
                      <td className="p-4">Pova 8 Pro: flat ₹3,000 bank discount at launch, taking ₹49,999 to ₹46,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Marketplace coupon</td>
                      <td className="p-4">Tick-box coupon on one listing</td>
                      <td className="p-4">₹1,500 Amazon coupon on Pova 5 and Pova 5 Pro in an older Tecno Days sale</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Exchange bonus</td>
                      <td className="p-4">Extra value on an old phone</td>
                      <td className="p-4">₹7,000 on Phantom X2 Pro and ₹10,000 on Phantom X2 in the same Tecno Days sale</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Launch freebie</td>
                      <td className="p-4">Gift for early buyers</td>
                      <td className="p-4">Pova 5G: free ₹1,999 power bank for the first 1,500 customers</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Past Tecno promo code examples (expired, do not rely on them)
              </h3>

              <p>
                These show how short-lived Tecno codes are. We list them for context only.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>POVA7 (Flipkart): an extra ₹250 off for the Pova 7 series first sale on 10 July, valid for 12 hours. A deal listing put the price after coupon at ₹12,749 for all banks.</li>
                <li>DIWALI300 (Amazon): ₹300 extra off selected Tecno, itel and Lava phones, valid only 30 October to 5 November.</li>
                <li>ICICI Bank 10% instant discount on Tecno: the bank&apos;s own page marks it expired, with an offer period that ended 30 June 2024.</li>
              </ul>

              <p>
                A deal-site listing for a &quot;Tecno Pop 9 (3GB+64GB)&quot; also showed a coupon called SAVE300. It is undated, and that RAM and storage combination does not match the 4GB+64GB Pop 9 5G in launch reports, so we do not treat it as a live code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Tecno launch prices by model
              </h3>

              <p>
                These are India launch prices from launch reports. Chip and battery are from the same reports.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">India launch</th>
                      <th className="p-4 font-bold">Launch price</th>
                      <th className="p-4 font-bold">Chip, battery</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Tecno Spark 7</td>
                      <td className="p-4">April 2021</td>
                      <td className="p-4">₹6,999 intro price (2GB+32GB)</td>
                      <td className="p-4">Helio A25, 6,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Spark 7 Pro</td>
                      <td className="p-4">May 2021</td>
                      <td className="p-4">₹9,999 (4GB+64GB), ₹10,999 (6GB+64GB)</td>
                      <td className="p-4">Helio G80, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Pova 5G</td>
                      <td className="p-4">February 2022</td>
                      <td className="p-4">₹19,999 intro price</td>
                      <td className="p-4">Dimensity 900, 6,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Camon 19 Neo</td>
                      <td className="p-4">July 2022</td>
                      <td className="p-4">₹12,499 intro price (6GB+128GB)</td>
                      <td className="p-4">Helio G85, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Phantom X2 Pro</td>
                      <td className="p-4">January 2023</td>
                      <td className="p-4">₹49,999 (12GB+256GB only)</td>
                      <td className="p-4">Dimensity 9000, 5,160 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Spark 10 Pro</td>
                      <td className="p-4">March 2023</td>
                      <td className="p-4">₹12,499 special launch price (8GB+128GB)</td>
                      <td className="p-4">Helio G88, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Spark 10 5G</td>
                      <td className="p-4">March 2023</td>
                      <td className="p-4">₹12,999 (4GB+64GB)</td>
                      <td className="p-4">Dimensity 6020, 5,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Camon 20 Pro 5G</td>
                      <td className="p-4">May 2023</td>
                      <td className="p-4">₹19,999 (8GB+128GB), ₹21,999 (8GB+256GB)</td>
                      <td className="p-4">Dimensity 8050, 5,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Pop 9 5G</td>
                      <td className="p-4">September 2024</td>
                      <td className="p-4">₹9,499 list, ₹8,499 with ₹1,000 bank offer</td>
                      <td className="p-4">Dimensity 6300, 5,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Pova 7</td>
                      <td className="p-4">July 2025</td>
                      <td className="p-4">₹14,999 (8GB+128GB), ₹15,999 (8GB+256GB)</td>
                      <td className="p-4">Dimensity 7300 Ultimate, 6,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Pova 7 Pro</td>
                      <td className="p-4">July 2025</td>
                      <td className="p-4">₹18,999 (8GB+128GB), ₹19,999 (8GB+256GB)</td>
                      <td className="p-4">Dimensity 7300 Ultimate, 6,000 mAh</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tecno Pova 8</td>
                      <td className="p-4">June 2026</td>
                      <td className="p-4">₹29,999 (6GB+128GB), ₹31,999 (8GB+128GB)</td>
                      <td className="p-4">Dimensity 7100, 8,000 mAh</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tecno Pova 8 Pro</td>
                      <td className="p-4">August 2026</td>
                      <td className="p-4">₹49,999 (8GB+256GB), ₹54,999 (12GB+512GB)</td>
                      <td className="p-4">Dimensity 7400 Ultimate, 6,500 mAh</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Where reports disagreed, we say so in the sections below.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Tecno 5G phones in India
              </h3>

              <p>
                Tecno&apos;s first 5G phone in India was the Pova 5G (2022). The Spark 10 5G was reported as the first 5G phone in the Spark series. Since then, 5G has spread across the range: Pop 9 5G at the budget end, Pova 7 and Pova 8 in the middle, and Pova 8 Pro at ₹49,999.
              </p>

              <p>
                Trackers also list newer 5G models, for example Spark Go 5G at ₹9,999 and Spark 50 5G at ₹16,999. Tracker prices differ page to page, so confirm them on the listing.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Older models: check stock before chasing a code
              </h3>

              <p>
                Some phones people still search for are no longer on sale at normal channels, so a code is unlikely to exist.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Phantom X2 Pro: one tracker marks it permanently discontinued, with a last known price of ₹25,999. Other trackers show ₹20,999 on Flipkart, ₹23,999 on Amazon, ₹35,999 (out of stock) and about ₹44,999. That spread is too wide to trust without a live listing.</li>
                <li>Camon 19 and Camon 19 Neo: a tracker marks the Neo permanently discontinued, and a finance site says the Camon 19 is discontinued. Camon 19 launched at ₹14,999 per one report, while another site gives about ₹10,499. Check live.</li>
                <li>Spark 7: a finance site notes the phone is discontinued.</li>
                <li>Spark 10 Pro and Camon 20 Pro 5G: trackers disagree. The 8GB+128GB Spark 10 Pro shows anywhere from ₹9,499 to ₹11,099 depending on the site. The Camon 20 Pro 5G shows about ₹15,000 on one and about ₹22,000 on another, with one listing it out of stock.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is the listing the exact model, RAM and storage you want?</li>
                <li>Is the coupon card ticked, and does the final amount drop in the cart?</li>
                <li>Does your card qualify for the bank offer, and is there a minimum spend?</li>
                <li>Is the seller the brand&apos;s listing or a third party?</li>
                <li>Is the price lower on the other marketplace?</li>
                <li>Is the phone still sold new, or only available refurbished or from a marketplace seller?</li>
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
                Is there a working Tecno coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one. Past codes such as POVA7 and DIWALI300 were tied to specific sales and have ended. Check the coupon card on the live listing instead.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where can I buy Tecno phones in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Pova 8 sales ran through Tecno&apos;s official channels, Amazon, Flipkart and retail stores, according to a launch report. Pop 9 5G was reported on Amazon and Flipkart. The Tecno India homepage we checked showed no direct buy links.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much cheaper was Pova 8 Pro with the bank offer?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                At launch, a flat ₹3,000 bank discount took the ₹49,999 and ₹54,999 variants to ₹46,999 and ₹51,999. Bank offers change, so confirm on the listing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Pop 9 5G ₹8,499 or ₹9,499?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Launch reports differ. A ₹9,499 list price with a ₹1,000 bank offer explains the ₹8,499 effective price, but check the listing you are buying from.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Phantom X2 Pro still sold?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                One tracker lists it as permanently discontinued. Others still show prices, which may be stale or from marketplace sellers. Check stock and seller before paying.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
            Before you check out
          </h3>

          <p>
            Treat any Tecno coupon code, promo code or discount code you find as a clue to look for a coupon card, not a guarantee. The real savings come from comparing the final price across Amazon and Flipkart, checking your bank offer, and making sure you picked the right Spark, Pova or Camon version.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Tecno Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Tecno Coupons", "Tecno Pova 8 Pro", "Tecno Spark 10 Pro", "Tecno Camon 20 Pro 5G", "Tecno Pop 9 5G", "Tecno Phantom X2 Pro", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at TECNO checkout for instant discounts.</p>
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
                <span>Continue to TECNO</span>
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
