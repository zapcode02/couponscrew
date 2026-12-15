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
import { Coupon, ACER_COUPONS } from './acerCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function AcerStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = ACER_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Acer Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097601/acer-logo_guxhgw.webp" alt="Acer Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Acer Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Save more with the latest Acer Coupon Code, featuring up to 77% off wireless accessories, 48% off the Predator Trolley Bag, and 46% off the Swift Neo laptop. You can also find 45% off the Iconia Tab iM10-22 and discounts on gaming laptops, monitors, and backpacks. Looking for an Acer Discount Code? These verified offers are regularly updated for Dec 2026, making it easier to save on laptops, gaming gear, accessories, and everyday tech.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Acer</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#83B81A]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097601/acer-logo_guxhgw.webp" alt="Acer Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Acer Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Acer Coupon Codes & offers.</p>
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
    How to get the lowest Acer price
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Note the exact model code, not just the series name. An Acer notebook laptop sold as "Aspire 3" can cost anywhere from ₹15,990 to ₹54,990 (see the naming section).
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the same model on the Acer India online store and on Amazon or Flipkart. Compare the final payable amount, not the percentage off.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        If you are a student, register for the student code before you add to cart (details below).
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check the card offer or No Cost EMI terms for your bank. The Acer store has a T&C page for HDFC, Axis and ICICI card No Cost EMI.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        On the store's product pages, note the line "Only ONE of the offer is applicable". You cannot stack everything.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check the warranty. Monitors often carry three years, while gaming laptops can carry one year.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Past Acer promo code examples (expired or unconfirmed)
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">TABLET500 (Visa offer):</span>{" "}
      <span className="text-[#2C2C40]">
        a Visa-card offer on selected Acer tablets. Visa's page says the offer ran from 12 December 2024 to 31 December 2025, so it has ended.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">ACERKBDMON and AD232KL:</span>{" "}
      <span className="text-[#2C2C40]">
        coupon sites list these (a free keyboard and mouse, and ₹2,000 extra off selected models). We could not confirm either on Acer's own pages, so treat them as unverified.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">₹2,000 sign-up offer:</span>{" "}
      <span className="text-[#2C2C40]">
        coupon sites advertise it. One of them says no code is needed. We did not see it on the Acer store homepage we checked, so confirm before you rely on it.
      </span>
    </li>
  </ul>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    Coupon sites also claim "up to 80% off" and "up to 55% off monitors". Compare those with the actual special price on the store before you trust the headline.
  </p>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Regular price vs special price: read the discount honestly
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    The Acer store shows a large regular price next to a special price. The percentage depends on how high the regular price is.
  </p>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    On the store homepage we fetched, a Nitro 5 (AN516-74G1) showed ₹2,83,990 regular and ₹1,64,990 special, which is "41.9% off". New 16-inch Nitro 5 and Nitro 5 Pro laptops launched starting at ₹1,67,990, so the real saving against the launch price is small, though configurations differ. Judge a store deal against the launch price and the marketplace price.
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
          Acer Coupon Code: What Actually Works in India (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            The one Acer coupon code we could verify comes through the student programme: register on the Acer India store, verify your student status, and a code arrives by email for 7% off select laptops above ₹40,000. Other codes on coupon sites are unconfirmed. This page covers how Acer&apos;s offers work, expired examples, and prices for Aspire, Nitro, Chromebook, tablet and monitor models.
          </p>

          <p>
            Last researched: December 2026. Launch prices are launch prices, not today&apos;s prices. Confirm the final amount at checkout.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Acer student discount code: official terms vs coupon-site claims
              </h3>

              <p>
                Acer&apos;s own student page says 7% off select Aspire, Swift, Spin and Nitro laptops above ₹40,000, only on the Acer online store, and not combinable with other offers. The store homepage also shows a 10% student banner for Predator laptops.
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
                      <td className="p-4 font-semibold">Acer India online store</td>
                      <td className="p-4">7% on select Aspire, Swift, Spin and Nitro laptops above ₹40,000. 10% on Predator laptops (homepage banner). Register, verify, and the code arrives by email. Cannot be combined with other offers.</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Picodi (coupon site)</td>
                      <td className="p-4">Lists a 4% student discount</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">UniDAYS</td>
                      <td className="p-4">Lists &quot;Acer Day 2026: Save Up to 50% Off&quot; as an exclusive student offer; we could not see its terms</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The 4% figure does not match Acer&apos;s own 7%, a good reminder to check the store itself.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Other Acer offer types
              </h3>

              <p>
                An Acer discount code, when it exists, is usually tied to one programme or one sale. These are the types we could confirm.
              </p>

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
                      <td className="p-4 font-semibold">Store special price</td>
                      <td className="p-4">A &quot;special price&quot; shown against a &quot;regular price&quot; on store.acer.com</td>
                      <td className="p-4">Monitor: ₹10,000 regular, ₹6,899 special, three-year warranty</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Student code</td>
                      <td className="p-4">Emailed after verification</td>
                      <td className="p-4">7% / 10% above</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Trade-in e-voucher</td>
                      <td className="p-4">Acer and XtraCover partner offer for laptops and Chromebooks, valid only in Delhi, Maharashtra and Karnataka</td>
                      <td className="p-4">The page names no code; you claim the voucher on XtraCover&apos;s site</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Launch cashback</td>
                      <td className="p-4">Cashback at launch through retail channels</td>
                      <td className="p-4">Up to ₹10,000 on new 16-inch Nitro 5, Nitro 5 Pro and Predator Helios Neo launches</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Marketplace coupon</td>
                      <td className="p-4">Coupon shown on the retailer listing</td>
                      <td className="p-4">A Smartprix listing for the Aspire 5 A514-55 shows a &quot;you pay ₹67,990 with coupon&quot; line, while its lowest listed price is ₹69,990</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Free shipping</td>
                      <td className="p-4">Stated on the store homepage for all products</td>
                      <td className="p-4">No code needed</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Acer laptop prices by model
              </h3>

              <p>
                India prices from launch reports and the store. &quot;Launch&quot; means launch price.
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
                      <td className="p-4 font-semibold">Aspire 3 (Core i3-N305)</td>
                      <td className="p-4">₹39,999 launch</td>
                      <td className="p-4">Sold at Acer stores, e-store, Amazon, Vijay Sales</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Aspire 3 (2025)</td>
                      <td className="p-4">₹15,990 launch</td>
                      <td className="p-4">Sold on Flipkart with a one-year warranty offer. A Digit snippet shows ₹11,590 for the same launch; we could not tell why the two differ</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Aspire 5 (older gaming-style models)</td>
                      <td className="p-4">₹62,990 and ₹70,990 (two different 91mobiles articles)</td>
                      <td className="p-4">Older models, with 12th Gen Core i5 and RTX graphics per TechRadar</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Aspire 5 AI (14&quot;, Core Ultra)</td>
                      <td className="p-4">₹79,999 launch</td>
                      <td className="p-4">Acer stores, e-store, Amazon, Croma, Reliance Digital, Vijay Sales</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Aspire 7 (Ryzen 5000)</td>
                      <td className="p-4">₹54,990 (8GB), ₹58,990 (16GB)</td>
                      <td className="p-4">Flipkart and Acer store</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Aspire 7 (A715-79G, 13th Gen i5)</td>
                      <td className="p-4">₹61,990 (RTX 2050), ₹67,990 (RTX 3050)</td>
                      <td className="p-4">One-year international travellers warranty</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Nitro 5 (older 15.6&quot;)</td>
                      <td className="p-4">Roughly ₹69,999 to ₹94,990 across launches</td>
                      <td className="p-4">Reported launches: ₹69,999 (2021), ₹89,999 (RTX 3060), ₹94,990 (Ryzen 5600H with RTX 3060), ₹84,999 (2022) and ₹79,990 (2023)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Nitro 5 / Nitro 5 Pro (new 16&quot;)</td>
                      <td className="p-4">From ₹1,67,990</td>
                      <td className="p-4">Up to ₹10,000 launch cashback</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Nitro V 15</td>
                      <td className="p-4">₹89,999 (i5), ₹99,999 (i7)</td>
                      <td className="p-4">September 2025 launch</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Predator Helios 300</td>
                      <td className="p-4">₹1,19,999, ₹1,29,999 and ₹1,44,999 across launches</td>
                      <td className="p-4">The ₹1,44,999 one had a 360Hz display</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Predator Helios Neo 16</td>
                      <td className="p-4">₹3,18,999 regular, ₹2,79,999 special</td>
                      <td className="p-4">Store homepage</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Naming traps that cost shoppers money
              </h3>

              <p>
                Aspire 3 spans ₹15,990 to ₹54,990. The 2025 Aspire 3 launched at ₹15,990, an Aspire 3 A324-31 (Core i3 N305, 8GB) showed ₹24,990 on a tracker, and an A324-53 (Core 3 100U) showed ₹54,990 in August 2026. Check the model code.
              </p>

              <p>
                Aspire 5 is not one laptop. Older Aspire 5 models launched at ₹62,990 and ₹70,990. The newer Aspire 5 AI is a 14-inch Core Ultra laptop at ₹79,999. Searches for &quot;aspire5&quot; return both.
              </p>

              <p>
                Nitro 5 changed tier. The old Nitro 5 sold for roughly ₹70,000 to ₹90,000. The new 16-inch Nitro 5 starts at ₹1,67,990. The Nitro V 15 sits in between at ₹89,999.
              </p>

              <p>
                Predator Helios 300 vs Helios Neo 16. The Helios 300 launches ranged from ₹1,19,999 to ₹1,44,999. The Acer store homepage we fetched showed the Helios Neo 16, not the Helios 300, so check stock for older models.
              </p>

              <p>
                Chromebook 315 depends on the suffix. The same name covers very different prices:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Model code</th>
                      <th className="p-4 font-bold">Chip, memory</th>
                      <th className="p-4 font-bold">Price seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">CB315-4H</td>
                      <td className="p-4">Celeron N4500, 8GB</td>
                      <td className="p-4">₹20,990 on Amazon (Nov 2025); last known ₹16,490, out of stock</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">CB315-5H / 5HT</td>
                      <td className="p-4">Intel N100, 8GB/64GB</td>
                      <td className="p-4">₹32,709 to ₹33,494</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">CB315-7H</td>
                      <td className="p-4">Core 3 N355, 4GB/128GB</td>
                      <td className="p-4">₹30,990 (price dropped 25% in a month, 7 Aug 2026)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">CB315-8H (2026)</td>
                      <td className="p-4">MediaTek Kompanio 540, 4GB/128GB</td>
                      <td className="p-4">₹52,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">CB315-2H</td>
                      <td className="p-4">AMD A4</td>
                      <td className="p-4">₹60,284 on one tracker; the 2HT is listed as discontinued</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Acer India&apos;s own CB315-8H page highlights Arm architecture, up to Wi-Fi 7 and up to 12+ hours of battery life.
              </p>

              <p>
                Acer One 8 is not Iconia One 8. The Acer One 8 launched in India in August 2023. The older Iconia One 8 (B1-850) launched in 2016 at about ₹9,499 and is discontinued.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Acer tablet price and monitors
              </h3>

              <p>
                Acer tablet price: the Acer One 8 launched at ₹12,990 for 3GB+32GB, with a 4GB+64GB variant listed at ₹14,500. It has an 8.7&quot; WXGA+ IPS display, a MediaTek MT8768 chip and a 5,100 mAh battery. The Acer One 10 launched at ₹17,990. Trackers disagree on the One 8 today: Smartprix shows ₹17,990 (4GB+64GB, December 2025) on one page and ₹21,990 (out of stock) on another, so check live. MySmartPrice noted that Acer had last launched a tablet in India in 2015. The store homepage also lists an Iconia Tab iM10-22 at a ₹19,999 special price against ₹39,999 regular.
              </p>

              <p>
                Acer computer monitor and Acer PC monitor prices (tracker prices):
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Monitor</th>
                      <th className="p-4 font-bold">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Vero V247Y G, 24&quot; Full HD</td>
                      <td className="p-4">₹7,199</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Nitro KG271 X1, 27&quot; Full HD</td>
                      <td className="p-4">₹9,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">SA272U G, 27&quot; QHD</td>
                      <td className="p-4">₹11,499 to ₹12,499 (two Smartprix lists)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Nitro VG270U X1, 27&quot; WQHD</td>
                      <td className="p-4">₹14,998 to ₹14,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Nitro XV272K V5, 27&quot; 4K</td>
                      <td className="p-4">₹29,599 to ₹31,499 (trackers differ)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Several of these list a three-year warranty. Coupon sites say monitors need no code for up to 40% off, so the saving is usually the displayed price.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is it the exact model code, RAM and storage you want?</li>
                <li>Is the &quot;special price&quot; below the launch price and the marketplace price?</li>
                <li>Does the student code apply to your model, and is it above ₹40,000?</li>
                <li>Does your card qualify for the offer or No Cost EMI?</li>
                <li>Is the warranty what you expect for that product type?</li>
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
                Is there a working Acer coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The student code is the only one we could verify. Register on the Acer India store and verify your status. Codes on coupon sites such as ACERKBDMON are unconfirmed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How much is the Acer student discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Acer&apos;s store says 7% on select laptops above ₹40,000 and 10% on Predator laptops. It cannot be combined with other offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I stack coupons on Acer&apos;s store?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Acer&apos;s product pages say only one of the offers is applicable, and the student page says it cannot be combined.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Predator Helios 300 still sold?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not confirm it. The store homepage we fetched showed the Helios Neo 16. Check stock first.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Which Acer Chromebook 315 should I buy?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Choose by model code and check the chip, RAM and storage. The CB315 name covers a wide price spread in our research, from a last-known ₹16,490 (CB315-4H, out of stock) to ₹60,284 on one tracker for the older CB315-2H.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
            Before you check out
          </h3>

          <p>
            Treat any Acer coupon code, promo code or discount code you find as a hint to check the store&apos;s student and special-price offers, not a guarantee. The real savings come from the exact model code, the student code if you qualify, and comparing the store with Amazon and Flipkart.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Acer Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Acer Coupons", "Acer Student Discount", "Acer Aspire 5", "Acer Nitro 5", "Acer Predator Helios", "Acer Chromebook 315", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Acer checkout for instant discounts.</p>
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
                <span>Continue to Acer</span>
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
