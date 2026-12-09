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
import { Coupon, POCO_COUPONS } from './pocoCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.poco.net/in/';

export default function PocoStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = POCO_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">POCO Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/poco-logo_kp1r6i.webp" alt="POCO Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">POCO Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Upgrade your tech for less with a POCO Coupon Code and unlock huge savings in Dec 2026. Verified offers include up to 87% off the POCO Nirvana Ivy, 86% off the Storm Call 3 smartwatch, and 82% off the Nirvana Ion ANC earbuds. Looking for a discount code? You'll also find deals on Airdopes earbuds, Rockerz neckbands, Bluetooth speakers, soundbars, power banks, and smartwatches, with prices starting from ₹799 through regularly updated promotions.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit POCO</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/poco-logo_kp1r6i.webp" alt="POCO Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">POCO Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified POCO Coupon Codes & offers.</p>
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
                How POCO Discounts Work on Flipkart
              </h3>

              <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside">
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Open the POCO phone listing on Flipkart.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Look for the "Claim Coupon" option on the product page — click to apply it before adding to cart.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    At checkout, select your bank card (ICICI, HDFC, SBI, or Axis) for an additional instant discount.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    If you have an old phone, add an exchange to get a further deduction before payment.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Flipkart Plus and Black members get early access to sale prices 24 hours before the general public.
                  </span>
                </li>
              </ol>

              <p className="mt-4 pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
                <span className="font-extrabold text-[#1A1A2E]">What competitors don't tell you:</span> There is no promo code box to type into on Flipkart for POCO phones. The coupon is a card you claim from the product page itself. If you skip this step, you pay more.
              </p>
            </div>

            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
              <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
                POCO Discount Code by Product Series
              </h3>

              <div className="space-y-4 text-xs font-semibold text-[#2C2C40]">
                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-1">
                    POCO X8 Series (Flagship Range):
                  </p>
                  <p className="leading-relaxed">
                    During Flipkart's Big Billion Days 2026, the POCO X8 Pro (256GB) dropped from ₹45,999 to ₹35,999, with an additional ₹1,750 off for bank card users. The POCO X8 Pro Max (512GB) went from ₹52,999 to ₹46,999 during the same event. The X8 Pro Iron Man Edition was listed at ₹39,999 with a further ₹2,000 bank offer — a combined discount of over ₹11,000 from MRP.
                  </p>
                </div>

                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-1">
                    POCO X7 Series (Mid-Range):
                  </p>
                  <p className="leading-relaxed">
                    The POCO X7 Pro launched at ₹27,999 and within weeks was available at ₹23,999 with a ₹4,000 flat cut, plus ₹2,000 more for ICICI and SBI cardholders. The POCO X7 5G dropped to under ₹15,000 during Flipkart's Freedom Sale — from a launch price of ₹19,999.
                  </p>
                </div>

                <div>
                  <p className="font-extrabold text-[#1A1A2E] mb-1">
                    POCO M and C Series (Budget):
                  </p>
                  <p className="leading-relaxed">
                    POCO M6 Pro 5G has seen discounts of up to ₹3,500 on the 8GB variant. The POCO C61 (4GB+64GB) dropped from ₹7,499 to ₹6,499. These models see the fastest and deepest price cuts because POCO refreshes them more frequently.
                  </p>
                </div>
              </div>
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
                  POCO Coupon Code — Flipkart Deals, Bank Offers, and Real Sale Prices
                </h2>

                <div className="text-gray-600 font-normal leading-relaxed space-y-6">
                  <p>
                    POCO coupon codes in India work differently from other brands. Because POCO phones sell exclusively on Flipkart in India, the discount system lives inside Flipkart — not on mi.com and not through typed promo codes on a brand website. Savings come from three sources: Flipkart&apos;s pre-applied sale price, Flipkart&apos;s claimable coupon cards, and bank card instant discounts that stack on top.
                  </p>

                  <div>
                    <div className="space-y-4 text-slate-700">
                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        POCO Discount Code Reality: What Actually Saves You Money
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
                              <td className="p-4 font-semibold">Flipkart sale price (pre-applied)</td>
                              <td className="p-4">Flipkart only</td>
                              <td className="p-4">₹500–₹6,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Claimable coupon card (product page)</td>
                              <td className="p-4">Flipkart only</td>
                              <td className="p-4">₹500–₹2,000</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Bank card instant discount (ICICI/HDFC/SBI/Axis)</td>
                              <td className="p-4">Flipkart</td>
                              <td className="p-4">10% or ₹1,750–₹3,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Exchange bonus</td>
                              <td className="p-4">Flipkart</td>
                              <td className="p-4">Up to ₹24,950</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Flipkart Plus / Black early access</td>
                              <td className="p-4">Flipkart</td>
                              <td className="p-4">Same price, 1 day earlier</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        The POCO Promo Code from Flipkart Plus — Early Access Is the Real Advantage
                      </h3>

                      <p>
                        Flipkart Plus and Black members get exclusive early access to POCO sale prices. During Big Billion Days 2025, early access opened on September 22 while the general sale started September 23. For high-demand models like the POCO X8 Pro, early access matters because popular color and storage variants sell out before the general window opens. If you shop POCO phones regularly, Flipkart Plus membership (earned via SuperCoins, not a paid subscription) is the closest thing to a standing POCO discount code.
                      </p>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        Best Times to Find POCO Deals
                      </h3>

                      <div className="overflow-x-auto my-8">
                        <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                          <thead>
                            <tr className="bg-[#5B4FBE] text-white">
                              <th className="p-4 font-bold">Sale Event</th>
                              <th className="p-4 font-bold">When</th>
                              <th className="p-4 font-bold">Best For</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            <tr>
                              <td className="p-4 font-semibold">Republic Day / Big Saving Days</td>
                              <td className="p-4">January</td>
                              <td className="p-4">X series mid-range</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Valentine&apos;s Week Sale</td>
                              <td className="p-4">February</td>
                              <td className="p-4">Bank card discounts deepest</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Summer Sale</td>
                              <td className="p-4">May</td>
                              <td className="p-4">C and M series heaviest cuts</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Independence Day / Freedom Sale</td>
                              <td className="p-4">August</td>
                              <td className="p-4">X7 and older flagships</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Big Billion Days</td>
                              <td className="p-4">September–October</td>
                              <td className="p-4">Steepest discounts across all series</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Year-End Sale</td>
                              <td className="p-4">December</td>
                              <td className="p-4">New model launch-adjacent prices</td>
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
                        Is there a POCO coupon code I can type at checkout?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Not on Flipkart. POCO&apos;s India discounts are applied as Flipkart claimable coupons (a button on the product page) or as automatic bank card discounts at payment. There is no text field to enter a brand-issued promo code on Flipkart.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Do POCO phones sell on Amazon India?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Most POCO models are Flipkart-exclusive in India. A small number of older or accessory-tier models appear on Amazon, but the flagship X and F series launch and sell primarily on Flipkart. Check Flipkart first for any active POCO deal.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Can I stack a bank offer and an exchange offer on the same POCO purchase?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes. On Flipkart, you can combine the sale price, a claimable coupon card, a bank card instant discount, and an exchange bonus in a single order. These are four separate discount layers that all apply before final payment.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        When does POCO offer the biggest discount on the X series?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        The deepest X-series discounts appear during Big Billion Days (September–October) and Republic Day sales (January). Within a sale event, the discount is highest in the first 48 hours before stock in popular variants runs down.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Does POCO run any bank-specific offers outside of Flipkart sale events?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes. Launch-day offers on new POCO models typically include an instant ₹2,000 discount for ICICI, SBI, or HDFC cardholders — available from day one, not just during sales. Check the product listing on Flipkart at launch to confirm which banks are participating.
                      </p>
                    </div>

                  </div>

                  <hr className="my-10 border-gray-200" />

                  <p>
                    POCO&apos;s pricing strategy is built around Flipkart sale events — the brand announces discounts officially before each major Flipkart sale, so you can plan purchases around those windows rather than waiting for a code to surface on a coupon site.
                  </p>

                </div>
              </div>

              {/* Sidebar Column */}
              <div className="space-y-10">
                <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
                    Popular POCO Searches
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {["POCO Coupons", "Flipkart POCO Deals", "POCO X Series Offers", "Bank Card Discounts", "Exchange Bonus", "Flipkart Plus Early Access", "CouponsCrew Home"].map(tag => (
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
                  Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at POCO checkout for instant discounts.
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
                  <span>Continue to POCO</span>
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at POCO checkout for instant discounts.</p>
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
                <span>Continue to POCO</span>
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
