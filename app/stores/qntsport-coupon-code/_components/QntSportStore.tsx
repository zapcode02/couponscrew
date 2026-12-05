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

const AFFILIATE_URL = 'https://www.qntsport.in/';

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
                    Buying protein and supplements regularly adds up fast, and that's where a QNT Sport Coupon Code helps. Right now you can knock up to 55% off QNT's sports nutrition range. The standout is Creatine Monohydrate Powder at 54.5% off, while a few other selected supplements go as low as 54.56% off. Whey protein, pre-workout blends, wellness tablets and bundle packs are also part of the sale, and eligible orders earn Q Coins you can use later. Every code on this page was checked in November 2026. Looking for a QNT Sport Discount Code? Browse the offers below, pick the one that fits your cart, and apply it at checkout.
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
              className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563] bg-[#5B4FBE]/5 items-center justify-center p-8"
            >
              <img
                src="https://res.cloudinary.com/dqjlffxja/image/upload/v1796484509/qnt-sports-logo_rfvhro.webp"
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
    How to Use a QNT Sport Discount Code
  </h3>

  <ol className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-decimal list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Go to qntsport.in and sign in or create an account, so Q coins are credited to you.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Add products to your cart. Check the size, flavour and number of servings.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Open the cart and find the coupon or discount code field.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Enter the code and apply it, then check the discount appears in the total.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        If you have Q coins, see whether they can be applied, and whether they combine with the code.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Choose your payment method and place the order.
      </span>
    </li>
  </ol>

  <p className="mt-4 pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    If a QNT Sport coupon code fails, the usual reasons are: it's expired, it's for a different product range, your cart is below the minimum, or the product's markdown already excludes further codes.
  </p>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    How to Check Your QNT Product Is Genuine
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    Fake supplements are a concern for Indian buyers. A simple check for QNT:
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside">
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Match the FSSAI number. QNT's licence number, shown on qntsport.in, is 10017011004512. The same number appears on QNT's Flipkart listings; it should also be on your tub.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Buy from QNT's own stores on marketplaces, not unknown resellers offering prices far below the official site.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Check the seal, batch number and expiry before opening.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="text-[#2C2C40]">
        Contact QNT if unsure at +91 9711 879 978 or info@qntsport.in.
      </span>
    </li>
  </ul>
</div>

<div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Before You Buy: A Quick Health Note
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed">
    Protein powders, creatine and pre-workouts are supplements, not medicine. This page covers prices and offers, not nutrition or medical advice. Pre-workouts usually contain stimulants, so read the label. If you have a medical condition, take medication, are pregnant, or are buying for a teenager, check with a doctor or registered dietitian first, and follow the serving directions on the pack.
  </p>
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
          QNT Sport Promo Code: Offers on Whey, Isolate and Pre-Workout in India
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A QNT Sport promo code is a discount code for qntsport.in, QNT&apos;s official Indian website, that lowers the price of protein powders, pre-workouts and other supplements at checkout. When we checked in December 2026, the site wasn&apos;t showing a public code; savings came from heavy product-level markdowns and Q coins earned on orders. Comparing price per serving across channels saves more than any code.
          </p>

          <p>
            Last checked: 5 December 2026.
          </p>

          <div className="my-12 overflow-hidden rounded-[24px] border-2 border-gray-100 bg-white shadow-sm">
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse min-w-[850px]">
      <thead>
        <tr className="bg-[#5B4FBE]">
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Offer</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Discount</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Eligibility</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Key Conditions</th>
          <th className="p-5 text-[15px] font-black text-white uppercase tracking-wider">Applicable On</th>
        </tr>
      </thead>
      <tbody className="text-gray-600 font-bold text-[14px]">
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Hydravol & Creatine Deal</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 55% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; while stocks last</td>
          <td className="p-5 text-gray-500 align-middle">Hydravol Pre Workout & Creatine Monohydrate</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Storewide Nutrition Sale</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Up to 55% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select sports nutrition items</td>
          <td className="p-5 text-gray-500 align-middle">Popular QNT Sport nutrition products storewide</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Calcium Magnesium D3 Referral</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 52% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Referral Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply referral code; limited time</td>
          <td className="p-5 text-gray-500 align-middle">Calcium Magnesium D3 supplement</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Liver Cleanser Referral</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 45% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">Referral Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply referral code; limited time</td>
          <td className="p-5 text-gray-500 align-middle">Liver Cleanser wellness supplement</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Nutrition Combo Deal</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 43% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Bundle discount; while stocks last</td>
          <td className="p-5 text-gray-500 align-middle">QNT Sport Nutrition Combo pack</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Nitrapure Whey Discount</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 28% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply discount code; limited time</td>
          <td className="p-5 text-gray-500 align-middle">Nitrapure Whey protein</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Iso Ripped Whey Isolate</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 24% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Limited time; select flavors</td>
          <td className="p-5 text-gray-500 align-middle">Iso Ripped Whey Isolate & Kesar Malai Kulfi</td>
        </tr>
        <tr className="border-b border-gray-200 hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Prime Whey Flavors</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 22% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply code/voucher; select flavors</td>
          <td className="p-5 text-gray-500 align-middle">Prime Whey Kesar Kaju Pista & Double Chocolate</td>
        </tr>
        <tr className="hover:bg-gray-50/50 transition-colors">
          <td className="p-5 text-black font-black align-middle">Prime Whey Coffee</td>
          <td className="p-5 text-[#5B4FBE] font-black align-middle whitespace-nowrap">Flat 18% OFF</td>
          <td className="p-5 text-gray-500 align-middle whitespace-nowrap">All Users</td>
          <td className="p-5 text-gray-500 align-middle">Apply promo code; limited time</td>
          <td className="p-5 text-gray-500 align-middle">Prime Whey Coffee flavor</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          <div>
            <div className="space-y-4 text-slate-700">
              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                What Is QNT Sport?
              </h3>

              <p>
                QNT (Quality Nutrition Technology) is a sports nutrition brand that describes itself as European and sold in over 60 countries. Its Indian arm, QNT Sport India Private Limited, is based in Gurugram and runs qntsport.in. People often search for it as &quot;qntsports&quot;; the official address is qntsport.in.
              </p>

              <p>
                The range covers whey and isolate protein, mass gainers, pre-workout, post-workout and combos, with lines such as Prime Whey, ISO Ripped, Nitrapure and Hydravol.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Current QNT Sport Offers
              </h3>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer type</th>
                      <th className="p-4 font-bold">What we saw</th>
                      <th className="p-4 font-bold">Where</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Product markdowns</td>
                      <td className="p-4">Hydravol Pre Workout 400g at ₹1,499 (listed at ₹3,299); Creatine Monohydrate 250g at ₹1,001 (listed at ₹2,199)</td>
                      <td className="p-4">qntsport.in</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Q coins</td>
                      <td className="p-4">Earned on purchases; for example, Hydravol showed 66 Q coins</td>
                      <td className="p-4">qntsport.in</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Multi-buy discount</td>
                      <td className="p-4">Buy 3 items, save 3%; buy 4 or more, save 5%</td>
                      <td className="p-4">QNT&apos;s Flipkart store</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Public promo code</td>
                      <td className="p-4">None showing on the homepage</td>
                      <td className="p-4">qntsport.in</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Read &quot;% off&quot; carefully. A 54% discount sounds big, but it&apos;s measured against the listed MRP, not against what the product usually sells for. The useful number is what you pay per serving, covered below.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Prime Whey vs ISO Ripped: Which One Should You Buy?
              </h3>

              <p>
                These are QNT&apos;s two best-known proteins, and they&apos;re often confused because Prime Whey listings mention &quot;isolate&quot;. QNT&apos;s own seller answers clarify the difference: Prime Whey is a blend of whey concentrate, isolate and hydrolysate, while ISO Ripped is 100% whey isolate.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold"></th>
                      <th className="p-4 font-bold">Prime Whey</th>
                      <th className="p-4 font-bold">ISO Ripped</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Protein type</td>
                      <td className="p-4">Blend: concentrate + isolate + hydrolysate</td>
                      <td className="p-4">100% whey isolate</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Protein per serving</td>
                      <td className="p-4">25g</td>
                      <td className="p-4">32g</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Serving size</td>
                      <td className="p-4">About 33–36g</td>
                      <td className="p-4">40g</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">How QNT positions it</td>
                      <td className="p-4">Lean muscle building</td>
                      <td className="p-4">Lean muscle with fat loss goals</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Pick it if...</td>
                      <td className="p-4">You want everyday protein at a lower cost</td>
                      <td className="p-4">You want more protein per scoop from isolate</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Cost per Serving: The Number That Matters
              </h3>

              <p>
                Using prices listed during our research, here&apos;s what you pay for the protein itself:
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Product and where</th>
                      <th className="p-4 font-bold">Price</th>
                      <th className="p-4 font-bold">Servings</th>
                      <th className="p-4 font-bold">Cost per serving</th>
                      <th className="p-4 font-bold">Cost per 100g of protein</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Prime Whey 2kg, Flipkart</td>
                      <td className="p-4">₹4,736</td>
                      <td className="p-4">About 58</td>
                      <td className="p-4">About ₹81</td>
                      <td className="p-4">About ₹326</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Prime Whey 1kg, HealthKart</td>
                      <td className="p-4">₹3,449</td>
                      <td className="p-4">27</td>
                      <td className="p-4">About ₹128</td>
                      <td className="p-4">About ₹511</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">ISO Ripped 1kg, Flipkart</td>
                      <td className="p-4">₹3,611</td>
                      <td className="p-4">25</td>
                      <td className="p-4">About ₹144</td>
                      <td className="p-4">About ₹451</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Two things stand out. The larger Prime Whey pack is far cheaper per gram of protein than the 1kg pack. And the same product can cost very different amounts depending on pack size and seller. Prices change daily, so redo this sum with today&apos;s numbers: price ÷ servings, then divide by protein per serving.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Where to Buy QNT in India
              </h3>

              <p>
                QNT sells through its own website and through marketplaces. On the marketplaces we checked, products were sold by QNT itself.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Channel</th>
                      <th className="p-4 font-bold">Seller</th>
                      <th className="p-4 font-bold">Worth knowing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">qntsport.in</td>
                      <td className="p-4">QNT Sport India</td>
                      <td className="p-4">Full range, Q coins, combos</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Flipkart</td>
                      <td className="p-4">QNTINDIA (QNT&apos;s own store)</td>
                      <td className="p-4">Multi-buy discount; listings we saw said &quot;No Returns Allowed&quot;; cash on delivery shown</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">HealthKart</td>
                      <td className="p-4">QNT Sport India Pvt Ltd</td>
                      <td className="p-4">One QNT combo we checked showed a 7-day return policy</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Returns differ by channel. Before buying a big tub, check the return terms on the exact listing. Supplements are often non-returnable once opened, and some marketplace listings don&apos;t allow returns at all.
              </p>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            QNT Sport Promo Code FAQs
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a QNT Sport promo code right now?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                No public code was showing on qntsport.in when we checked on 5 December 2026. The site was offering product markdowns and Q coins instead. Check this page for new codes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is qntsport.in the official QNT website in India?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Yes. qntsport.in describes itself as the official Indian portal for QNT and is run by QNT Sport India, based in Gurugram.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                What&apos;s the difference between QNT Prime Whey and ISO Ripped?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Prime Whey is a blend of whey concentrate, isolate and hydrolysate with 25g protein per serving. ISO Ripped is 100% whey isolate with 32g protein per 40g serving.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is QNT cheaper on Flipkart or the official site?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on the product and day. Compare cost per serving, not the discount percentage, and include any multi-buy offer or Q coins.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I return QNT protein?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It depends on where you buy. Some QNT Flipkart listings don&apos;t allow returns, while a HealthKart QNT combo showed a 7-day return policy. Check the policy on your listing before ordering.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                How do I know if QNT whey is original?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Check that the FSSAI number 10017011004512 is printed on the pack, buy from QNT&apos;s own store or listings, and inspect the seal and batch details.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            A QNT Sport promo code is a bonus. Picking the right protein for your goal, buying the larger pack and comparing cost per serving across qntsport.in, Flipkart and HealthKart will usually save you more. For other sports nutrition brands, see our MuscleBlaze coupon codes and the exercise and fitness category.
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
            {["QNT Sport Coupons", "Prime Whey Offers", "ISO Ripped Deals", "Hydravol Pre Workout", "Creatine Monohydrate", "Q Coins Rewards", "CouponsCrew Home"].map(tag => (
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
