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
import { Coupon, HUAWEI_COUPONS } from './huaweiCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function HuaweiStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = HUAWEI_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Huawei Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/huwaie_fsyjrb.webp" alt="Huawei Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Huawei Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Use a Huawei coupon code to unlock verified savings this Dec 2026, including RM 1,100 off the Huawei Pura 70 Pro and an extra 10% off selected products, including the WATCH 6, FreeBuds Neo, GT Runner 2, and FreeArc. You can also shop Huawei smartwatches from RM 599 or grab the FreeClip from RM 899. Looking for a Huawei discount code? We regularly update and verify the latest offers to help you save on smartphones, laptops, wearables, and accessories.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Huawei</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#CF0A2C]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/huwaie_fsyjrb.webp" alt="Huawei Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Huawei Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Huawei Coupon Codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.id} className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#CF0A2C] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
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
                              View Details {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          )}
                          {isExpanded && coupon.points && (
                            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 border-t border-dashed border-slate-200 pt-4">
                              {coupon.points.map((point, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#CF0A2C]" />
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
    Why Huawei Left the Indian Phone Market
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Huawei's phones stopped coming to India after US sanctions cut its access to Google's Android services, which made new Huawei smartphones far less useful outside China. Honor, once Huawei's sub-brand, was sold off in 2020 and now operates separately. That history is why a search for a Huawei phone, mobile or smartphone in India mostly returns old stock, imports and price-tracker pages.
  </p>

  <p className="text-xs font-extrabold text-[#1A1A2E] mb-3">
    If you are looking at old stock, check:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Seller and warranty:</span>{" "}
      <span className="text-[#2C2C40]">
        Is there an Indian service route? Reports note limited after-sales clarity for imported Huawei products.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Google services:</span>{" "}
      <span className="text-[#2C2C40]">
        Newer Huawei phones ship without them, so confirm app support before buying.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Model name:</span>{" "}
      <span className="text-[#2C2C40]">
        Many listings use global model names for products not sold in India.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Huawei MateBook, MatePad Pro and Huawei Laptops
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Huawei laptops and tablets reach India in smaller numbers than its wearables.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Huawei MateBook X Pro:</span>{" "}
      <span className="text-[#2C2C40]">
        The 2024 model (Core Ultra 9, 32GB, 2TB) appears on Indian price trackers. We could not confirm an official India sale price or stock status, so check the listing and seller.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Huawei MatePad Pro:</span>{" "}
      <span className="text-[#2C2C40]">
        Sold in other markets. For India, the confirmed tablet launches are the MatePad SE 11 and the MatePad 11.5 above.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Huawei tab buyers:</span>{" "}
      <span className="text-[#2C2C40]">
        The MatePad SE 11 (₹25,999) is priced against the 11.5 with keyboard (₹45,999), so compare what is in the box before choosing.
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
          Huawei Coupon Code: What You Can Actually Buy and Save in India
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            There is no Huawei coupon code we could verify for India. Huawei&apos;s official promo codes are country-specific, and in India the brand sells through a distributor, mainly on Flipkart, with earbuds, bands, watches and tablets but no smartphones. This page shows what Huawei sells in India today, how its official voucher terms work, and how to check a deal before paying.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use a Huawei Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Add the product to your cart on the store you are buying from (for India, that is usually Flipkart).</li>
                <li>Open the cart or checkout and find the coupon or offer section.</li>
                <li>Apply the code, or select the coupon card shown for that product.</li>
                <li>Check that the order summary shows the saving, and note which bank cards the bank offer needs.</li>
                <li>Pay only when the final amount looks right.</li>
              </ol>

              <p>
                A Huawei discount code is almost always tied to one country&apos;s store, a date window and a minimum order. If it fails, read the error before trying another code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                What Huawei Sells in India Right Now (2026)
              </h3>

              <p>
                Huawei has not launched smartphones in India since 2020, but it sells other devices through third-party distributors. Reports name Mumbai-based RTC Group as the distribution licence holder, importing products from China and selling them through e-commerce channels, and note that after-sales clarity is limited.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">India price</th>
                      <th className="p-4 font-bold">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Huawei FreeBuds SE 4</td>
                      <td className="p-4">₹4,799</td>
                      <td className="p-4">Listed June 2026</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei FreeBuds 7i</td>
                      <td className="p-4">₹8,799</td>
                      <td className="p-4">Listed June 2026</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Huawei FreeClip 2</td>
                      <td className="p-4">₹17,999</td>
                      <td className="p-4">Listed March 2026</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei Band 11 series</td>
                      <td className="p-4">From ₹3,999</td>
                      <td className="p-4">Launched in India July 2026</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Huawei MatePad SE 11</td>
                      <td className="p-4">₹25,999</td>
                      <td className="p-4">Flipkart, from 7 August 2026</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei MatePad 11.5 PaperMatte Edition (with keyboard)</td>
                      <td className="p-4">₹45,999</td>
                      <td className="p-4">Flipkart, from 7 August 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Prices are tracker and launch-report prices from mid-2026, so check the live listing. Huawei also launched the Watch D2 in India at under ₹35,000, with blood pressure and ECG monitoring.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Huawei Promo Code Reality: Official Codes Belong to Other Countries
              </h3>

              <p>
                A Huawei promo code listed on a coupon site is usually for another country&apos;s store. Examples from official and tracker pages:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Source</th>
                      <th className="p-4 font-bold">What it shows</th>
                      <th className="p-4 font-bold">Works in India?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Huawei South Africa store terms</td>
                      <td className="p-4">Code A10JULY gave 10% off for orders above 299, 1 to 31 July 2025, flash-sale items excluded</td>
                      <td className="p-4">No, South Africa only</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei&apos;s Spanish-language store campaign terms</td>
                      <td className="p-4">Only one coupon or discount code per order, not combinable with other store discounts, not returned after a refund</td>
                      <td className="p-4">No, not an India store</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">DesiDime Huawei page</td>
                      <td className="p-4">Lists offers in Malaysian ringgit</td>
                      <td className="p-4">No</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">UK coupon pages</td>
                      <td className="p-4">A 10% code and a £50 headline</td>
                      <td className="p-4">No, UK</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The useful lesson is how Huawei words its terms: a date window, a minimum order amount, exclusions for flash-sale items, one code per order, and no code refund on returns. Read those lines on any code you find. If a page lists a code with no store, no date and no terms, treat it as unverified.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Huawei Phone Models People Search For
              </h3>

              <p>
                These names appear often in searches. This is what we could and could not source for India.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model</th>
                      <th className="p-4 font-bold">What we found</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Huawei P30 Pro</td>
                      <td className="p-4">Sold in India; Huawei ran offers on it in early 2020</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei Mate 20 Pro</td>
                      <td className="p-4">Described as the first Mate series phone in India</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Huawei P20 Lite</td>
                      <td className="p-4">Older mid-range phone; we found no current official Indian price</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei P50 Pro, P60 Pro, Mate 40 Pro</td>
                      <td className="p-4">No sourced India launch; Huawei has avoided Indian phone launches since 2020</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Huawei Mate X3 (folding phone)</td>
                      <td className="p-4">Global model; no India launch found</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Huawei Mate X6</td>
                      <td className="p-4">A price tracker states it launched globally but is not yet released in India</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Huawei Nova series</td>
                      <td className="p-4">We found no Indian launch for current Nova models</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                If you want a Huawei folding phone in India, today that means an imported unit, so weigh warranty and network support carefully.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Huawei Watch, Band and FreeBuds: Where Deals Are Likeliest
              </h3>

              <p>
                Wearables and earbuds are where Huawei is most active in India, so they are where a real offer is likeliest to appear. The Huawei Watch GT 6 and Watch D2 are examples of watches sold through the same channel, and the FreeBuds 7i and FreeBuds SE 4 launched on Flipkart in June 2026.
              </p>

              <p>
                For earlier reference, in a December 2021 holiday offer Huawei priced the Watch GT 2 Pro at about ₹21,760, around ₹3,000 below its original price, and the Band 6 at ₹3,490. That is a past offer, not a current price.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before You Buy: A Short Checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Check the store: A code from a UK, Spanish-language or South African page will not work on an Indian order.</li>
                <li>Check the seller: Prefer a named seller and keep the invoice.</li>
                <li>Check the model: Names like P50 Pro or Mate 40 Pro are not official Indian launches.</li>
                <li>Check the date: Many pages show prices from 2019 to 2021.</li>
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
                Is there a working Huawei coupon code for India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one. Offers usually come as sale prices, bank discounts and coupon cards on the seller&apos;s page, so confirm the final price in the cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Huawei sell phones in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Not new ones. Huawei has not launched smartphones in India since 2020, and its current Indian range is earbuds, bands, watches and tablets.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where does Huawei sell in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The recent launches, such as the MatePad SE 11 and MatePad 11.5, were exclusive to Flipkart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use a Huawei coupon from a UK or South African site in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Official Huawei vouchers are tied to a specific country&apos;s store and dates.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much are Huawei FreeBuds in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Price trackers list the FreeBuds SE 4 at ₹4,799 and the FreeBuds 7i at ₹8,799 (June 2026), so compare those with the live listing.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            A Huawei coupon code only helps when it matches your country, your store and your date, so check the cart, the seller and the warranty before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Huawei Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Huawei Coupons", "Huawei FreeBuds", "Huawei MatePad", "Huawei Watch Deals", "Flipkart Huawei Offers", "Huawei Band 11", "CouponsCrew Home"].map(tag => (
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
            <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500"><Check size={28} className="stroke-[3]" /></div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#CF0A2C]">{activeModalCoupon.code}</span> at Huawei checkout for instant discounts.</p>
            </div>
            <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
              <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">{activeModalCoupon.code}</span>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">Copied</span>
            </div>
            <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 justify-center bg-gray-50 py-2.5 px-4 rounded-xl border border-gray-100"><AlertCircle size={14} className="text-gray-400" /><span>Make sure to paste code before finalizing payment.</span></div>
            <div className="pt-2 flex flex-col gap-2">
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" onClick={() => setShowModal(false)} className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"><span>Continue to Huawei</span><ExternalLink size={14} /></a>
              <button onClick={() => setShowModal(false)} className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer">Close Window</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
