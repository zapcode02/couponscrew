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
import { Coupon, BEARDO_COUPONS } from './beardoCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.beardo.in/';

export default function BeardoStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = BEARDO_COUPONS;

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
            <span className="text-[#5B4FBE] font-semibold">Beardo Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0">
                    <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797701403/beardo-logo_jstuv7.webp" alt="Beardo Logo" className="w-full h-auto object-contain" />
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Beardo Coupon Codes & Offers</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Refresh your grooming routine with the latest Beardo coupon code and save 66% on the Everyday Essentials Perfume Combo and the Best Seller Perfumes Combo in Dec 2026. You can also grab 61% off the Summer Essentials Combo, 56% off the Winter Essentials Kit for Men, and 51% off the Looksmaxxing Glow Kit. Looking for a Beardo discount code? We regularly verify working offers to help you save on perfumes, beard care, skincare, trimmers, and everyday grooming products with confidence.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="bg-[#5B4FBE] hover:bg-[#333333] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer">
                  <span>Visit Beardo</span>
                  <ExternalLink size={16} />
                </a>
                <a href="https://www.google.com/preferences/source?q=couponscrew.com" target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95">
                  <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp" alt="Google Preferred Source" className="h-[56px] w-auto object-contain" />
                </a>
              </div>
            </div>

            <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5">
              <NextImage src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797701403/beardo-logo_jstuv7.webp" alt="Beardo Offers" fill sizes="(max-width: 1024px) 0px, 480px" referrerPolicy="no-referrer" className="object-contain w-full h-full p-12" priority />
            </a>
          </div>
        </div>
      </section>

      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0"><Tag size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">8+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div></div>
          </div>
          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#FFF2ED] text-[#FF5722] rounded-2xl flex items-center justify-center shrink-0"><TrendingUp size={18} /></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 45% OFF</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div></div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><span className="text-lg font-black">₹</span></div>
            <div><div className="text-lg font-black text-[#1A1A2E] leading-none">₹300+</div><div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div></div>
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
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Beardo Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Beardo Coupon Codes & offers.</p>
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
                          <button onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())} className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#5B4FBE] hover:bg-[#333333] text-white'}`}>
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
    Beardo perfume: Mafia, Black Musk and the rest of the range
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Beardo perfume comes in two broad formats: no-gas body sprays and eau de parfum. Body sprays are the lighter, daily option and eau de parfum is the stronger one for evenings and occasions.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Beardo Mafia:</span>{" "}
      <span className="text-[#2C2C40]">
        a no-gas perfume body spray in a 120 ml bottle. Beardo Mafia is also sold as a deo spray in a smaller size.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Beardo Black Musk:</span>{" "}
      <span className="text-[#2C2C40]">
        an eau de parfum in a 100 ml bottle, which suits someone who wants a longer-lasting fragrance.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Other eau de parfum lines include Whisky Smoke, Legend and LSD, in various sizes.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    How to choose: a body spray is for the gym bag and the office, while an eau de parfum is for dinner or a wedding. Spray on clean skin and avoid rubbing your wrists together, since that dulls the top notes.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Beardo face wash: charcoal, de-tan and the others
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    <p>
      Beardo face wash covers charcoal, de-tan, neem and aloe vera versions, and the right one depends on your skin more than the packaging.
    </p>
    <p>
      The Beardo charcoal face wash is sold for oil control and is offered in 100 ml and 200 ml bottles. The Acne and Oil Control version is the one most shoppers mean when they search for the charcoal one. A de-tan face wash is built for tan, and an aloe vera version is aimed at skin that feels dry after washing.
    </p>
    <p>
      Try any new face wash on a small patch for a day first, especially if your skin is sensitive. If you have persistent acne or a skin condition, a dermatologist is a better guide than a product label.
    </p>
  </div>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Beard care: Godfather, mustache wax and growth products
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      The Beardo Godfather line is the brand's beard range, and it began with a beard oil. The Godfather beard oil Lite comes in a 30 ml bottle, with aloe vera, olive and almond oils in its description. A Godfather beard wash and a Godfather body wash are sold in the same line.
    </p>
    <p>
      For styling, the Beardo mustache wax is sold as an extra strong, 50 g tin with a castor and coconut oil base according to the product description, and a wax stick is available for styling on the go. Use a pea-sized amount, warm it between your fingers, and shape the hair while it is soft.
    </p>
    <p>
      A simple routine runs in this order: wash the beard, pat it dry, apply oil, then style with wax if you want hold.
    </p>
  </div>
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
          Beardo Coupon Code: Save on Beard, Hair, Skin and Fragrance Products (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Beardo coupon code is a code or offer that lowers the price of your order on Beardo&apos;s men&apos;s grooming range, which covers beard oils, face washes, hair styling, perfumes and body sprays. Offers change often and many have a minimum order or a product limit, so check the terms on each card here and the total in your cart before you pay.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Beardo Coupon Offers and Deals</caption>
      <thead>
        <tr className="bg-gradient-to-r from-[#5B4FBE] via-[#6B5CE7] to-[#4F46E5] text-white">
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            Category
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            Discount / Price
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider">
            Offer Highlights
          </th>
          <th scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            User Eligibility
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 text-sm">
        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Year-End Sale
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              BUY 2 GET 3 FREE
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – Buy any 2 eligible grooming, skincare, haircare or fragrance products and get 3 more free. Limited-time Year-End Sale.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Rewards (₹999+)
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              100 COINS
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – Earn 100 Beardo Coins on purchases of ₹999 or more for future eligible orders. Limited-time offer.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Beard Growth Pro Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              38% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Don Beardo&apos;s Beard Growth Pro Kit for ₹999 instead of ₹1,636. Helps with patchy beard growth.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            De-Tan Har Roz Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              44% OFF (₹599)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – De-Tan Har Roz Kit for ₹599 instead of ₹1,073. Helps reduce tan with regular daily skincare.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Everyday Essentials Perfume Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              66% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – 4-perfume combo for ₹999 instead of ₹2,996. Ideal for daily fragrance wear.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Man Curls Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              22% OFF (₹499)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Man Curls Combo for ₹499 instead of ₹645. Helps style and manage curly hair daily.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Face Shield Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              48% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – Face Shield Kit for ₹999 instead of ₹1,923. Helps remove tan and clean skin daily.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Blackout Powder
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              35% OFF (₹449)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – Blackout Powder for ₹449 instead of ₹699. Compact option for quick grooming touch-ups.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Best Seller Perfumes Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              66% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Four signature perfumes for ₹999 instead of ₹2,996. Suitable for daily and special occasions.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Looksmaxxing Glow Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              51% OFF (₹599)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – Looksmaxxing Glow Kit for ₹599 instead of ₹1,225. Helps remove dirt and refresh skin daily.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Winter Essentials Kit for Men
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              56% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – Winter Essentials Kit for ₹999 instead of ₹2,273. Helps reduce dark spots and nourish skin.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Summer Essentials Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              61% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Summer Essentials Combo for ₹999 instead of ₹2,592. Supports tan removal and seasonal skincare.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Ape-X Prime 3-in-1 Trimmer
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              33% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – 3-in-1 trimmer with 6000 RPM motor for ₹999 instead of ₹1,499. For beard, hair and body.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Gabru Styling Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              49% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – Gabru Styling Kit for ₹999 instead of ₹1,969. Value combo for daily hair styling.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Beard Care Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              43% OFF (₹649)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Beard Care Combo for ₹649 instead of ₹1,149. Essentials for regular beard grooming.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Winter Skin &amp; Hair Care Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              56% OFF (₹599)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Coupon Code – Winter Skin &amp; Hair Care Combo for ₹599 instead of ₹1,373. Helps reduce flakes and dryness.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Winter Glow Kit
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              42% OFF (₹999)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Promo Code – Winter Glow Kit for ₹999 instead of ₹1,723. Men&apos;s seasonal skincare offer.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Bubblegum Lip Balm
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              16% OFF (₹249)
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Beardo Discount Code – Bubblegum Lip Balm for ₹249 instead of ₹299. Helps heal cracked lips for daily use.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All Users
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                How to use a Beardo coupon code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Pick your products on the Beardo store and add them to your cart.</li>
                <li>Open the cart or checkout page and find the box for a coupon or promo code.</li>
                <li>Paste the code and apply it.</li>
                <li>Check that the discount line appears and the total has dropped.</li>
                <li>Complete the payment only after the lower price shows.</li>
              </ol>

              <p>
                If the code is rejected, read the terms on the offer card. A code often applies only above a minimum cart value, only to certain products, or only for a limited period.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                What kinds of Beardo offers can you find here?
              </h3>

              <p>
                Beardo offers usually come in four forms: a code at checkout, a combo or gift box priced below its separate parts, a sitewide sale, and a first-order offer. A discount code is the checkout type. A combo is not a code, it is a bundle price, so it can sit alongside a code only if the terms allow it.
              </p>

              <p>
                When you compare a combo with buying items one by one, add up the separate prices yourself. A combo is only a saving when you would have bought most of its contents anyway.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                About Beardo: who makes it and why that matters
              </h3>

              <p>
                Beardo is a men&apos;s grooming brand from Ahmedabad. Sources differ on whether it started in 2015 or 2016, and its founders are named as Ashutosh Valani and Priyank Shah. Marico bought a 45% stake in 2017 and the remaining 55% in 2020. Business Standard reports that it began as a direct-to-consumer brand with two products, a beard oil and a beard wash.
              </p>

              <p>
                Marico has since folded the Beardo business into the parent company, which one trade report put at a Rs 214-crore business. For a shopper, the practical point is that you are buying from an established brand with a registered customer care line, so keep your order number and use the brand&apos;s own support for returns.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Beardo hair wax, hair serum and hair spray: how to choose
              </h3>

              <p>
                These three do different jobs, and picking by the job saves money.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">What it is for</th>
                      <th className="p-4 font-bold">Format seen on Beardo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Beardo hair wax</td>
                      <td className="p-4">Shape and hold with a controlled finish</td>
                      <td className="p-4">Crystal Strong Hold, Hair Clay Matte, Creme Power Styling Wax</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Beardo hair serum</td>
                      <td className="p-4">Smooth, shine and manage frizz</td>
                      <td className="p-4">Hair Serum with Argan Oil, 50 ml</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Beardo hair spray</td>
                      <td className="p-4">Fix a finished style for the day</td>
                      <td className="p-4">Strong Hold (192 ml), Insane Hold XXtra Strong (150 ml)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Wax gives you control while styling, a serum finishes the ends, and a spray locks the look. Using all three together is rarely needed, so start with the one that matches your hair length.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Beardo lip lightener: what to know before you buy
              </h3>

              <p>
                The Beardo lip lightener is a 7 g lip product made with sweet almond oil, sunflower oil, shea butter and mango butter, plus vitamins A, C and E, as per the brand&apos;s product description. It is meant to be used regularly, and results differ from person to person, so do not expect a quick change.
              </p>

              <p>
                Check the ingredients list first if you have allergies, and stop using it if your lips get irritated.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Before you pay: a short checklist
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Is the code valid for the products in your cart?</li>
                <li>Does the cart meet any minimum order value?</li>
                <li>Does the combo price beat adding the items one by one?</li>
                <li>Is the product size what you wanted, 30 ml, 50 ml, 100 ml or 200 ml?</li>
                <li>Does the checkout show the final total, including shipping?</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Beardo offers: common questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a working Beardo promo code today?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Offers expire quickly, so check the dates on each card on this page, then test the code in your cart. If the total does not change, the terms are not being met.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where do I enter a Beardo discount code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enter it in the coupon box at the cart or checkout page, then apply it and check the total.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Which Beardo product is best for a beginner?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A face wash, a beard oil and one styling product cover most routines. Pick the face wash by skin type, and the oil by beard length.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is the Beardo Mafia a perfume or a deo?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Beardo Mafia is sold as a perfume body spray and as a deo spray. Check the product title for the exact format and the bottle size before you order.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What is the difference between a body spray and an eau de parfum?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A body spray is lighter and cheaper for daily wear, and an eau de parfum is stronger, with a higher fragrance concentration, so it usually lasts longer.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does a code work with combos?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on the offer. Read the terms on the code, since many codes exclude combos or discounted items.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Choose the products first and use a Beardo coupon code only where the cart total actually drops. Check back here for fresh offers, since they change often.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Beardo Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Beardo Coupons", "Beard Oil Deals", "Hair Wax & Serum", "Beardo Combos", "Perfumes & Deo", "First Order Offers", "CouponsCrew Home"].map(tag => (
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
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">Use the code <span className="font-extrabold text-[#1A1A2E]">{activeModalCoupon.code}</span> at Beardo checkout for instant discounts.</p>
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
              <a href={AFFILIATE_URL} target="_blank" rel="nofollow noopener noreferrer" onClick={() => setShowModal(false)} className="w-full bg-[#5B4FBE] hover:bg-[#333333] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md">
                <span>Continue to Beardo</span>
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
