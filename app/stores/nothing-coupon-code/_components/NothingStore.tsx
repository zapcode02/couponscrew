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
import { Coupon, NOTHING_COUPONS } from './nothingCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function NothingStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = NOTHING_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Nothing Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/nothing-logo_bsqdoe.webp" alt="Nothing Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Nothing Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    
                    Discover the latest Nothing coupon code offers this Dec 2026, including 32% off the CMF by Nothing Multiport Charger, 25% off the CMF Phone 1, and an extra 30% off selected products. You can also save 14% on the CMF Buds Pro 2 or enjoy an additional 20% off eligible storewide purchases. Looking for a Nothing discount code? We regularly verify the latest deals to help you save on Nothing phones, earbuds, smartwatches, chargers, and accessories.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Nothing</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#1A1A2E]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/nothing-logo_bsqdoe.webp" alt="Nothing Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 30% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Nothing Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Nothing Coupon Codes & offers.</p>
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
    The Nothing Upgrade Code: Phone (1) and Phone (2) Owners
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    <p>
      Existing Nothing phone owners got a personal discount code for the Phone (3). To get it, you entered the IMEI of your Phone (1) or Phone (2) on nothing.tech or Flipkart, and the site generated a unique code for you. Reports put the total benefit at up to ₹45,000 across the bank discount and exchange offer, with Phone (3) sale pricing starting at ₹34,999.
    </p>
    <p>
      That is a better example of a real Nothing coupon code than the generic lists, because it shows how Nothing actually issues codes: tied to a device, not shared publicly. If you own an older Nothing phone, watch for the next upgrade offer on the official store.
    </p>
  </div>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Why Public Nothing Promo Code Lists Disagree
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      Coupon sites do not agree with each other about Nothing. A UK coupon page lists seven codes with an "exclusive £15 off" headline (priced in pounds, so not for India), one Indian coupon site claims "up to 35% off" sitewide, and DesiDime showed zero active coupons and three deals when it was last updated in September 2026. A "sitewide 35%" claim next to a tracker with no coupons is a sign that headline numbers are marketing, not checked discounts.
    </p>
  </div>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Use a nothing promo code only if the cart confirms it. If it does not apply, the sale price on the product page is usually the real offer.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Nothing Ear (1) and Nothing 1: Price History and Case Questions
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Many shoppers searching for a Nothing ear 1 case or a replacement case are looking at a product that is a few years old, so a bit of context helps.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Launch price:</span>{" "}
      <span className="text-[#2C2C40]">
        The Ear (1) launched in India at ₹5,999, then went up to ₹6,999 after a price hike.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Recent listing:</span>{" "}
      <span className="text-[#2C2C40]">
        One Flipkart listing showed ₹6,499 against an ₹8,499 MRP (23% off), though that snapshot is undated.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Warranty:</span>{" "}
      <span className="text-[#2C2C40]">
        Smartprix lists a 1-year brand warranty for manufacturing defects, with physical damage not covered.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Replacement parts:</span>{" "}
      <span className="text-[#2C2C40]">
        A Nothing community answer says to contact Nothing support to get a quote for a replacement earbud. I did not find an official price for a replacement charging case.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Third-party Nothing ear case covers:</span>{" "}
      <span className="text-[#2C2C40]">
        Marketplace silicone cases exist, but fit differs by model. One seller's answer on a CMF Buds case says it does not fit the Ear (2). Check the exact model name in the listing before you buy any Nothing ear case.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    If you are choosing between Nothing 1 era earbuds and a newer pair, the Nothing Ear and Ear (a) sale prices in the table above are the better reference.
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
          Nothing Coupon Code: Working Offers, Sale Prices and Upgrade Codes (India)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            There is no single permanent Nothing coupon code. On Nothing&apos;s India store, savings mostly come from sale prices with bank offers, and from one-off personal codes such as the IMEI-based upgrade code used for the Phone (3) launch. This page shows which offer types are real, what past Nothing sale prices looked like, and how to check a code before you pay.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use a Nothing Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Add your phone, earbuds or accessory to the cart on the Nothing India store.</li>
                <li>Go to checkout and find the coupon or discount code box.</li>
                <li>Paste the code and apply it.</li>
                <li>Check that the order summary shows the discount, and see whether it stacks with bank or exchange offers.</li>
                <li>Pay only after the final amount looks right.</li>
              </ol>

              <p>
                A Nothing discount code often belongs to one product, one sale window or one customer. If it fails, the cart usually tells you why, so read that message before trying another code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Types of Nothing Offers (And Which Ones Are Real)
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">How it works</th>
                      <th className="p-4 font-bold">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Sale price with bank offer</td>
                      <td className="p-4">Price drop plus card cashback during a named sale</td>
                      <td className="p-4">Phone (3a) Pro at ₹26,999 in the June 2025 sale, including ₹1,000 off and a ₹2,000 bank offer</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Personal upgrade code</td>
                      <td className="p-4">Unique code generated after you enter an IMEI</td>
                      <td className="p-4">Phone (3) launch offer for Phone (1) and Phone (2) owners</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Marketplace coupon</td>
                      <td className="p-4">Coupon card on Amazon or Flipkart during a sale</td>
                      <td className="p-4">Phone (2) listed at ₹29,997 on Amazon with a ₹750 coupon, in 2025</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Generic public code</td>
                      <td className="p-4">Code listed on coupon sites</td>
                      <td className="p-4">Claims vary a lot between sites</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Nothing Sale Prices From 2025 (Past, For Reference)
              </h3>

              <p>
                Nothing runs named sales in India, and the prices below are what those sales actually showed. They are history, not today&apos;s price, so check the live listing.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">Now or Nothing (June 2025)</th>
                      <th className="p-4 font-bold">Independence Day Sale (Aug 2025)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Nothing Phone (3a)</td>
                      <td className="p-4">₹22,999</td>
                      <td className="p-4">₹22,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Nothing Phone (3a) Pro</td>
                      <td className="p-4">₹26,999</td>
                      <td className="p-4">₹26,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">CMF Phone 2 Pro</td>
                      <td className="p-4">₹17,999</td>
                      <td className="p-4">₹16,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Nothing Ear (a)</td>
                      <td className="p-4">₹5,499</td>
                      <td className="p-4">₹5,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Nothing Ear</td>
                      <td className="p-4">₹8,499</td>
                      <td className="p-4">₹8,999</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                For comparison, the Phone (3a) launched in India at ₹24,999 for 8GB and 128GB, and the Phone (3a) Pro at ₹29,999 for the same configuration. The Phone (3a) price in the sale included a ₹2,000 bank offer, so the sale price depends on holding the right card.
              </p>

              <p>
                Charging accessories were part of these sales too. The CMF by Nothing 65W GaN charger was ₹2,699 in the August sale.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Nothing Products in India at a Glance
              </h3>

              <p>
                Nothing Tech sells under two names. The Nothing line covers the Phone (3a) series, Phone (3), Ear, Ear (a) and Headphone (1). The CMF by Nothing line covers lower-priced phones, buds, neckbands, watches and chargers, as in the sale tables above. Both lines appear in Nothing&apos;s sales, so when you search for a Nothing 2 or newer model, check whether you are looking at the Nothing or CMF listing, because the price gap is large.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before You Buy: A Short Checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Read the sale terms: Bank offers apply only to named cards, and the &quot;effective price&quot; shown in news articles already includes them.</li>
                <li>Check where you buy: The same product can show different prices on the Nothing store, Flipkart and Amazon.</li>
                <li>Do not trust screenshots: A code that worked last month may be expired.</li>
                <li>Warranty: Keep the invoice. The Ear (1) warranty listed above covers manufacturing defects only, not physical damage.</li>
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
                Is there a working Nothing coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                There is no code that is guaranteed to work. Nothing&apos;s India offers usually come as sale prices, bank offers or personal codes, so check the cart before paying.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What is a Nothing discount code for existing owners?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                For the Phone (3) launch, owners of the Phone (1) or Phone (2) entered their IMEI to get a unique code. Each code was personal to that device.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a Nothing promo code with a bank offer?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on the offer. Nothing said its Phone (2a) coupon could be combined with exchange and bank offers, but that was for that sale only, so read each offer&apos;s terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much did Nothing phones cost during sales?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                In June 2025 the Phone (3a) was ₹22,999 and the Phone (3a) Pro ₹26,999 including bank offers. Those are past prices.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where can I find a replacement Nothing Ear (1) case?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                I found no official listed price. Contact Nothing support for a quote, and check model compatibility before buying a third-party case.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Nothing&apos;s real savings come from timing, a matching bank card and, for existing owners, a personal upgrade code, so compare the final cart price against the sale history above before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Nothing Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Nothing Coupons", "Nothing Phone (3a)", "CMF by Nothing", "IMEI Upgrade Code", "Nothing Ear Deals", "Bank Card Offers", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Nothing checkout for instant discounts.</p>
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
                <span>Continue to Nothing</span>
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
