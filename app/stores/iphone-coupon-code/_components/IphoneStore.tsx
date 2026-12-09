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
import { Coupon, IPHONE_COUPONS } from './iphoneCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.apple.com/in/';

export default function IphoneStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = IPHONE_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">iPhone Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564640/apple-logo_wxtsih.webp" alt="iPhone Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">iPhone Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Upgrade your tech for less with a iPhone Coupon Code and unlock huge savings in Dec 2026. Verified offers include up to 87% off the iPhone Nirvana Ivy, 86% off the Storm Call 3 smartwatch, and 82% off the Nirvana Ion ANC earbuds. Looking for a discount code? You'll also find deals on Airdopes earbuds, Rockerz neckbands, Bluetooth speakers, soundbars, power banks, and smartwatches, with prices starting from ₹799 through regularly updated promotions.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit iPhone</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796564640/apple-logo_wxtsih.webp" alt="iPhone Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
            </a>
          </div>
        </div>
      </section>

      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><Tag size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">4+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div></div>
          </div>
          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#FFF2ED] text-[#FF5722] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to ?10,000</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">iPhone Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified iPhone Coupon Codes & offers.</p>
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
                How to Use an iPhone Coupon Code
              </h3>

              <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside">
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Pick your retailer — Flipkart, Amazon, Croma, or Reliance Digital for India; eBay or Best Buy for the US.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Copy the coupon code from this page before clicking through.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Add the iPhone to your cart and proceed to checkout.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Paste the code in the promo/coupon field and click Apply.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Stack your savings — add an eligible bank card for instant discount on top.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Check the final price after exchange value, bank cashback, and coupon are applied — that is your real cost.
                  </span>
                </li>
              </ol>

              <p className="mt-4 pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
                <span className="font-extrabold text-[#1A1A2E]">Pro tip:</span> The advertised "up to X% off" rarely equals your actual saving. Always check the breakdown: sale price − bank discount − exchange bonus = what you actually pay.
              </p>
            </div>

            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
              <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
                Where to Find the Best iPhone Discount Codes Right Now
              </h3>

              <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
                Apple does not publish sitewide iPhone promo codes. What actually works:
              </p>

              <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Flipkart runs iPhone deals during Big Billion Days (October), Republic Day Sale (January), GOAT Sale (July), and Diwali Sale. Flipkart Axis Bank Credit Card holders get instant discounts of ₹5,000–₹8,000 on eligible iPhones.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Amazon India stacks SBI and HDFC card discounts with existing sale prices. During Amazon Great Indian Festival, the effective discount — sale price plus bank offer — can reach 18–22% on older iPhone models.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Croma runs its "Everything Apple" sale multiple times a year and is the only major Indian retailer that combines a site coupon discount, exchange bonus, and bank cashback in a single checkout. The Croma Everything Apple sale has offered iPhones for as low as ₹48,742 after stacking a coupon discount, exchange bonus, and bank cashback.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    Reliance Digital frequently undercuts Amazon and Flipkart on select models, particularly on launch-week pricing for new iPhones.
                  </span>
                </li>
                <li className="leading-relaxed">
                  <span className="text-[#2C2C40]">
                    eBay (US) is the most reliable source of active iPhone promo codes globally. Codes like "VIPJUNETAKE8" and "SUNSHINE20" have brought refurbished iPhone prices down significantly — dropping a refurbished iPhone 17 to $615 and a refurbished iPhone 13 128GB to $193.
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
                  iPhone Coupon Code — Save Big on Every iPhone Model
                </h2>

                <div className="text-gray-600 font-normal leading-relaxed space-y-6">
                  <p>
                    The best iPhone coupon codes and discount deals come from authorized retailers like Flipkart, Amazon, Croma, and Reliance Digital in India — and from eBay, Best Buy, and carrier trade-in offers in the US. Apple.com itself rarely runs sitewide promo codes, so the real savings hide inside bank card discounts, exchange bonuses, and seasonal sale events.
                  </p>

                  <p>
                    Knowing where to look — and when — is the difference between paying full price and saving ₹10,000 or more on the same phone.
                  </p>

                  <div>
                    <div className="space-y-4 text-slate-700">
                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        iPhone Promo Code: What Types of Deals Actually Exist
                      </h3>

                      <p>
                        Not all iPhone discounts work the same way. Here is what you will actually find:
                      </p>

                      <div className="overflow-x-auto my-8">
                        <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                          <thead>
                            <tr className="bg-[#5B4FBE] text-white">
                              <th className="p-4 font-bold">Deal Type</th>
                              <th className="p-4 font-bold">Where It Works</th>
                              <th className="p-4 font-bold">Typical Saving</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            <tr>
                              <td className="p-4 font-semibold">Bank card instant discount</td>
                              <td className="p-4">Flipkart, Amazon, Croma</td>
                              <td className="p-4">₹3,000–₹8,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Exchange bonus</td>
                              <td className="p-4">Flipkart, Croma, Reliance</td>
                              <td className="p-4">₹5,000–₹32,000</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Site coupon code</td>
                              <td className="p-4">Croma, eBay</td>
                              <td className="p-4">₹1,000–₹3,000</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Carrier trade-in (US)</td>
                              <td className="p-4">Verizon, T-Mobile, AT&amp;T</td>
                              <td className="p-4">$200–$830</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">Refurbished promo code</td>
                              <td className="p-4">eBay (US)</td>
                              <td className="p-4">10–20% off</td>
                            </tr>
                            <tr className="bg-gray-50/50">
                              <td className="p-4 font-semibold">Student discount</td>
                              <td className="p-4">Apple Education Store</td>
                              <td className="p-4">Up to 20% off</td>
                            </tr>
                            <tr>
                              <td className="p-4 font-semibold">AppleCare discount</td>
                              <td className="p-4">Flipkart, Amazon</td>
                              <td className="p-4">Flat 15% off</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        Best Time to Buy iPhone With a Coupon or Promo Code
                      </h3>

                      <p>
                        Timing matters more than the code itself. In India, the best stacking windows are Amazon Great Indian Festival, Flipkart Big Billion Days, and Diwali (October–November), where combining no-cost EMI, HDFC/ICICI/Axis instant card discount, and cashback can deliver an effective saving of 18–22%.
                      </p>

                      <p>
                        For the US market, Black Friday and carrier promotion windows (typically when a new iPhone launches in September) deliver the strongest trade-in values.
                      </p>

                      <p>
                        Outside of sale events, Croma and Reliance Digital quietly run limited-period coupon offers — worth checking every 2–3 weeks even without a major sale event.
                      </p>

                      <hr className="my-6 border-slate-200" />

                      <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                        iPhone Discount Code for Students and Special Groups
                      </h3>

                      <p>
                        Apple runs a verified education pricing program globally.
                      </p>

                      <ul className="list-disc pl-6 space-y-2">
                        <li>Students and teachers get up to 20% off iPhones through Apple&apos;s Education Store with a valid institution email.</li>
                        <li>Military and veterans (US) receive 10% off after verification through ID.me at Apple.com.</li>
                        <li>The Apple Card gives up to 3% Daily Cash back on every Apple.com purchase — the highest consistent cashback rate available for direct Apple transactions.</li>
                      </ul>

                      <p>
                        These discounts stack with seasonal pricing on select configurations, though Apple restricts combining education pricing with other active promotions at checkout.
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
                        Does Apple give coupon codes for iPhone directly?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Apple maintains a stable pricing approach, and large-scale discounts or general markdown coupon codes are not usually offered on Apple.com. Real iPhone promo codes come from authorized retailers — Flipkart, Amazon, Croma, and eBay — not from Apple&apos;s own site.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Can I stack an iPhone coupon code with a bank offer?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes, on most Indian platforms you can. Croma, Flipkart, and Amazon all allow a site coupon discount plus an eligible bank card instant discount in the same transaction. Exchange value is added on top of that — giving you three layers of saving at checkout.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Are refurbished iPhone promo codes safe to use?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes, if you are buying from certified sources. eBay Refurbished (US) includes a one-year Allstate warranty and 30-day free returns on certified iPhone listings. In India, Cashify and Apple-certified refurbishers offer similar buyer protection.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        Why is iPhone cheaper in the US than in India?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        India&apos;s 18% GST and approximately 20% import duty push Apple prices 25–40% above US MSRP. Even after using the best Indian coupon codes, a US purchase (with applicable state tax) is often still cheaper — though international warranty coverage has restrictions.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
                      <h3 className="font-black text-black text-base">
                        What should I check before applying an iPhone promo code?
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Check: minimum cart value, eligible models (not all codes work on the latest Pro models), expiry date, and whether your bank card qualifies for the instant discount on the same order.
                      </p>
                    </div>

                  </div>

                  <hr className="my-10 border-gray-200" />

                  <p>
                    The best iPhone deal is rarely one thing — it is a retailer sale price, a coupon code, a bank card discount, and an exchange value working together. Check this page before every major sale window for verified codes that actually apply at checkout.
                  </p>

                </div>
              </div>

              {/* Sidebar Column */}
              <div className="space-y-10">
                <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
                  <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
                    Popular iPhone Searches
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {["iPhone Coupons", "Bank Card Discounts", "Exchange Bonus", "Apple Student Discount", "Big Billion Days", "Refurbished iPhone", "CouponsCrew Home"].map(tag => (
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
                  Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at iPhone checkout for instant discounts.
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
                  <span>Continue to iPhone</span>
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at iPhone checkout for instant discounts.</p>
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
                <span>Continue to iPhone</span>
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
