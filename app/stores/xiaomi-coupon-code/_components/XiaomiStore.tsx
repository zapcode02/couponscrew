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
import { Coupon, XIAOMI_COUPONS } from './xiaomiCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function XiaomiStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = XIAOMI_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Xiaomi Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/xoamoi-logo_ec31wm.webp" alt="Xiaomi Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Xiaomi Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Upgrade your tech and everyday essentials with a Xiaomi Coupon Code offering up to 45% off the Xiaomi Grooming Kit, 42% off the Xiaomi Smart TV F 32 from ₹14,499, and 41% off the Xiaomi TV FX Mini LED 55 from ₹43,999. Looking for the best Xiaomi deals? These verified offers are regularly updated for Dec 2026 and cover smart TVs, tablets, smartwatches, and grooming products. Check the latest Xiaomi Discount Code offers to save more on your next Xiaomi purchase.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Xiaomi</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/xoamoi-logo_ec31wm.webp" alt="Xiaomi Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 40%</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Xiaomi Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Xiaomi Coupon Codes & offers.</p>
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
                How to Use a Xiaomi Coupon Code
              </h3>

              <div className="space-y-5 text-xs font-semibold text-[#2C2C40]">
                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-2">
                    On mi.com (Method 1 — save to account first):
                  </p>
                  <ol className="space-y-2.5 text-[#4A4A6A] list-decimal list-inside">
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Copy the coupon code from this page.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Go to mi.com → scroll to the Coupon Code section at the bottom.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Enter the code and complete the CAPTCHA, then click Apply.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        The coupon saves to your Mi Account automatically.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Add your product to cart — the saved coupon applies at checkout.
                      </span>
                    </li>
                  </ol>
                </div>

                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-2">
                    On mi.com (Method 2 — apply at checkout directly):
                  </p>
                  <ol className="space-y-2.5 text-[#4A4A6A] list-decimal list-inside">
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Add the product to your cart.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        At checkout, find the coupon field and paste your code.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Click Apply to see the discount reflected in your total.
                      </span>
                    </li>
                  </ol>
                </div>

                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-2">
                    On Flipkart or Amazon:
                  </p>
                  <ol className="space-y-2.5 text-[#4A4A6A] list-decimal list-inside">
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Click through to the retailer from this page.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Add the Xiaomi product to cart.
                      </span>
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-[#2C2C40]">
                        Enter the promo code at checkout if prompted, or select the pre-applied bank offer.
                      </span>
                    </li>
                  </ol>
                </div>
              </div>

              <p className="mt-4 pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
                <span className="font-extrabold text-[#1A1A2E]">Note:</span> Only one coupon can be redeemed per order on mi.com. If you have multiple discount coupons, each one must be used on a separate order.
              </p>
            </div>

            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
              <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
                Where Xiaomi Discount Codes Actually Come From
              </h3>

              <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
                Most coupon sites list the same generic deals. Here is where Xiaomi codes genuinely originate:
              </p>

              <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
                <li className="leading-relaxed">
                  <span className="font-extrabold text-[#1A1A2E]">Mi Store App (Exclusive):</span>{" "}
                  <span className="text-[#2C2C40]">
                    Xiaomi regularly runs in-app games — spin-the-wheel, festive mystery picks, and scratch cards — that issue real coupon codes redeemable on mi.com. Each participant receives a coupon which can be redeemed on mi.com, valid till the specified redemption period. These are not available anywhere else.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="font-extrabold text-[#1A1A2E]">Bank Partnership Offers:</span>{" "}
                  <span className="text-[#2C2C40]">
                    Xiaomi runs structured ICICI Bank, HDFC Bank, and SBI card discounts across festive windows. ICICI Bank offers have delivered flat ₹5,000 off on select Xiaomi and Redmi models including the Xiaomi 14 Civi and Xiaomi Pad 6.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="font-extrabold text-[#1A1A2E]">Flipkart and Amazon:</span>{" "}
                  <span className="text-[#2C2C40]">
                    Flipkart and Amazon list Xiaomi and Redmi smartphones at up to 45% off during sale events, with no separate coupon code required — the discount is pre-applied on the product page.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="font-extrabold text-[#1A1A2E]">Xiaomi USA (Global):</span>{" "}
                  <span className="text-[#2C2C40]">
                    For US shoppers, codes like XIAOMIXMAS have delivered up to 30% off on the Xiaomi USA site.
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
                  Xiaomi Coupon Code — Save on Phones, TVs, and Accessories
                </h2>

                <div className="text-gray-600 font-normal leading-relaxed space-y-6">
                  <p>
                    Xiaomi coupon codes work directly on mi.com and through authorized retailers like Flipkart, Amazon, and Croma. Unlike many brands, Xiaomi actually issues real promo codes through its Mi Store app, festive game events, and bank tie-ups — so there are more ways to save here than on most smartphone brands.
                  </p>

                  <p>
                    The catch: most codes are time-limited, product-specific, and issued on a first-come-first-served basis. Grabbing one early matters.
                  </p>

                  <div>
                    <div className="space-y-4 text-slate-700">
                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        Xiaomi Promo Code: What Each Deal Type Saves You
                      </h3>

                      <div className="overflow-x-auto my-8">
                        <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                          <thead>
                            <tr className="bg-[#5B4FBE] text-white">
                              <th className="p-4 font-bold">Deal Type</th>
                              <th className="p-4 font-bold">Platform</th>
                              <th className="p-4 font-bold">Typical Saving</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            <tr>
                              <td className="p-4 font-semibold">Mi App game coupon</td>
                              <td className="p-4">mi.com only</td>
                              <td className="p-4">₹200–₹1,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Bank card instant discount</td>
                              <td className="p-4">mi.com, Flipkart, Amazon</td>
                              <td className="p-4">₹3,000–₹5,000</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Exchange bonus</td>
                              <td className="p-4">mi.com, Flipkart, Croma</td>
                              <td className="p-4">₹2,000–₹12,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Festive sale discount</td>
                              <td className="p-4">Flipkart, Amazon</td>
                              <td className="p-4">Up to 45% off</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">TV-specific code (e.g. XTV1000)</td>
                              <td className="p-4">mi.com</td>
                              <td className="p-4">₹500–₹1,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">US site promo code</td>
                              <td className="p-4">Xiaomi USA</td>
                              <td className="p-4">Up to 30% off</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">New user benefit</td>
                              <td className="p-4">mi.com</td>
                              <td className="p-4">Up to 20% off</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        Best Time to Use a Xiaomi Coupon Code
                      </h3>

                      <p>
                        Xiaomi runs predictable sale windows every year. The strongest discounts land during:
                      </p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>Diwali / Big Billion Days (October–November) — deepest cuts on Redmi and Xiaomi mid-range phones</li>
                        <li>Republic Day Sale (January) — good for older flagship models</li>
                        <li>Summer Sale (May–June) — TVs and accessories discounted most heavily</li>
                        <li>Christmas / Year-End Sale (December) — in-app game coupons most active</li>
                      </ul>

                      <p>
                        Outside these windows, Xiaomi&apos;s bank offers (ICICI, HDFC, SBI) run monthly on mi.com and are worth stacking with any exchange deal you have.
                      </p>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        Xiaomi Coupon Code for Specific Product Categories
                      </h3>

                      <p>
                        Smartphones: Redmi Note series and Xiaomi 14/15 series see the most coupon activity. Bank card discounts of ₹3,000–₹5,000 are common during sale periods.
                      </p>

                      <p>
                        TVs: Xiaomi issues TV-specific coupon codes like XTV1000 (₹1,000 off all TVs except 32-inch models) and TVA500 (for Xiaomi TV A Series) directly through mi.com. These are limited-quantity codes valid for one day only.
                      </p>

                      <p>
                        Accessories and Power Banks: Mi India offers up to 50% off on cases and screen protectors, with accessories starting from ₹49 and power banks from ₹799 during offer periods.
                      </p>

                      <p>
                        Tablets: Xiaomi Pad 6 and Pad 7 see up to 35% off on Flipkart during major sale events, with no separate code needed.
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
                        Do Xiaomi coupon codes work on all products?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Coupon code offers are applicable on select products only, available in limited quantities on a first-come-first-served basis. Always check the eligible product list before trying to apply a code.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Can I combine a Xiaomi coupon with a bank card offer?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        On mi.com, one coupon per order is the rule — but a bank card EMI discount is separate and can be applied alongside a product coupon. On Flipkart and Amazon, exchange bonuses and bank discounts stack with existing sale prices.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        What is the Mi Store app coupon and how do I get one?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        The Xiaomi Super Saver and similar in-app programs issue coupon codes after completing a game or activity within the Mi Store app. Download the app, watch for game notifications during festive periods, and claim your code immediately — quantities are limited.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Are Xiaomi promo codes available for the US market?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes. Xiaomi USA (us.mi.com) accepts promo codes at checkout. Codes circulate on coupon communities and are updated frequently — the best ones typically appear around product launches and holiday sales.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        What if my Xiaomi coupon code doesn&apos;t work?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Check three things: whether the product is in the eligible list, whether the code has expired, and whether you have already used it on a previous order. Codes are case-sensitive, so use the exact format provided.
                      </p>
                    </div>

                  </div>

                  <hr className="my-10 border-gray-200" />

                  <p>
                    Xiaomi&apos;s coupon system rewards users who plan ahead — the best codes come through the Mi app, not third-party sites, and they go fast. Check this page before any major sale window and stack your bank offer on top for the best final price.
                  </p>

                </div>
              </div>

              {/* Sidebar Column */}
              <div className="space-y-10">
                <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
                    Popular Xiaomi Searches
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {["Xiaomi Coupons", "Mi Store App Deals", "Redmi Note Offers", "Xiaomi Smart TVs", "Bank Card Discounts", "Power Bank Sale", "CouponsCrew Home"].map(tag => (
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
                  Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at Xiaomi checkout for instant discounts.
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
                  <span>Continue to Xiaomi</span>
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at Xiaomi checkout for instant discounts.</p>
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
                <span>Continue to Xiaomi</span>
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
