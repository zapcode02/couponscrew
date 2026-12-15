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
import { Coupon, ASUS_COUPONS } from './asusCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function AsusStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = ASUS_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">ASUS Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/asus-logo_rcvvzt.webp" alt="ASUS Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">ASUS Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                  
                  Unlock bigger savings with the latest ASUS Coupon Code, including up to 20% off sitewide, 20% off the TUF Gaming A16, and 10% off selected ASUS products. You can also save 18% on the ROG Zephyrus G16 (2026) and enjoy discounts on gaming laptops, ROG phones, and accessories. Looking for an ASUS Discount Code? These verified offers are regularly updated for Dec 2026, helping you save on premium gaming devices and everyday ASUS tech.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit ASUS</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#00539B]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097103/asus-logo_rcvvzt.webp" alt="ASUS Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">ASUS Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified ASUS Coupon Codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.id} className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#00539B] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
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
                                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#00539B]" />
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
    ASUS Vivobook 14 and Vivobook 15: What the 2026 Models Offer
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    <p>
      ASUS launched the Vivobook 14 (X1404MA) and Vivobook 15 (X1504MA) in India in July 2026. They run up to an Intel Core 7 350 processor with an NPU rated up to 17 TOPS. The Vivobook 15 has a 15-inch Full HD IPS display and the Vivobook 14 a 14-inch Full HD panel, with 250 nits brightness, TÜV Rheinland eye-comfort certification and MIL-STD-810H durability.
    </p>
    <p>
      We could not capture a verified launch price for these two, so check the live listing. For context, an earlier Vivobook 14 and Vivobook 15 range was announced in India from ₹42,990.
    </p>
  </div>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    ASUS Zenbook, Zenbook 14 OLED and Zenbook Duo
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      The Zenbook is ASUS's premium thin-and-light line. The 2026 Zenbook 14 OLED (UM3406GA) starts at ₹1,15,990, and ASUS promises up to 23 hours of battery life. The Zenbook S16 sits above it with a 16-inch OLED display and a Ryzen AI 9 processor. ASUS India's April 2026 availability announcement also named the Zenbook S14, Zenbook A14 and Zenbook Duo.
    </p>
    <p>
      If you want a dual-screen laptop, the ASUS Zenbook Duo is the model to search for, but check the exact model number and the seller's warranty.
    </p>
  </div>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    ASUS Gaming Laptop Buying Guide: TUF, ROG Strix and Zephyrus G14
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    The names matter, because one ASUS gaming laptop name can cover different hardware.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">TUF Gaming F15 and TUF Gaming A15:</span>{" "}
      <span className="text-[#2C2C40]">
        We found recent India launch reports for the TUF F16, A16 and a 2026 A14, but not for the F15 or A15, so those names point to older generations. Check the processor and GPU in any listing.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">TUF Gaming A16:</span>{" "}
      <span className="text-[#2C2C40]">
        Paired an AMD Ryzen 9 8940HX with an NVIDIA GeForce RTX 5070 (115W TGP) at its June 2025 launch.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">ROG Strix G16:</span>{" "}
      <span className="text-[#2C2C40]">
        The mid-to-high ROG option, from ₹1,69,990 at launch.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">ROG Zephyrus G14 (Zephyrus G14):</span>{" "}
      <span className="text-[#2C2C40]">
        The compact ROG, from ₹1,84,990 at launch. ASUS also launched 2026 gaming laptops in India, including the Zephyrus Duo, G14, G16 and TUF Gaming A14, as part of ROG's 20th anniversary.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Sale offers for an ASUS gaming laptop are usually tied to a specific configuration, so compare GPU and RAM, not just the model name.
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
          ASUS Coupon Code: What Works in India, From Student Offers to Gaming Laptops
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            There is no ASUS coupon code we could verify as working in India right now. ASUS India mostly cuts prices directly, runs student offers and sells through its own eShop plus Amazon, Croma and other stores. This page shows where real ASUS savings come from, what 2025 and 2026 laptop prices looked like, and how to check a deal before paying.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use an ASUS Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Add your laptop or accessory to the cart on the ASUS eShop or the store you are buying from.</li>
                <li>At checkout, find the coupon or &quot;apply code&quot; box.</li>
                <li>Enter the code exactly as written and apply it.</li>
                <li>Check that the order summary shows the saving, and read which bank card the bank offer needs.</li>
                <li>Pay only when the final amount matches the offer.</li>
              </ol>

              <p>
                Trackers say ASUS generally allows one coupon per order, so if you have a student offer and a code, compare the two before you apply either.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where ASUS Savings Really Come From
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">How it works</th>
                      <th className="p-4 font-bold">Where to look</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Direct price cuts</td>
                      <td className="p-4">The listed price is lowered, no code needed</td>
                      <td className="p-4">Product page on the ASUS eShop, Amazon</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Student offers</td>
                      <td className="p-4">Verified student pricing</td>
                      <td className="p-4">ASUS Campus Connect, UNiDAYS</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Newsletter codes</td>
                      <td className="p-4">Codes sent after sign-up</td>
                      <td className="p-4">ASUS newsletter</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Bank and marketplace offers</td>
                      <td className="p-4">Card discounts during sales</td>
                      <td className="p-4">Checkout page on the seller</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Bundles</td>
                      <td className="p-4">Free or cheap add-ons for named models</td>
                      <td className="p-4">Offer terms and conditions</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Subscription perks</td>
                      <td className="p-4">A Gizbot headline reported a free Google AI Pro or AI Plus subscription with ASUS and ROG laptops in India</td>
                      <td className="p-4">Product page, offer terms</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                ASUS&apos;s own offer terms show that bundles are tied to specific model numbers. One offers PDF limits a bag offer to Zenbook models and a ₹99 Microsoft Office offer to two named models, so read the model list before assuming a bundle applies to your laptop.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                ASUS Promo Code Reality: Why Public Lists Disappoint
              </h3>

              <p>
                A working ASUS promo code is rare. DesiDime states that finding a working ASUS India code in 2026 is rare and that ASUS focuses on direct offers instead of regular promo codes. One tracker lists a 5% code as its top ASUS India code, but that code was added more than three years ago and was last reported working two months before the page was checked. Another tracker lists a ₹5,000 off code on laptops above ₹50,000. We could not verify either, so treat them as unconfirmed.
              </p>

              <p>
                If a page lists an ASUS code with no minimum order, no expiry date and no store terms, it is probably stale.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                ASUS Student Discount: The Offer That Actually Exists
              </h3>

              <p>
                ASUS India runs a student programme called Campus Connect, and its page says all students with an academic email address are entitled to the student discount. If a coupon does not work, ASUS says to double-check the code and then contact campusconnect@asus.com.
              </p>

              <p>
                UNiDAYS, the student discount platform, lists ASUS India offers that change over time. Different versions of its ASUS page have shown &quot;extra ₹3,000 off&quot; on the latest ASUS PCs, &quot;₹4,500 off&quot; on TUF and ROG PCs, and &quot;₹6,000 off&quot; on Vivobooks, Zenbooks and gaming PCs. Because those amounts differ between page versions, check the live offer and its terms.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                ASUS Laptop Price Reference (2025 and 2026)
              </h3>

              <p>
                These are launch or listed prices from news reports. They are not live prices.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Laptop</th>
                      <th className="p-4 font-bold">Price</th>
                      <th className="p-4 font-bold">When</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">ASUS Zenbook 14 OLED (UM3406GA)</td>
                      <td className="p-4">From ₹1,15,990, on Amazon and the ASUS eShop</td>
                      <td className="p-4">2026 launch</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">ASUS TUF Gaming F16</td>
                      <td className="p-4">From ₹1,44,990</td>
                      <td className="p-4">June 2025 launch</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">ASUS TUF Gaming A16</td>
                      <td className="p-4">From ₹1,69,990</td>
                      <td className="p-4">June 2025 launch</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">ASUS ROG Strix G16</td>
                      <td className="p-4">From ₹1,69,990</td>
                      <td className="p-4">June 2025 launch</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">ASUS ROG Zephyrus G14</td>
                      <td className="p-4">From ₹1,84,990</td>
                      <td className="p-4">June 2025 launch</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                An earlier Zenbook 14 OLED (UX3402) launched in India from ₹89,990, so the &quot;Zenbook 14 OLED&quot; name covers different generations with different prices. Always check the model number.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                ROG Phone: Is It Sold in India?
              </h3>

              <p>
                Not every ROG phone reaches India. Beebom lists the ASUS ROG Phone 9 Pro, which launched globally on 19 November 2024, as not released in India. Price trackers show &quot;expected&quot; Indian prices such as ₹1,01,990 for the ROG Phone 9 Pro, but those are estimates, not official prices. If you see a listed ASUS ROG Phone price in India, check whether it is an official sale or an import.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before You Buy: A Short Checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Match the model number: The same name (Vivobook 15, Zenbook 14 OLED) covers several generations.</li>
                <li>Read the bundle terms: Offers can be limited to named models.</li>
                <li>Check the seller and warranty: Prefer the ASUS eShop or an authorised retailer.</li>
                <li>Check the date: Many price lists are from 2025, not today.</li>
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
                Is there a working ASUS coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one for India. ASUS mainly uses direct offers, student pricing and bank offers, so confirm the final price in the cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does ASUS give a student discount in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                ASUS Campus Connect says students with an academic email address are entitled to a student discount.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use two ASUS codes together?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Trackers say ASUS generally allows only one coupon per order, so read each offer&apos;s terms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much is the ASUS Zenbook 14 OLED in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The 2026 model starts at ₹1,15,990 at launch. An earlier model started at ₹89,990.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the ASUS ROG Phone sold in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Not every model. The ROG Phone 9 Pro is listed as not released in India, so check the specific model and whether the seller is official.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            An ASUS discount depends on the exact model, the seller and whether you qualify for a student offer, so compare the live cart price with the reference prices above before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular ASUS Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["ASUS Coupons", "Campus Connect", "ROG Gaming Laptops", "Zenbook 14 OLED", "TUF Gaming Deals", "UNiDAYS ASUS", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#00539B]">{activeModalCoupon.code}</span> at ASUS checkout for instant discounts.</p>
            </div>
            <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
              <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">{activeModalCoupon.code}</span>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">Copied</span>
            </div>
            <div className="text-xs font-semibold text-gray-500 flex items-center gap-1.5 justify-center bg-gray-50 py-2.5 px-4 rounded-xl border border-gray-100"><AlertCircle size={14} className="text-gray-400" /><span>Make sure to paste code before finalizing payment.</span></div>
            <div className="pt-2 flex flex-col gap-2">
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" onClick={() => setShowModal(false)} className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"><span>Continue to ASUS</span><ExternalLink size={14} /></a>
              <button onClick={() => setShowModal(false)} className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer">Close Window</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
