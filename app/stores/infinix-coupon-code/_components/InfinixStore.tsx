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
import { Coupon, INFINIX_COUPONS } from './infinixCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://fktr.in/t20Bt7C';

export default function InfinixStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = INFINIX_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Infinix Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/infinix-logo_yykdrz.webp" alt="Infinix Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Infinix Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Save more with an Infinix coupon code this Dec 2026 and grab up to 36% off the GT 50 Pro, 28% off the NOTE EDGE and NOTE 60 Pro, or 24% off the HOT 70 Pro. You can also use coupon code 2026 for up to 15% off selected smartphones and accessories, while students get 7% off with code NGS. Looking for an Infinix discount code? We regularly verify the latest offers to help you save on Infinix phones and accessories.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Infinix</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow sponsored" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#0F4C81]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797097561/infinix-logo_yykdrz.webp" alt="Infinix Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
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
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 40% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Infinix Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Infinix Coupon Codes & offers.</p>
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
    Infinix Promo Code Reality: The Official Store Shows No Codes
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    The official-looking Infinix India store at infinixmobiles.in shows no coupon codes on its exclusive deals page. It shows sale prices, a "No-Cost EMI on major banks" banner, a ₹9,999+ order threshold that it does not explain, free delivery and a 1 year warranty, each with terms on linked pages. We could not verify the store's ownership beyond what the page shows, though it carries an Infinix copyright, an India country selector and a support number.
  </p>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Coupon trackers promise "100% working" codes, so keep a gap between that promise and what the store itself shows. If a code page gives no product, no date and no terms, treat it as unverified.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Infinix Hot, Hot 8, Hot 10, Hot 10S, Hot 10 Play and Hot 11S
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    "Infinix Hot" is a long-running budget series, so the name covers phones from several years. The Hot 8, Hot 10, Hot 10S, Hot 10 Play and Hot 11S are older models. We found no verified current India price for them, though the Hot 11S appeared in a Flipkart Infinix Days sale alongside the Note 11 and Zero 5G. If you see one today, check the stock age, the seller and the warranty.
  </p>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-3">
    For newer Hot models, the figures we found were:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Infinix Hot 50 5G:</span>{" "}
      <span className="text-[#2C2C40]">
        ₹9,999, available from September 2024 (Smartprix).
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Infinix Hot 60i 5G:</span>{" "}
      <span className="text-[#2C2C40]">
        a 4GB variant launched at ₹9,299, with sales from 21 August, according to a DesiDime post of the Flipkart listing.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Infinix Hot 70 Pro 5G:</span>{" "}
      <span className="text-[#2C2C40]">
        About ₹24,999, available from September 2026 (Smartprix).
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    For the Infinix Smart 7 and other Smart models, trackers list the entry-level Smart 10 HD at ₹4,999. We found no verified price for the Smart 7, so treat it as older stock.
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
          Infinix Coupon Code: What Works in India, Real Sale Prices and Model Fit Checks
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            We could not verify a public Infinix coupon code that works in India right now. Infinix&apos;s savings come mostly from sale prices on its own store, bank and coupon cards on Flipkart, and product-specific bundle codes that expire fast. This page shows where each offer comes from, what Infinix Note, Hot and 5G phones cost, and how to check a deal before you pay.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to Use an Infinix Discount Code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Add the phone to your cart on the Infinix store or on Flipkart.</li>
                <li>At checkout, find the coupon box, or the coupon and bank offer card on the product page.</li>
                <li>Apply the code or select the coupon card.</li>
                <li>Check that the order summary shows the saving, and note which cards the bank offer covers.</li>
                <li>Pay only when the final amount matches the offer.</li>
              </ol>

              <p>
                If a code fails, the cart usually says why: expired, wrong product, or minimum order not met. Read that message before trying another code.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where Infinix Savings Come From
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">What it looks like</th>
                      <th className="p-4 font-bold">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Official store sale price</td>
                      <td className="p-4">A &quot;sale price&quot; against a &quot;regular price&quot; on the store&apos;s deals page</td>
                      <td className="p-4">Note 40 5G at ₹17,999 against ₹24,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Flipkart coupon card</td>
                      <td className="p-4">A &quot;Buy More Save More&quot; coupon shown with the bank offer</td>
                      <td className="p-4">₹1,500 off on the Hot 60i 5G and ₹2,000 off on the Hot 60 5G+ in DesiDime-listed Flipkart deals</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Bundle code</td>
                      <td className="p-4">A code that unlocks a free accessory on one phone</td>
                      <td className="p-4">A past code, HOT60COMBO, offered a free TWS pair with the Hot 60 5G+ (likely expired)</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Bank offer</td>
                      <td className="p-4">Card discount or EMI</td>
                      <td className="p-4">HDFC Bank has an Infinix offers page</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Launch discount</td>
                      <td className="p-4">A small cut in the first weeks</td>
                      <td className="p-4">Note 12 series launch offers, covered below</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The bundle code row matters: Infinix codes are often tied to one phone and one sale. A code from last summer&apos;s sale will not apply to a phone launched this year.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Infinix Store Prices: Sale vs Regular Price
              </h3>

              <p>
                Launch reports name the India business Infinix Mobility (often searched as infinixmobility). These are sale and regular prices from the Infinix India store&apos;s exclusive deals page. The page has no explicit date, but its footer shows 2026, so check the live price.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">Sale price</th>
                      <th className="p-4 font-bold">Regular price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 40 5G</td>
                      <td className="p-4">₹17,999</td>
                      <td className="p-4">₹24,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix Note 50s 5G+</td>
                      <td className="p-4">From ₹17,999</td>
                      <td className="p-4">₹19,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 50x 5G+</td>
                      <td className="p-4">From ₹13,499</td>
                      <td className="p-4">₹14,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix GT 30 5G+</td>
                      <td className="p-4">From ₹21,999</td>
                      <td className="p-4">₹24,999</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Infinix Zero Flip</td>
                      <td className="p-4">₹49,999</td>
                      <td className="p-4">₹79,999</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix XPAD tablet</td>
                      <td className="p-4">From ₹12,999</td>
                      <td className="p-4">₹19,999</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                A &quot;regular price&quot; is the store&apos;s own reference, so a large discount figure does not always mean a lower price than elsewhere. One price tracker lists the Zero Flip at ₹49,999, the same as the store&apos;s sale price, so the 37% figure is measured against the ₹79,999 reference only. Compare the final price, not the percentage.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Infinix Note 12 and Note 12 Pro: A Naming Trap
              </h3>

              <p>
                Two different phones carry the Note 12 Pro name, and they do not share a chip.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Phone</th>
                      <th className="p-4 font-bold">Price at launch</th>
                      <th className="p-4 font-bold">Chip</th>
                      <th className="p-4 font-bold">Launch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 12 5G</td>
                      <td className="p-4">₹14,999</td>
                      <td className="p-4">MediaTek Dimensity 810</td>
                      <td className="p-4">July 2022, sale from 15 July</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix Note 12 Pro 5G</td>
                      <td className="p-4">₹17,999</td>
                      <td className="p-4">MediaTek Dimensity 810</td>
                      <td className="p-4">July 2022, sale from 15 July</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 12 Pro (4G)</td>
                      <td className="p-4">₹16,999 (8GB and 256GB)</td>
                      <td className="p-4">MediaTek Helio G99</td>
                      <td className="p-4">First sale 1 September, with up to ₹1,500 off at launch</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                The 5G pair launched on 8 July 2022, with sales on Flipkart and the Infinix site, and an initial offer of ₹1,500 off. Searches for &quot;infinixnote12&quot; mix the Note 12, Note 12 Turbo and these Pro models, so check the full name, the chip and whether the listing says 5G.
              </p>

              <p>
                These are 2022 prices. A tracker lists the Note 12 Pro as out of stock, so check availability and warranty before buying from a reseller.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Infinix 5G Mobile: The Same Phone, Different Tracker Prices
              </h3>

              <p>
                An Infinix 5G mobile, or &quot;Infinix mobile 5G&quot; in some searches, has no single price online. For one phone, the Note Edge 5G (launched February 2026), tracker listings range from ₹21,999 to ₹26,999 depending on the site and the variant.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Infinix 5G phone</th>
                      <th className="p-4 font-bold">Tracker price</th>
                      <th className="p-4 font-bold">Available from</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Infinix Hot 50 5G</td>
                      <td className="p-4">₹9,999</td>
                      <td className="p-4">September 2024</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix Note 50X 5G</td>
                      <td className="p-4">₹13,499</td>
                      <td className="p-4">April 2025</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 40X 5G (12GB and 256GB)</td>
                      <td className="p-4">₹15,999</td>
                      <td className="p-4">August 2024</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Infinix Note Edge 5G</td>
                      <td className="p-4">₹21,999 to ₹26,999</td>
                      <td className="p-4">February 2026</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Infinix Note 60 Pro 5G</td>
                      <td className="p-4">About ₹32,100 to ₹34,490</td>
                      <td className="p-4">April 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Those prices come from Smartprix and Beebom listings and move often. Variants (RAM and storage) also change the price, so compare the same configuration before you read a price as high or low.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Tecno Spark 10 Pro: A Different Brand
              </h3>

              <p>
                Tecno is a separate brand, though Smartprix lists Infinix and Tecno phones together. A Tecno Spark 10 Pro offer or code does not apply on an Infinix order, and we found no verified India price for the Spark 10 Pro. If you are searching for Tecno, check Tecno&apos;s own store and listings.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before You Buy: A Short Checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Match the full model name: Note 12 Pro 5G and Note 12 Pro are different phones.</li>
                <li>Check the offer&apos;s date and product: Bundle codes are tied to one phone and one sale window.</li>
                <li>Compare final prices: A big &quot;regular price&quot; gap is not proof of a good deal.</li>
                <li>Check the warranty: The store lists 1 year, but read the terms on the warranty page.</li>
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
                Is there a working Infinix coupon code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We could not verify one. The official store&apos;s deals page shows no codes, so confirm the price and offer in the cart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Infinix have an official online store in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It appears so. infinixmobiles.in carries an Infinix copyright, an India setting and a support number, though we could verify nothing beyond the page itself.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What was the Infinix Note 12 price at launch?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The Note 12 5G launched at ₹14,999 and the Note 12 Pro 5G at ₹17,999 in July 2022. The 4G Note 12 Pro launched at ₹16,999.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use an Infinix code on a Tecno phone?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No. Tecno is a separate brand with separate offers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why do Infinix 5G prices differ between sites?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Trackers list different variants and update at different times, so the same phone can show a gap of several thousand rupees.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            An Infinix discount comes from the exact model, the seller and the date of the offer, so check the live cart price and the full model name before you pay.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Infinix Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Infinix Coupons", "Infinix Note 40 5G", "Infinix Note 12 Pro", "Infinix Zero Flip", "Flipkart Infinix Deals", "Infinix 5G Phones", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Infinix checkout for instant discounts.</p>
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
                <span>Continue to Infinix</span>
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
