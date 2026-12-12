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
import { Coupon, MOTOROLA_COUPONS } from './motorolaCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.motorola.in/';

export default function MotorolaStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = MOTOROLA_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Motorola Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/motorola-logo_wxontd.webp" alt="Motorola Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Motorola Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Save more on your next purchase with the latest Motorola Coupon Code, featuring up to 70% off sitewide on selected smartwatches, earbuds, speakers, and accessories. You can also apply the DESI7 coupon code for an extra 7% discount on eligible orders, making this one of the best ways to maximize your savings. These verified offers are regularly updated for Dec 2026, helping shoppers find working deals before they expire.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Motorola</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/motorola-logo_wxontd.webp" alt="Motorola Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 25%</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Motorola Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Motorola Coupon Codes & offers.</p>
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
    The Exchange vs Bank Offer Rule Most Coupon Pages Skip
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    <p>
      On motorola.in, the exchange bonus cannot be clubbed with the bank offer. The exchange terms say customers can use either the exchange offer or the bank offer, and the exchange bonus is available once per user. The exchange is handled by Cashify.
    </p>
  </div>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    That page is not dated, and Flipkart sells Motorola phones under its own rules. Flipkart listings have shown bank cashback and exchange values on the same phone, so check the checkout summary on the site you buy from before you plan around stacking both.
  </p>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Motorola Promo Code Through Support and Partners
  </h3>

  <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Support-issued coupons.
      </p>
      <p className="leading-relaxed">
        For buyers of the Motorola Signature phone between January 30 and February 3, 2026, Motorola offered a ₹5,000 coupon for the Moto Watch. The terms said you had to message Motorola support on WhatsApp with the purchase invoice and IMEI, the phone had to be activated first, the coupon worked only on motorola.in for a Moto Watch, and it expired on March 31, 2026. The offer excluded purchases through Reliance.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Retailer WhatsApp coupons.
      </p>
      <p className="leading-relaxed">
        Reliance Digital sent a ₹5,000 Razr 50 Ultra coupon by WhatsApp in early 2025. One coupon per customer, no clubbing, no partial redemption.
      </p>
    </div>

    <div>
      <p className="font-extrabold text-[#1A1A2E] mb-1">
        Jio partner offers.
      </p>
      <p className="leading-relaxed">
        Motorola phones such as the Moto g96 and Moto g67 had Jio partner offers in 2025. For the g67 offer, the phone had to be bought on or after November 6, 2025 and activated on Jio. The terms I found listed ₹50 recharge discount coupons for MyJio recharges, one coupon per recharge, and said two offers cannot be clubbed.
      </p>
    </div>
  </div>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Real Motorola Sale Prices (Flipkart)
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    These show how stacked offers changed real listings.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Motorola Edge 60 Fusion:</span>{" "}
      <span className="text-[#2C2C40]">
        ₹22,999 and ₹24,999 variants, dropping to ₹18,999 and ₹20,999 in the Flipkart Republic Day 2026 sale with a flat ₹4,000 off on the Flipkart Axis Bank card.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Motorola Edge 60 Pro:</span>{" "}
      <span className="text-[#2C2C40]">
        ₹29,999 at launch, listed at ₹24,703 in the Flipkart Republic Day 2026 sale. During Big Billion Days 2025 it sold at ₹24,999 with a bank discount.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Motorola Razr 60 (flip phone):</span>{" "}
      <span className="text-[#2C2C40]">
        ₹49,999 regular, ₹39,999 with a bank discount in Big Billion Days 2025. The Republic Day 2026 sale listed it at ₹44,999.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Moto g96:</span>{" "}
      <span className="text-[#2C2C40]">
        ₹17,999, falling to ₹14,999 with a bank discount in Big Billion Days 2025.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Flipkart Freedom Sale (from August 8, 2026):</span>{" "}
      <span className="text-[#2C2C40]">
        Edge 70 Max at ₹49,999 and Edge 70 Pro at ₹36,999, with the sale opening 24 hours early for Plus and VIP members. The Moto g37 Power dropped from ₹19,999 to ₹13,999.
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
          Motorola Coupon Code: Real Ways to Save on Motorola Phones in India
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Motorola coupon code is a discount code you redeem on motorola.in or a partner store, and Motorola also gives most of its savings through Flipkart sale prices, bank offers and exchange bonuses that need no code. Motorola&apos;s own coupons are tied to a specific phone, a time window and a redemption route, so the useful skill is knowing which offer can be combined with which.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use a Motorola Coupon Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Open motorola.in (or the partner store named in the offer) and add your phone to the cart.</li>
                <li>Apply the coupon at checkout where the offer terms say it works. Some coupons work on one site only.</li>
                <li>If the coupon was issued by support or a partner, keep the invoice and IMEI ready, since many Motorola coupons are issued after a purchase check.</li>
                <li>Choose your bank card or UPI option if you want a bank discount, and read the stacking rule first (see below).</li>
                <li>Confirm the discount in the order summary before you pay.</li>
              </ol>

              <p>
                Motorola&apos;s coupon terms usually say the coupon is single-use, cannot be exchanged for cash and expires on a stated date.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Motorola Discount Code vs Other Motorola Offers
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
                      <td className="p-4 font-semibold">Support-issued coupon</td>
                      <td className="p-4">motorola.in</td>
                      <td className="p-4">Issued after you send purchase details to support, for example a ₹5,000 Moto Watch coupon with the Motorola Signature phone in early 2026</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Retailer coupon</td>
                      <td className="p-4">Reliance Digital</td>
                      <td className="p-4">A coupon sent on WhatsApp, for example ₹5,000 off the Razr 50 Ultra between February 6 and March 31, 2025</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Bank offer</td>
                      <td className="p-4">motorola.in, Flipkart</td>
                      <td className="p-4">Applied for named cards, for example Flipkart Axis Bank card discounts in 2026 sales</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Exchange bonus</td>
                      <td className="p-4">motorola.in (via Cashify), Flipkart</td>
                      <td className="p-4">Extra value on top of the old phone&apos;s quote</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Telecom partner coupons</td>
                      <td className="p-4">Jio</td>
                      <td className="p-4">Cashback and partner coupons for new Motorola phones activated on Jio</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">No-cost EMI</td>
                      <td className="p-4">motorola.in</td>
                      <td className="p-4">On named cards for selected models, including the Razr range</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Motorola Razr and Flip Phones
              </h3>

              <p>
                Motorola&apos;s Razr range is its flip phone line. The Razr 50 Ultra launched at ₹99,999 and was listed at ₹68,549 on Flipkart after the Razr 60 Ultra arrived, with a ₹3,423 discount on the Flipkart Axis Bank card taking it under ₹65,100. In that case the cut followed a successor launch, so a new Razr announcement is worth watching if you want an older model.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Motorola 5G Phones: Which Series to Watch for Offers
              </h3>

              <p>
                Motorola&apos;s 5G lineup in India has three tiers, and sale offers follow them.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Moto G series (moto g 5g models such as the Moto g96 and g37 Power): budget to mid-range, such as the g96 dropping from ₹17,999 to ₹14,999 in a 2025 sale.</li>
                <li>Edge series (Edge 60, Edge 60 Fusion, Edge 60 Pro, Edge 70): mid-range to premium, with the Fusion and Pro models appearing in several Flipkart sales above.</li>
                <li>Razr: the flip phone range described above.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Older Motorola Phones: Edge 50, Edge 40, G85, G35, G62, G52 and G32
              </h3>

              <p>
                Many shoppers still search for older models. The data below comes from launch reports and price lists, so treat it as history and not as live prices.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Moto G35 (also searched as Motorola G35): launched in India at ₹9,999 in December 2024, with sales on Motorola India, Flipkart and offline stores. It has a 6.72-inch 120Hz screen, a Unisoc T760 chip and a 5,000mAh battery with 18W charging.</li>
                <li>Moto G85: launched in India in July 2024 as the first phone in the country with the Snapdragon 6s Gen 3. Smartprix lists it at about ₹17,840.</li>
                <li>Motorola Edge 50 series: the Edge 50 Pro was listed at ₹30,999 and the Edge 50 Fusion at ₹22,790 in 2024. The Edge 50 Neo was priced at ₹18,999 in a late 2025 price list.</li>
                <li>Motorola Edge 40 Neo: listed at ₹20,999 in September 2023.</li>
                <li>Moto G62 5G: launched in India in August 2022 as Motorola&apos;s cheapest 5G phone at the time.</li>
              </ul>

              <p>
                I could not verify current offers for the Moto G32, Motorola G52 or the standard Edge 40, so check live Flipkart stock before you plan around a price. For an older Moto 5G phone, confirm that the seller is Motorola or an authorised retailer, since a third-party listing may not carry Motorola&apos;s own offers or warranty.
              </p>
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
                Is there one working Motorola coupon code for every phone?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Motorola coupons are tied to a model, a time window and a redemption route such as support or a partner store, so any &quot;universal&quot; Motorola promo code deserves suspicion.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use an exchange bonus and a bank offer together on motorola.in?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Motorola&apos;s terms on its own site say you can use either the exchange offer or the bank offer, not both. Check Flipkart&apos;s checkout separately.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Do I get a coupon from Motorola support?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Sometimes. In early 2026 the Signature phone&apos;s Moto Watch coupon was issued only after a WhatsApp request with the invoice and IMEI.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                When are Motorola phones cheapest?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Flipkart&apos;s Republic Day, Freedom Sale and Big Billion Days have carried the deepest Motorola cuts in the data above. Prices move, so check the live listing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Jio give Motorola buyers coupons?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                For some models yes. The terms of the Moto g67 offer say the phone must be bought on or after November 6, 2025 and activated on Jio.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            The best Motorola deal comes from timing a Flipkart sale, picking either a bank offer or an exchange where the site says you cannot have both, and checking the terms of any coupon before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Motorola Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Motorola Coupons", "Moto G Series Deals", "Motorola Edge Offers", "Motorola Razr Deals", "Bank Card Discounts", "Exchange Bonus", "CouponsClouds Home"].map(tag => (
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
            Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at Motorola checkout for instant discounts.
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
            <span>Continue to Motorola</span>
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at Motorola checkout for instant discounts.</p>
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
                <span>Continue to Motorola</span>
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
