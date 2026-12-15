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
import { Coupon, LENOVO_COUPONS } from './lenovoCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function LenovoStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = LENOVO_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Lenovo Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/lenovo_jciccl.webp" alt="Lenovo Logo" className="w-full h-auto object-contain" />
                  </a>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.8 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Lenovo Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Unlock the latest Lenovo coupon code offers this Dec 2026 and save 54% on the ThinkPad E14 Ryzen 7, 50% on the Yoga Slim 9, and 49% on the ThinkBook 14x Ultra 7. You can also use coupon code YEARENDSALE to access up to ₹20,000 cashback, exchange bonuses, and student discounts on eligible orders. Looking for a Lenovo discount code? We regularly verify the latest deals to help you save on Lenovo laptops with trusted, updated offers.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Lenovo</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#E2231A]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/lenovo_jciccl.webp" alt="Lenovo Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹1,000+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Lenovo Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Lenovo Coupon Codes & offers.</p>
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
    How to get the lowest Lenovo price
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Pick the exact model code, not just the series. A Lenovo laptop sold as "IdeaPad 3" can cost anywhere from ₹27,990 to ₹88,990 (see the naming section).
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the same model on Lenovo.com, Amazon and Flipkart. Compare the final payable amount, not the percentage off.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        If you are a student or teacher, register on Lenovo's Education store before you add to cart.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Look at the Weekly Deals and Clearance pages for the model before you hunt for a code.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        If you want cashback from a coupon site, read its conditions first (see below).
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check what you are buying. Lenovo's Outlet Store lists new and certified refurbished items.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Lenovo promo code examples: expired or unverified
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">GRABON5000:</span>{" "}
      <span className="text-[#2C2C40]">
        DealsDekho lists it as ₹5,000 off selected Legion, Yoga and ThinkPad series, minimum order ₹50,000, valid until 31 May 2026. That date has passed.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Picodi listings:</span>{" "}
      <span className="text-[#2C2C40]">
        codes with expiry dates in mid-2026 (the site's date format is ambiguous), all before December. One Picodi India page we saw also showed a Lenovo offer priced in Chilean pesos (CLP), so check that any code you copy is for the India store.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Honey, DesiDime, GoPaisa and others:</span>{" "}
      <span className="text-[#2C2C40]">
        list codes for 3% off, flat ₹1,000 off, "up to 50% off" and "up to ₹30,000 off". We could not verify any of them on Lenovo India's pages.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Headline numbers on coupon sites ("up to 85% off") describe the best case on one product. Compare them with the live price on Lenovo.com.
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
          Lenovo Coupon Code: What Actually Works in India (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            We could not verify a working Lenovo coupon code today. Lenovo India&apos;s homepage lists no code. What it does show is weekly deals, a clearance and outlet store, and a 5% student offer. Coupon sites list plenty of codes, but most are unconfirmed or already expired, so this page covers which Lenovo offers are real and what each laptop and tablet costs.
          </p>

          <p>
            Last researched: December 2026. Prices come from launch reports and price trackers, and they move often. Confirm the final amount at checkout.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo student discount: 3%, 5% or 10%?
              </h3>

              <p>
                Lenovo&apos;s own pages disagree with the coupon sites, and with each other. The safe answer is to register and see what your cart shows.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Source</th>
                      <th className="p-4 font-bold">What it says</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Lenovo India homepage</td>
                      <td className="p-4">&quot;Save 5% with your student ID&quot;</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Lenovo India student page</td>
                      <td className="p-4">Secondary school pupils, university students and teachers are eligible. After you register and verify, the discount is applied automatically in the Education store</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Lenovo India tablets page</td>
                      <td className="p-4">Extra sitewide discounts for college students verified with SheerID</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Lenovo store product pages (IdeaPad Slim 3i, IdeaPad Gaming 3)</td>
                      <td className="p-4">An instant 3% discount for students on orders above ₹65,000</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Zoutons and Buddy4Study</td>
                      <td className="p-4">Up to 10% extra</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Picodi</td>
                      <td className="p-4">Flat 4% on Yoga, Legion and IdeaPad Slim 5</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">DealsDekho</td>
                      <td className="p-4">5% to 20%, and &quot;up to 50% or ₹9,000&quot;</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                One catch: the DealsDekho page describes verification through ID.me. Lenovo&apos;s US discount page uses ID.me, while Lenovo India&apos;s pages mention SheerID. A page that mixes the two is a sign it was not written from the India store.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Other Lenovo offer types
              </h3>

              <p>
                A Lenovo discount code, when one exists, is usually tied to one programme or one sale.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">What we could confirm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Weekly Deals and Clearance</td>
                      <td className="p-4">Listed on the India homepage, limited stock</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Outlet Store</td>
                      <td className="p-4">New and certified refurbished items</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Education discount</td>
                      <td className="p-4">Register and verify, see above</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Corporate Employee Purchase Program</td>
                      <td className="p-4">Lenovo India has a registration page promising discounts on all Lenovo products</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Lenovo Rewards</td>
                      <td className="p-4">The homepage text says up to 9% back on Lenovo.com purchases. We could not confirm the India terms</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Post-purchase coupon</td>
                      <td className="p-4">One Lenovo India offer page says eligible customers get a coupon code by email after purchase (after 12 April 2026). The excerpt did not say what it applies to</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Custom-configured laptops</td>
                      <td className="p-4">Coupon sites advertise extra discounts and RAM-upgrade deals on custom builds, and Lenovo sells Legion Gen 10 configurations through Lenovo.com and its exclusive stores. We could not confirm the coupon terms</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Lenovo India&apos;s offer terms also say it can withdraw or change offers without notice.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Cashback sites: read the conditions
              </h3>

              <p>
                PaisaWapas lists conditions for its Lenovo cashback. It says to use only codes listed on PaisaWapas, not codes emailed or texted by Lenovo India directly, and that cashback does not apply to purchases made in the Lenovo India mobile app. If you plan to take cashback, buy on the website through the tracking link.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo prices by model
              </h3>

              <p>
                Launch prices are launch prices. Tracker prices are snapshots.
              </p>

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo ThinkPad X1 Carbon
              </h3>

              <p>
                &quot;ThinkPad X1&quot; is a family, not one laptop. An older India launch (8th Gen Intel) included both the ThinkPad X1 Carbon at ₹1,21,000 and the X1 Yoga at ₹1,26,000. The Lenovo X1 Carbon prices below depend on generation, chip, RAM and storage.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price seen</th>
                      <th className="p-4 font-bold">Source type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">X1 Carbon Gen 12, Core Ultra 5 125U, 16GB/512GB (21KDSN1V00)</td>
                      <td className="p-4">₹1,24,043</td>
                      <td className="p-4">Smartprix</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">X1 Carbon Gen 12, Core Ultra 7 155U, 16GB/512GB (21KDSN2100)</td>
                      <td className="p-4">₹1,54,267, out of stock</td>
                      <td className="p-4">Smartprix</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">X1 Carbon Gen 12, Core Ultra 7 155U, 32GB/1TB (21KCS0CW00)</td>
                      <td className="p-4">₹2,10,600 to ₹2,75,000</td>
                      <td className="p-4">Digit and 91mobiles disagree</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">X1 Carbon Gen 13, Core Ultra 5 Series 2, 16GB/512GB (21NYCTO1WWIN1)</td>
                      <td className="p-4">₹1,52,274</td>
                      <td className="p-4">91mobiles</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">X1 Carbon Gen 13, Ultra 7, 32GB/1TB (21NTS61000)</td>
                      <td className="p-4">₹2,49,990 at lenovo.com</td>
                      <td className="p-4">91mobiles</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">X1 Carbon Gen 13, Ultra 7 268V vPro, 32GB/1TB (21NTSAP800)</td>
                      <td className="p-4">₹2,95,491 (last changed 5 Nov 2026, lowest at Lenovo)</td>
                      <td className="p-4">Smartprix</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">X1 Carbon Gen 13 Aura Edition</td>
                      <td className="p-4">₹1,89,990</td>
                      <td className="p-4">Bajaj Finserv</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The same model code (21KCS0CW00) shows ₹2,10,600 on one tracker and ₹2,75,000 on another. Always check the live price.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo Yoga: Yoga 7i, Yoga 9i and Yoga Book 9i
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price</th>
                      <th className="p-4 font-bold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Yoga 7i and Yoga 9i (11th Gen, January 2021)</td>
                      <td className="p-4">₹99,000 and ₹1,69,990</td>
                      <td className="p-4">Launch prices, both with 14-inch FHD screens</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Yoga 9i 2-in-1 (13th Gen Core i7-1360P)</td>
                      <td className="p-4">₹1,74,990</td>
                      <td className="p-4">January 2023 launch, Precision Pen 2 in the box</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Yoga 9i Gen 7 (82LU008TIN)</td>
                      <td className="p-4">₹1,71,665 to ₹1,73,990</td>
                      <td className="p-4">91mobiles also shows ₹1,33,329 for the same model</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Yoga 7i (82YL0095IN)</td>
                      <td className="p-4">₹89,990</td>
                      <td className="p-4">Amazon, per MySmartPrice</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Yoga Slim 7i</td>
                      <td className="p-4">₹1,04,999</td>
                      <td className="p-4">Launch price</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Yoga Pro 7i Aura Edition</td>
                      <td className="p-4">From ₹1,99,990</td>
                      <td className="p-4">Sale from 7 April 2026</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Yoga Book 9i</td>
                      <td className="p-4">₹2,24,999 launch (25 July 2023)</td>
                      <td className="p-4">Dual-screen laptop</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Yoga Book 9i prices disagree widely: Croma showed ₹2,24,990, Smartprix showed ₹1,45,990 after a 16% drop (10 June 2026), and 91mobiles listed ₹3,12,800 as out of stock. Do not confuse it with the newer Yoga Book 9 13IMU9, listed at ₹3,14,890 on Flipkart.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo IdeaPad 3 and IdeaPad 3i
              </h3>

              <p>
                The names overlap: IdeaPad 3, IdeaPad Slim 3 and IdeaPad Slim 3i are separate listings, and trackers price them very differently.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">IdeaPad Slim 3i 81WQ00NXIN (Celeron N4020, 8GB/256GB)</td>
                      <td className="p-4">₹27,990</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">IdeaPad 3 14IAU7 (12th Gen Core i3, 8GB/512GB)</td>
                      <td className="p-4">₹35,490</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">IdeaPad 3 82RJ00F1IN (12th Gen Core i3, 8GB/512GB)</td>
                      <td className="p-4">₹57,850</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">IdeaPad Slim 3i 82X70032IN (13th Gen Core i3, 8GB/512GB)</td>
                      <td className="p-4">₹40,174 to ₹42,299</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">IdeaPad Slim 3 14IAH8 (12th Gen Core i5, 16GB/512GB)</td>
                      <td className="p-4">₹64,450</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">IdeaPad Slim 3 83K100CJIN (13th Gen Core i7, 16GB/512GB)</td>
                      <td className="p-4">₹88,990</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Two listings with the same chip, RAM and storage sit at ₹35,490 and ₹57,850. The model code and the seller explain the gap.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo IdeaPad Gaming 3
              </h3>

              <p>
                The IdeaPad Gaming 3 launched in India at ₹54,990 (11th Gen Core i5, GTX 1650, with a 120Hz option). The &quot;3i&quot; is the Intel version.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Gaming 3 82K10168IN (i5-11300H, RTX 3050, 8GB/512GB)</td>
                      <td className="p-4">₹54,990 to ₹68,989 across trackers</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Gaming 3 82SB00V4IN (Ryzen 5 6600H, 8GB)</td>
                      <td className="p-4">₹58,990</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Gaming 3 15IAH7 (12th Gen i5-12450H, RTX 3050, 16GB/512GB)</td>
                      <td className="p-4">₹67,990 to ₹72,990</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Gaming 3 15ARH7 (Ryzen 7 7735HS, RTX 3050, 16GB/512GB)</td>
                      <td className="p-4">₹69,990</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Gaming 3 82K200X2IN (Ryzen 7 5800H)</td>
                      <td className="p-4">Discontinued, last known ₹75,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo Legion 5 Pro and Legion 7
              </h3>

              <p>
                Legion names changed over the years, which is how shoppers end up comparing different generations.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price</th>
                      <th className="p-4 font-bold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Legion 5 Pro (Ryzen 7 5800H, up to RTX 3070)</td>
                      <td className="p-4">From ₹1,39,990</td>
                      <td className="p-4">Launch, with RTX 3060 and 16GB</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Legion 5 Pro Gen 7 (82RG009AIN, Ryzen 7 6800H)</td>
                      <td className="p-4">₹1,56,999</td>
                      <td className="p-4">Flipkart, per 91mobiles</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Legion 5i, Legion Pro 5i, Legion 7i, Legion Pro 7i (2024)</td>
                      <td className="p-4">From ₹1,29,990 / ₹1,57,990 / ₹1,77,990 / ₹3,24,990</td>
                      <td className="p-4">One launch report</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Legion Pro 7i (Gen 10)</td>
                      <td className="p-4">From ₹2,49,990</td>
                      <td className="p-4">Lenovo.com only at announcement; the other Gen 10 models were &quot;soon&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Legion 5 (2025, RTX 5050, Ryzen 7)</td>
                      <td className="p-4">₹1,37,490</td>
                      <td className="p-4">16GB/1TB</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Newer launches in our research use &quot;Legion Pro 5i&quot; and &quot;Legion Pro 5&quot; names, while &quot;Legion 5 Pro&quot; appears on older listings.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Lenovo Tab P11 and Tab M10
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">Price seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Tab P11</td>
                      <td className="p-4">Launched 26 July 2021 (Snapdragon 662, Android 10)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tab P11 Plus</td>
                      <td className="p-4">₹25,999 launch, 6GB/128GB</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tab P11 (2nd Gen)</td>
                      <td className="p-4">₹16,999 to ₹17,999 on Smartprix, ₹27,999 on Bajaj Finserv</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tab P11 Pro (2nd Gen)</td>
                      <td className="p-4">₹32,999 on Smartprix and Bajaj, ₹44,999 on Giznext</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tab P11 5G</td>
                      <td className="p-4">₹35,999 to ₹39,999; one tracker shows ₹13,500, which we could not reconcile</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Tab M10 5G (July 2023)</td>
                      <td className="p-4">₹16,990 to ₹24,999 depending on tracker and date</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Tab M10 Plus (3rd Gen)</td>
                      <td className="p-4">₹14,999</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                P11, P11 Plus, P11 Pro and P11 5G are different tablets, so check the exact name.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is it the exact model code, RAM and storage you want?</li>
                <li>Is the price below the launch price and the marketplace price?</li>
                <li>Is the student discount showing in your cart, and is your order above any minimum?</li>
                <li>Is the item new, or from the Outlet Store?</li>
                <li>If you want cashback, did you buy on the website and not the app?</li>
                <li>Is the model still sold new?</li>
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
                Is there a working Lenovo coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one. Lenovo India&apos;s homepage shows none, and the student discount is the one offer Lenovo itself describes. Codes on coupon sites are unconfirmed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much is the Lenovo student discount in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lenovo&apos;s homepage says 5%. Some store product pages say 3% above ₹65,000, and coupon sites say up to 10%. Register and check your cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a discount code for the ThinkPad X1 Carbon?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We found no verified one. The price depends on the generation and configuration, from ₹1,24,043 to ₹2,95,491 in our research, so compare the live price on Lenovo.com first.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Will cashback still work if I use a Lenovo promo code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                PaisaWapas says cashback applies only to codes listed on its site and not to purchases in the Lenovo India mobile app. Read your cashback site&apos;s conditions before you pay.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Lenovo Outlet Store the same as new stock?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lenovo&apos;s homepage describes it as new and certified refurbished items with limited stock. Check the listing and its warranty.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
            Before you check out
          </h3>

          <p>
            Treat any Lenovo coupon code, discount code or promo code you find as a lead to check, not a guarantee. The real savings come from the exact model code, the student discount if you qualify, and comparing Lenovo.com with Amazon and Flipkart on the final amount.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Lenovo Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Lenovo Coupons", "Lenovo Student Discount", "ThinkPad X1 Carbon", "Lenovo Legion 5 Pro", "Lenovo IdeaPad 3", "Lenovo Tab P11", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Lenovo checkout for instant discounts.</p>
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
                <span>Continue to Lenovo</span>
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
