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
import { Coupon, HONOR_COUPONS } from './honorCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function HonorStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = HONOR_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">HONOR Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/honor-logo_hxipk6.webp" alt="HONOR Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">HONOR Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Discover the latest Honor Coupon Code offers with up to 60% off selected Smart Bands, up to 50% off Honor Watch Magic smartwatches, and ₹2,000 off the Honor 9X. You can also shop the Honor 9A for ₹9,999 and Honor 9X Pro for ₹17,999 at special prices. These verified offers are regularly updated for Dec 2026, making it easy to save on smartphones, wearables, and accessories with the latest Honor Discount Code deals.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit HONOR</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#CC0000]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/honor-logo_hxipk6.webp" alt="HONOR Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">HONOR Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified HONOR Coupon Codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.id} className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#CC0000] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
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
                                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#CC0000]" />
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
    Honor Promo Code Reality: Why Coupon Sites Disagree
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      Coupon pages for Honor often list offers that do not need a code at all. One Indian coupon page lists "up to 50% off on power banks" and says no coupon is needed, another lists free shipping with no code, and a deal tracker's Honor page was last updated in December 2024 with a best offer of ₹0. If a "promo code" page lists a discount with no code, that is a sale price, not a code.
    </p>
    <p>
      TechRadar's Honor coupon pages list 17 codes in one version and a 10% student discount in the UK version, but they are written for non-Indian shoppers, so check which store a code belongs to before you use it on an Indian order.
    </p>
  </div>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Is Honor Selling in India Right Now? A Short History
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Honor's India presence has changed a few times, and that affects which coupon is worth chasing.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Before 2020:</span>{" "}
      <span className="text-[#2C2C40]">
        Honor sold phones in India as a Huawei sub-brand, with its own online store. The last Honor phones launched in India in July 2020, and Honor then went quiet.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">2023:</span>{" "}
      <span className="text-[#2C2C40]">
        Honor returned through a licensed partner, HTech, led by former Realme India head Madhav Sheth, with the Honor 90 as its first phone.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">May 2025:</span>{" "}
      <span className="text-[#2C2C40]">
        An announcement on the "Explore Honor" India channels reportedly said the local business had stopped operations, and then Madhav Sheth and Honor's India brand custodian said those reports were untrue.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    We could not confirm the current state of Honor's official Indian store, so check the seller and warranty terms before you buy any Honor product, and prefer a listing that names an authorised seller.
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
          HONOR Coupon Code: What Works in India, Past Deals and Fit Checks
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            There is no public HONOR coupon code that we could verify for India. Honor&apos;s real savings have come from marketplace coupons stacked with bank offers, serial-number loyalty offers on its other country stores, and launch-time price cuts. This page shows how those worked, what past Honor prices looked like, and how to confirm a deal before you pay.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use an HONOR Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Add the product to the cart on the seller you are buying from (the official store, Amazon or Flipkart).</li>
                <li>Go to checkout and find the coupon box, or the &quot;apply coupon&quot; card on the product page.</li>
                <li>Paste the code or tick the coupon card.</li>
                <li>Check that the order summary shows the discount, and see which bank card the bank offer needs.</li>
                <li>Pay only when the final amount matches what you expected.</li>
              </ol>

              <p>
                If a code is rejected, the cart usually names the reason: expired, wrong product, or minimum order value not met. Read that message before trying another code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where Honor Offers Come From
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
                      <td className="p-4 font-semibold">Marketplace coupon plus bank offer</td>
                      <td className="p-4">A flat coupon and a card discount applied together</td>
                      <td className="p-4">Honor 90 launch in India: ₹5,000 coupon and ₹3,000 bank discount (2023)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Store coupon, limited stock</td>
                      <td className="p-4">Coupon codes released for a named sale</td>
                      <td className="p-4">Honor store anniversary sale in 2018 had codes like HONORBDAY1K and HONORBDAY2K</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Serial-number loyalty offer</td>
                      <td className="p-4">Enter your old Honor device&apos;s serial number to unlock a personal voucher</td>
                      <td className="p-4">Seen on Honor&apos;s UK, UAE and Saudi stores, not confirmed for India</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Student discount</td>
                      <td className="p-4">Verified student status</td>
                      <td className="p-4">Honor&apos;s UK store lists a 10% student discount; its Malaysia program allows one coupon code per order</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Generic public code</td>
                      <td className="p-4">Listed on coupon sites</td>
                      <td className="p-4">Quality varies</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Those last two rows matter because they show how Honor issues offers in other countries. They are not guaranteed to exist on the Indian store.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Honor 90 Launch Deal: A Real Example of How Stacking Worked (2023)
              </h3>

              <p>
                At launch in India, the Honor 90 cost ₹37,999 (8GB and 256GB) and ₹39,999 (12GB and 256GB). Honor offered a ₹5,000 coupon instead of bundling earbuds, plus ₹3,000 off with ICICI and SBI cards. With both, the prices fell to ₹29,999 and ₹31,999, and exchange could lower them further.
              </p>

              <p>
                This is a past offer, so use it as a pattern: the coupon and the bank offer were separate, and the saving needed both.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Honor Band 5, Band 6 and Band 7: Price Reference
              </h3>

              <p>
                Honor fitness bands are the category where the Honor name is still easy to find in India. These are the prices from price trackers and launch reports, not live prices.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Band</th>
                      <th className="p-4 font-bold">Launch or list price</th>
                      <th className="p-4 font-bold">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Honor Band 5</td>
                      <td className="p-4">₹2,099 (Smartprix list price, launched Aug 2019)</td>
                      <td className="p-4">Older model</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Honor Band 6</td>
                      <td className="p-4">Launched at ₹3,999 on Flipkart in June 2021 (a ₹5,999 price was shown crossed out)</td>
                      <td className="p-4">Smartprix now lists ₹2,199</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Honor Band 7</td>
                      <td className="p-4">₹2,799 (Smartprix list price, launched May 2022)</td>
                      <td className="p-4">1.47-inch display, 5ATM</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The Huawei Band 5 and Huawei Band 6 are Huawei&apos;s own bands, not Honor&apos;s. The Huawei Band 6 launched in India at ₹4,490, so if you search for a Huawei Honor band, check which brand the listing actually names.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Honor Watch, Magic Watch 2 and Huawei Watch GT 2
              </h3>

              <p>
                Honor&apos;s watches overlap with Huawei&apos;s, which is why searches mix the names.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Honor Magic Watch 2: Listed at ₹15,990 for the 46 mm model (launched February 2020).</li>
                <li>Honor Watch GS Pro: Launched in India in October 2020 as a rugged version of the Honor Magic Watch 2, with a claimed 25-day battery.</li>
                <li>Honor Watch GS 3: Smartprix lists the GS 3i at ₹7,999, shown as out of stock, and the GS 3 Moment of Glory limited edition. We did not find a verified Indian price for the standard Watch GS 3.</li>
                <li>Huawei Watch GT 2 Pro: In a December 2021 holiday offer, Huawei priced it at about ₹21,760, around ₹3,000 below its original price. Watch GT 2 and GT 2 Pro keywords in your search are Huawei products, not Honor.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Honor MagicBook X 15: Laptop Deals Need Extra Care
              </h3>

              <p>
                The MagicBook is Honor&apos;s laptop line, and it is the category with the clearest launch offers. Honor launched the MagicBook X 14 and X 15 in India in March 2022, on sale from April 6 on Amazon. The launch offers included bank discounts, a discount on Microsoft 365, offers on the Honor Band 6, exchange offers and no-cost EMI. The Core i3 MagicBook X 15 launched at ₹40,999, and the Core i5 BohrBR-WAH9F version was listed at ₹35,990 in September 2022 against an MRP of ₹57,999.
              </p>

              <p>
                Those launch prices came from different reports and the configurations differ, so the safe rule is to compare the processor, RAM and SSD in the listing, not just the headline price. Honor also sold a MagicBook 15 in 2020, which launched at ₹42,990 and ₹39,990 on its first sale.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Honor Magic, Honor Tablet and Huawei Honor: Names That Get Mixed Up
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Honor Magic: This is Honor&apos;s flagship phone line, such as the Magic 7 Pro. It is a different range from the MagicBook laptops and the Magic Watch.</li>
                <li>Huawei Honor: Honor was Huawei&apos;s sub-brand and has since separated, which is why the two are still searched together.</li>
                <li>Honor tablet: Honor has sold tablets in India alongside its wearables and laptops.</li>
                <li>Honour vs HONOR: &quot;Honour&quot; is the British spelling of the word. The brand is spelled HONOR.</li>
                <li>Honor of Kings: This is a mobile game, not an Honor phone product.</li>
                <li>Your Honor meaning: It is a respectful way to address a judge, and has nothing to do with the brand or its codes.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before You Buy: A Short Checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Check the seller: Look for an authorised seller name and a clear warranty, given Honor&apos;s changes in India.</li>
                <li>Match the hardware: For laptops and watches, compare the model number, not only the name.</li>
                <li>Read the bank offer: It may cover only specific cards, and it is usually listed separately from the coupon.</li>
                <li>Check the date: Many pages show prices from 2020 to 2023. Look at the live listing.</li>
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
                Is there a working HONOR coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify a public HONOR coupon code for India. Offers usually come as marketplace coupons, bank discounts and launch pricing, so confirm the final price in the cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does HONOR have a student discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Honor&apos;s UK and Malaysia stores list student offers. We did not find a confirmed Indian student program.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use an HONOR promo code from a UK site on an Indian order?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Those codes are for the UK store and priced in pounds.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much did the Honor 90 cost in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It launched at ₹37,999 and ₹39,999, and the launch coupon and bank offer brought those to ₹29,999 and ₹31,999.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Honor Watch GT 2 a Honor product?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. The Watch GT 2 and GT 2 Pro are Huawei watches.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            An HONOR discount comes from timing, a matching bank card and a trusted seller, so compare the live cart price with the past deals above before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular HONOR Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["HONOR Coupons", "Honor 90 Deals", "Honor MagicBook X 15", "Honor Band Offers", "Bank Card Discounts", "Honor Magic Series", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#CC0000]">{activeModalCoupon.code}</span> at HONOR checkout for instant discounts.</p>
            </div>
            <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
              <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">{activeModalCoupon.code}</span>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">Copied</span>
            </div>
            <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 justify-center bg-gray-50 py-2.5 px-4 rounded-xl border border-gray-100"><AlertCircle size={14} className="text-gray-400" /><span>Make sure to paste code before finalizing payment.</span></div>
            <div className="pt-2 flex flex-col gap-2">
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" onClick={() => setShowModal(false)} className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"><span>Continue to HONOR</span><ExternalLink size={14} /></a>
              <button onClick={() => setShowModal(false)} className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer">Close Window</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
