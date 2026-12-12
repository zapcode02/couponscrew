'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
import { Coupon, QNT_SPORT_COUPONS } from './qntSportCoupons';

export type { Coupon };

const AFFILIATE_URL = 'https://www.qntsport.in/?utm_campaign=external_partnership&utm_medium=referral&utm_source=couponscrew';

export default function QntSportStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);

  const coupons: Coupon[] = QNT_SPORT_COUPONS;

  const handleCopyCode = (coupon: Coupon) => {
    navigator.clipboard.writeText(coupon.code);
    setCopiedCode(coupon.code);
    setActiveModalCoupon(coupon);
    setShowModal(true);
    setTimeout(() => {
      setCopiedCode(null);
    }, 3000);
  };

  const handleGetDeal = () => {
    window.open(AFFILIATE_URL, '_blank', 'noopener,noreferrer');
  };

  const faqs = [
    {
      q: 'What is the best QNT Sport coupon code right now?',
      a: 'As of December 2026, SAVE10 gives 10% off sitewide — that\'s the best available code right now. Check this page regularly as we update QNT Sport promo codes whenever new offers go live.'
    },
    {
      q: 'How do I apply a QNT Sport coupon code?',
      a: 'Add your chosen products to the cart on qntsport.in, proceed to checkout, and enter the coupon code in the promo/discount code field before completing payment. The discount will be applied to your order total.'
    },
    {
      q: 'Does QNT Sport offer free shipping?',
      a: 'Shipping policy details may vary. Check qntsport.in for the latest information on delivery charges and free shipping thresholds.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      {/* BREADCRUMBS & HERO */}
      <section className="w-full bg-[#FFFFFF] pt-6 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs md:text-sm text-[#4A4A6A] select-none mb-6">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors font-medium">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href="/stores" className="hover:text-[#5B4FBE] transition-colors font-medium">Stores</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-[#5B4FBE] font-semibold">QNT Sport Coupon Code</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-3">
                  <a
                    href={AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="w-28 h-28 bg-white border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0"
                  >
                    <img
                      src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796484509/qnt-sports-logo_rfvhro.webp"
                      alt="QNT Sport Logo"
                      className="w-full h-auto object-contain"
                    />
                  </a>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.5 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                <div className="flex-1 space-y-4">
                  <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">QNT Sport Coupon Codes</h1>
                  </div>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
  Power up your fitness routine with a <strong>QNT Sport Coupon Code</strong> and enjoy <strong>savings of up to 29.08% on Nitrapure Whey Protein</strong>, plus <strong>24.99% off Prime Whey Triple Blend</strong> and <strong>24.38% off ISO Ripped Whey Isolate Protein</strong>. For even bigger savings, apply the <strong>Crew7</strong> coupon code to get an <strong>extra 7% off on every product</strong>. These verified offers are regularly updated for Dec 2026, making it easy to save on whey protein, workout nutrition, and recovery supplements with a trusted <strong>QNT Sport Discount Code</strong>.
</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a
                  href={AFFILIATE_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="bg-[#FF5722] hover:bg-[#E64A19] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  <span>Visit QNT Sport</span>
                  <ExternalLink size={16} />
                </a>

                <a
                  href="https://www.google.com/preferences/source?q=couponscrew.com"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center hover:opacity-90 transition-opacity active:scale-95"
                >
                  <img
                    src="https://res.cloudinary.com/dqjlffxja/image/upload/v1788011120/google-preferred-sources-561_m6yj79.webp"
                    alt="Google Preferred Source"
                    className="h-[56px] w-auto object-contain"
                  />
                </a>
              </div>
            </div>

            <a
              href={AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5 items-center justify-center"
            >
              <img
                src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797078526/qntsport-promo-code_fuiihn.webp"
                alt="QNT Sport Offers"
                className="object-contain w-full h-full"
              />
            </a>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0">
              <Tag size={18} />
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">1+</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#FFF2ED] text-[#FF5722] rounded-2xl flex items-center justify-center shrink-0">
              <TrendingUp size={18} />
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 10%</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-lg font-black">₹</span>
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">₹100+</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">You Can Save</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">100%</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Verified Offers</div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <main className="flex-1 space-y-10 order-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E8F0] select-none">
              <div>
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">QNT Sport Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified QNT Sport coupon codes & offers.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;
                return (
                  <div
                    key={coupon.id}
                    className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden"
                  >
                    <div className="flex flex-row items-stretch">
                      <div className="w-24 sm:w-32 lg:w-40 bg-[#5B4FBE] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0">
                        <div className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>
                        <div className="absolute -right-3 -bottom-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>
                        <span className="text-[9px] sm:text-[11px] uppercase tracking-[1px] font-medium opacity-90 text-center">{coupon.badgeType || 'UP TO'}</span>
                        <span className="text-xl sm:text-3xl lg:text-[38px] font-black leading-none tracking-tight my-1.5 text-center">
                          {coupon.badge ? coupon.badge.replace('UP TO ', '').replace('FLAT ', '') : '10%'}
                        </span>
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
                            <button
                              onClick={() => setExpandedCouponId(isExpanded ? null : coupon.id)}
                              className="mt-3 flex items-center gap-1 text-xs sm:text-sm font-bold text-[#5B4FBE] hover:opacity-80 w-fit transition-opacity"
                            >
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
                          <button
                            onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())}
                            className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${isCopied ? 'bg-green-600 text-white' : 'bg-[#FF5722] hover:bg-[#E64A19] text-white'}`}
                          >
                            {isCopied ? 'Copied!' : 'Get Deal'}
                          </button>
                          {coupon.code && (
                            <div className="w-full border-2 border-dashed border-[#5B4FBE]/40 bg-[#5B4FBE]/5 rounded-2xl py-3 px-4 flex items-center justify-between shadow-sm">
                              <span className="font-mono font-black text-base sm:text-lg tracking-wider text-[#0B1A30]">{coupon.code}</span>
                              <button onClick={() => handleCopyCode(coupon)} className="text-xs sm:text-sm font-bold text-[#5B4FBE] hover:underline flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-[#5B4FBE]/20 shadow-xs">
                                {isCopied ? 'Copied!' : 'Copy'}
                              </button>
                            </div>
                          )}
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
    How to Use the QNT Sport Coupon Code Crew7
  </h3>

  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside mb-4">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the QNT India online store and add your products to the cart.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Go to the cart or checkout page and find the coupon or promo code box.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Type Crew7 and apply it.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check that the 7% discount appears in the order summary.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Complete your payment.
      </span>
    </li>
  </ol>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Generally only one promo code works per order, so if you have another code, compare the two before you apply either. Confirm the 7% line is in the order summary before you pay, and do not assume it applied.
  </p>
</div>


<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Check These Before You Buy Discounted Supplements
  </h3>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Expiry date:</span>{" "}
      <span className="text-[#2C2C40]">
        Check it on the pack. One Apollo listing showed a June 2027 expiry, and a Flipkart listing gave a 24-month shelf life.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Seller:</span>{" "}
      <span className="text-[#2C2C40]">
        Buy from QNT's own store or a seller named as QNT Sport India, not an unnamed third party.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Country of origin:</span>{" "}
      <span className="text-[#2C2C40]">
        Listings differ. HealthKart and Flipkart show India for some products, and Apollo and 1mg show Belgium. Read the label on your pack.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Your health:</span>{" "}
      <span className="text-[#2C2C40]">
        This page is not medical advice. If you have a medical condition or take medication, ask your doctor before starting a supplement.
      </span>
    </li>
  </ul>
</div>


          </aside>
        </div>
      </section>

      {/* EDITORIAL + FAQ */}
      
      
      <section className="py-24 bg-[#f5f5f5]">
  <div className="container mx-auto px-4 max-w-7xl">
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20">

      {/* Main Content Column */}
      <div className="prose max-w-none">
        
        {/* Main Title - Top Heading in H2 */}
        <h2 className="text-3xl font-black text-black mb-10 leading-tight italic">
          QNT Sport Coupon Code: Use Crew7 for 7% Off Every Product
        </h2>

        <div className="overflow-x-auto my-8">
  <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden min-w-[680px]">
    <thead>
      <tr className="bg-[#5B4FBE] text-white">
        <th className="p-4 font-bold text-sm">Product &amp; Pack</th>
        <th className="p-4 font-bold text-sm whitespace-nowrap">Offer Price</th>
        <th className="p-4 font-bold text-sm whitespace-nowrap">Coupon Code</th>
        <th className="p-4 font-bold text-sm">Offer Highlights</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
      <tr>
        <td className="p-4 font-semibold text-gray-900">ISO Ripped Whey Isolate (Strawberry Banana, 2 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹9,300.50 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹12,299</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 24.38% + 246 Q Coins + extra 7% off</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey Triple Blend Isolate (Kesar Kaju Pista, 4 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹13,801.09 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹18,399</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 24.99% + extra 7% off for gym &amp; long-term needs</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">Prime Whey Triple Blend Isolate (Coffee, 2 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹7,700.60 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹9,399</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 18.07% + extra 7% off for post-workout recovery</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey Triple Blend Isolate (Hazelnut Coffee, 2 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹7,300.20 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹9,399</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 22.33% + 188 Q Coins + extra 7% off</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">Nitrapure Whey Protein (Choco-Badam, 1 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹3,899.89 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹5,499</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 29.08% + 102 Q Coins + extra 7% off</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey + Pump Combo (Kesar Kaju Pista + Orange, 2 KG + 450 ML)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹7,899.71 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹9,948</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 20.59% + 199 Q Coins + extra 7% off</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">Prime Whey Triple Blend Isolate (Coffee, 4 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹13,801.09 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹18,399</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 24.99% + 368 Q Coins + extra 7% off</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey Triple Blend Isolate (Irish Chocolate, 1 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹3,850.24 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹4,799</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 19.77% + 96 Q Coins + extra 7% off</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">Prime Whey (Kesar Kaju Pista, 500 G)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹1,875.25 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹2,499</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 24.96% + 50 Q Coins + extra 7% off</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey Coffee (500 G)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹2,049.47 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹2,199</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 6.8% limited-time deal + 44 Q Coins + extra 7% off</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">ISO Ripped Whey Isolate (Kesar Malai Kulfi, 2 KG)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹9,300.50 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹12,299</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 24.38% + 246 Q Coins + extra 7% off</td>
      </tr>
      <tr className="bg-gray-50/50">
        <td className="p-4 font-semibold text-gray-900">Prime Whey + Pump Combo (Irish Chocolate + Peach, 2 KG + 450 ML)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹8,300.61 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹9,948</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 16.56% + 199 Q Coins + extra 7% off</td>
      </tr>
      <tr>
        <td className="p-4 font-semibold text-gray-900">Prime Whey + Pump Combo (Hazelnut Coffee + Peach, 2 KG + 450 ML)</td>
        <td className="p-4 font-bold text-[#FF9900] whitespace-nowrap">
          ₹7,899.71 <span className="text-xs font-semibold text-gray-400 line-through ml-1">₹9,948</span>
        </td>
        <td className="p-4 whitespace-nowrap">
          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-extrabold tracking-wide bg-[#F3F0FF] text-[#5B4FBE]">
            Crew7
          </span>
        </td>
        <td className="p-4 text-gray-600">Save 20.59% + 199 Q Coins + extra 7% off</td>
      </tr>
    </tbody>
  </table>
</div>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            The qntsport coupon code Crew7 gives you 7% off every product on CouponsCrew&apos;s offer. Enter it in the coupon box at checkout on QNT&apos;s online store, and check that the 7% shows in your order summary before you pay. QNT is a Belgian sports nutrition brand that sells whey protein and other supplements in India, and its discounts come from several places, so it helps to know which one you are using.
          </p>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                QNT Sport Discount Code at a Glance
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Detail</th>
                      <th className="p-4 font-bold">Crew7</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Discount</td>
                      <td className="p-4">7% off every product</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Where</td>
                      <td className="p-4">QNT&apos;s own online store</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">How</td>
                      <td className="p-4">Enter at checkout in the coupon box</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Offer from</td>
                      <td className="p-4">CouponsCrew</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Stacking</td>
                      <td className="p-4">Check the cart total before paying</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                QNT Sport Promo Code: Why Public Lists Disagree
              </h3>

              <p>
                Coupon sites list QNT codes that range from 7% to 35%, and many of them are named after individual creators. QNT also runs separate regional stores. Coupon trackers list the Belgian store (qntsport.com) and the India store (qntsport.in) as different stores with different codes. A code found on a list for one store may not work on the other, so use a code from a source that names the India store, as this page does.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where to Buy QNT in India: Returns Differ
              </h3>

              <p>
                QNT is sold on its own site and on several marketplaces. The offers differ, and so do the return rules, which matters for a supplement you have not tried.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Where</th>
                      <th className="p-4 font-bold">What the listings I checked show</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">QNT online store</td>
                      <td className="p-4">Crew7 applies here</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">HealthKart</td>
                      <td className="p-4">Sold by QNT Sport India Private Limited, free shipping, cash on delivery, 7-day return policy</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Flipkart</td>
                      <td className="p-4">Seller listed as QNTINDIA, cash on delivery, &quot;No Returns&quot; on the listings I checked</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Apollo Pharmacy</td>
                      <td className="p-4">Marketed by Qnt Sport India Pvt Ltd, listed as not returnable</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Marketplaces run their own price and offer systems. Crew7 is for QNT&apos;s own store checkout, so on a marketplace compare the final price instead.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Which QNT Whey Fits You: Protein Per Serving
              </h3>

              <p>
                Listing data from the marketplaces gives you a clear way to compare products before you use the code.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">What the listing says</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">QNT Prime Whey</td>
                      <td className="p-4">A blend of whey concentrate and whey isolate, 25g protein per serving</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">QNT Light Digest Whey</td>
                      <td className="p-4">24g protein in a 36.33g serving, vegetarian</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">QNT Nitrapure Whey</td>
                      <td className="p-4">28g protein per scoop, 70% protein per serving</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">QNT Metapure Zero Carb</td>
                      <td className="p-4">Ultra-filtered whey isolate, vegetarian, gluten-free</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Flavours include Belgian Chocolate, Choco Badam and Kesar Malai Kulfi.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Real QNT Listing Prices (HealthKart and Flipkart)
              </h3>

              <p>
                These show what the brand&apos;s listed discounts look like before any coupon. Prices change, so treat them as a snapshot.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product</th>
                      <th className="p-4 font-bold">MRP</th>
                      <th className="p-4 font-bold">Listed price</th>
                      <th className="p-4 font-bold">Listed discount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">QNT Nitrapure Whey, 1 kg, Choco Badam (HealthKart)</td>
                      <td className="p-4">₹5,099</td>
                      <td className="p-4">₹3,099</td>
                      <td className="p-4">39%</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">QNT Nitrapure Whey, 4.4 lb, Kesar Malai Kulfi (HealthKart)</td>
                      <td className="p-4">₹9,499</td>
                      <td className="p-4">₹6,499</td>
                      <td className="p-4">31%</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">QNT Light Digest Whey, 4.4 lb, Belgian Chocolate (HealthKart)</td>
                      <td className="p-4">₹8,399</td>
                      <td className="p-4">₹5,899</td>
                      <td className="p-4">about 30%</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">QNT Prime Whey, 4 kg, Coffee (Flipkart)</td>
                      <td className="p-4">₹15,899</td>
                      <td className="p-4">₹9,800</td>
                      <td className="p-4">38%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Whether Crew7 stacks on top of a sale price depends on the checkout, so look at the cart total.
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
                What is the QNT Sport coupon code on this page?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It is Crew7, which gives 7% off every product on QNT&apos;s online store through CouponsCrew.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I use Crew7 on Flipkart or HealthKart?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Crew7 is for QNT&apos;s own checkout. Marketplaces have their own prices and offers, so compare the final price there.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does QNT sell in India officially?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. HealthKart lists QNT Sport India Private Limited as the seller, and QNT also has its own India store.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Why does a QNT code from another site fail?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Codes are often tied to a specific store, a creator or a time window. The Belgian and India stores appear as separate listings on coupon trackers, so a code from one list may not work on the other.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I return QNT products?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on where you buy. The HealthKart listings I checked show a 7-day return policy, while the Flipkart and Apollo listings show no returns.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Crew7 gives you 7% off on QNT&apos;s own store, and the sale prices on marketplaces are a separate way to save. Read the cart total, check the expiry date and buy from a seller named as QNT.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular QNT Sport Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["QNT Sport Coupons", "Crew7 Code", "QNT Prime Whey", "QNT Nitrapure Whey", "QNT Light Digest Whey", "Metapure Zero Carb", "CouponsCrew Home"].map(tag => (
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

      {/* MODAL */}
      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-xs select-none">
          <div className="bg-white rounded-3xl border border-[#E8E8F0] shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <Check size={28} className="stroke-[3]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at QNT Sport checkout for instant discounts.
              </p>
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
              <a
                href={AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                onClick={() => setShowModal(false)}
                className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>Continue to QNT Sport</span>
                <ExternalLink size={14} />
              </a>
              <button onClick={() => setShowModal(false)} className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer">
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
