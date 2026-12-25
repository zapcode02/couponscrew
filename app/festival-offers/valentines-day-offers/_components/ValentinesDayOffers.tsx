'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { VALENTINESDAY_OFFERS_DATA } from './valentinesDayOffersData';
import {
  LayoutGrid, Store, Sparkles, ShoppingBag, AlertCircle, ShieldCheck,
  HelpCircle, BookOpen, ChevronRight, ChevronDown,
  ArrowRight, Gift, Plus, ExternalLink, Star,TrendingUp ,CheckCircle2,
} from 'lucide-react';

export default function ValentinesDayOffers() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  const getCategoryBadgeClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('fashion')) return 'text-pink-700 bg-pink-100';
    if (cat.includes('gift')) return 'text-purple-700 bg-purple-100';
    if (cat.includes('beauty')) return 'text-rose-700 bg-rose-100';
    if (cat.includes('flower')) return 'text-red-700 bg-red-100';
    return 'text-gray-700 bg-gray-100';
  };
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); setTimeout(() => setSubscribed(false), 3000); }
  };
  const toggleAccordion = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#4A4A6A] font-sans antialiased">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <section className="w-full pt-6 pb-12">
          <div className="max-w-8xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">{"Valentine's Day Deals 2027 – Sale Offers & Coupon Codes for February 14"}</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    {"Valentine's Day 2027 falls on Sunday, February 14, 2027. The date is fixed every year, and in 2027 it lands on a weekend, which makes the lead-up week and the Saturday before especially busy for gifting and dining. In India and several other markets, the celebration runs across Valentine's Week, from Rose Day on February 7 through Valentine's Day on February 14. Brands run offers across the whole week, with a new theme on most days. This page covers verified Valentine's Day 2027 deals and coupon codes from stores listed on CouponsCrew, updated as offers go live."}
                  </p>
                </div>
              </div>
              <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm min-h-[300px]">
                <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1789520336/Valentine_s_Day_o83qso.webp" alt="Valentine's Day Offers 2026" className="absolute inset-0 w-full h-full object-cover z-0" />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col gap-1">
              {[
                { href: '/stores/categories', icon: <LayoutGrid className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />, label: 'Categories' },
                { href: '/stores', icon: <Store className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />, label: 'Stores' },
                { href: '/products', icon: <ShoppingBag className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />, label: 'Product Deals' },
                { href: '/festival-offers', icon: <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />, label: 'Festival Offers' },
                { href: '/blog', icon: <BookOpen className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />, label: 'Blog' },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                  {item.icon}<span>{item.label}</span>
                </Link>
              ))}
            </div>
            <div className="bg-[#F0EEFF] rounded-2xl p-4 border border-purple-100 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-purple-200/70 text-[#5B4FBE] flex items-center justify-center"><Gift className="w-5 h-5" /></div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">Never Miss a Festival Deal!</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Get the latest offers, deals and updates directly in your inbox.</p>
              </div>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-purple-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B4FBE]" />
                <button type="submit" className="w-full py-2 bg-[#5B4FBE] hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm"><span>Subscribe</span><ArrowRight className="w-3.5 h-3.5" /></button>
              </form>
              {subscribed && <p className="text-[11px] text-emerald-600 font-bold text-center">Subscribed successfully!</p>}
            </div>
          </aside>

          <div className="lg:col-span-9 space-y-8">
            <section id="top-offers" className="space-y-4 max-w-4xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center"><Star className="w-4 h-4 fill-blue-500" /></div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 leading-tight">{"Top Valentine's Day Offers 2026"}</h2>
                  <p className="text-xs text-gray-500">{"Handpicked Valentine's Day deals from top brands to help you save more this February 14."}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {VALENTINESDAY_OFFERS_DATA.map((offer) => (
                  <div key={offer.id} id={offer.id} className="bg-white rounded-3xl border border-gray-200 overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-all">
                    <div className="w-full md:w-48 bg-[#5B4FBE] text-white flex flex-col items-center justify-center p-6 text-center shrink-0 relative">
                      <span className="text-[11px] uppercase font-bold tracking-wider opacity-90">{offer.badgeType || 'UP TO'}</span>
                      <span className="text-4xl md:text-5xl font-black tracking-tight leading-none my-1">{offer.discountValue}</span>
                      <span className="text-xs font-bold uppercase tracking-wider">OFF</span>
                      <span className="text-[10px] uppercase font-medium tracking-wider opacity-80 mt-3">{offer.scopeText}</span>
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full"></div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-dashed border-gray-300">
                      <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getCategoryBadgeClass(offer.category)}`}>{offer.category}</span>
                          {offer.isVerified && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">VERIFIED</span>}
                        </div>
                        <h3 className="font-extrabold text-lg text-gray-900 leading-snug">{offer.title}</h3>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{offer.description}</p>
                        {offer.points && offer.points.length > 0 && (
                          <div className="mt-3">
                            <button type="button" onClick={() => toggleDetails(offer.id)} className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1 focus:outline-none cursor-pointer">
                              <span>View Details</span><ChevronDown className={`w-4 h-4 text-indigo-600 transition-transform duration-200 ${expandedOffers[offer.id] ? 'rotate-180' : ''}`} />
                            </button>
                            {expandedOffers[offer.id] && (
                              <div className="mt-3 pt-3 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                                {offer.points.map((pt, pIdx) => (
                                  <div key={pIdx} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0"></span><span>{pt}</span></div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-full md:w-64 p-6 flex flex-col items-center justify-center gap-4 bg-white shrink-0">
                      <img src={offer.brandLogo} alt={offer.brandName} className="h-9 w-auto object-contain max-w-[130px]" referrerPolicy="no-referrer" />
                      <div className="w-full space-y-2">
                        <a href={offer.dealUrl} target="_blank" rel="noopener noreferrer nofollow sponsored" className="w-full bg-[#FF5722] hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all">
                          <span>Get Deal</span><ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <Link href={`/stores/${offer.storeSlug ?? `${offer.brandName.toLowerCase().replace(/\s+/g, '-')}-coupon-code`}`} className="w-full bg-white border border-gray-200 text-[#5B4FBE] hover:bg-purple-50 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all">
                          <span>Visit Store</span><ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <section className="space-y-6 pt-4">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">{"Best Valentine's Day Deals by Top Brands"}</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">{"Discover exclusive Valentine's discounts and special offers from leading brands."}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'Amazon', slug: 'amazon-coupon-code', logoBg: '#EAF2FB', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg', discountLabel: 'Up to 70% OFF' },
              { name: 'Flipkart', slug: 'flipkart-coupon-code', logoBg: '#EBF2FE', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp', discountLabel: 'Up to 65% OFF' },
              { name: 'Myntra', slug: 'myntra-coupon-code', logoBg: '#FFF0F4', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp', discountLabel: 'Up to 60% OFF' },
              { name: 'Nykaa', slug: 'nykaa-coupon-code', logoBg: '#FDE9F1', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp', discountLabel: 'Up to 50% OFF' },
              { name: 'FNP', slug: 'fnp-coupon-code', logoBg: '#F0FDF4', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/fnp-logo_z9pqnm.webp', discountLabel: 'Up to 40% OFF' },
              { name: 'Swiggy', slug: 'swiggy-coupon-code', logoBg: '#FEF0E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp', discountLabel: 'Up to 35% OFF' },
              { name: 'Zomato', slug: 'zomato-coupon-code', logoBg: '#FFF0F0', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp', discountLabel: 'Up to 40% OFF' },
              { name: 'Puma', slug: 'puma-coupon-code', logoBg: '#F0F4FF', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp', discountLabel: 'Up to 45% OFF' },
            ].map((brand) => (
              <div key={brand.slug} className="bg-white border border-[#E8E8F0] rounded-2xl p-6 flex flex-col items-center text-center justify-between shadow-xs hover:shadow-md hover:border-purple-300 transition-all duration-200 group">
                <div className="flex flex-col items-center text-center w-full">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center p-3 mb-3 shadow-xs" style={{ backgroundColor: brand.logoBg }}>
                    <img src={brand.logoImage} alt={brand.name} className="max-h-full max-w-full object-contain rounded-xl" />
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] text-base mb-2 group-hover:text-[#5B4FBE] transition-colors">{brand.name}</h3>
                  <span className="inline-block bg-[#FFF0EB] text-[#FF5722] font-bold text-xs px-3.5 py-1 rounded-full mb-5">{brand.discountLabel}</span>
                </div>
                <Link href={`/stores/${brand.slug}`} className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1 transition-all shadow-xs">
                  <span>Get Deal</span><ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="flex justify-center pt-4">
            <Link href="/stores" className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3 sm:py-3.5 rounded-full border-2 border-[#5B4FBE] text-[#5B4FBE] font-extrabold text-sm sm:text-base bg-white hover:bg-blue-50/60 transition-all shadow-xs">
              <LayoutGrid className="w-5 h-5 text-[#5B4FBE]" /><span>View More Stores</span>
            </Link>
          </div>
        </section>

        <section className="py-16 border-t border-[#E8E8F0] font-sans">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-10 gap-10">

    {/* LEFT - MAIN EDITORIAL CONTENT (70%) */}
    <div className="lg:col-span-7 space-y-10">

      {/* ARTICLE BLOCK 1: Why Valentine's Day Is a Shopping Event */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Valentine&apos;s Day 2027 Overview</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Why Valentine&apos;s Day Is a Shopping Event
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Valentine&apos;s Day is one of the main gifting occasions of the first quarter. Flowers, chocolates, jewellery, fashion, perfume, and dinner bookings all see a sharp rise in demand in the days before February 14. Retailers respond with gift guides, bundle offers, and limited-time discount codes.
          </p>
          <p>
            Because delivery deadlines matter more for this occasion than for most, many shoppers buy early. Stores know this, so some of the strongest offers appear in the first week of February rather than on the day itself.
          </p>
          <p>
            <strong>Key shopping categories for Valentine&apos;s Day 2027:</strong>
          </p>
          <ul className="space-y-2 text-sm text-[#4A4A6A]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Flowers &amp; gifting – bouquets, gift hampers, personalised presents, cards</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Jewellery &amp; watches – rings, pendants, couple sets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Fashion &amp; clothing – date-night outfits, couple wear, footwear</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Beauty &amp; fragrance – perfume sets, skincare gift packs, makeup</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Chocolates &amp; food – chocolate boxes, desserts, cakes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Dining &amp; experiences – restaurant bookings, staycations, spa days</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Electronics &amp; gadgets – earbuds, smartwatches, portable speakers</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ARTICLE BLOCK 2: Valentine's Day 2027 Offers by Category */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Category Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Valentine&apos;s Day 2027 Offers by Category
        </h3>

        <div className="mt-6 space-y-5">
          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Flowers &amp; Gifting</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Flowers and gift sets are the core of Valentine&apos;s shopping. Florists, gifting platforms, and online stores run offers across the week, and personalised items such as printed photo gifts, engraved accessories, and custom cards are popular. Personalised orders need processing time, so they are best placed early.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Jewellery &amp; Watches</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Jewellery brands launch Valentine&apos;s collections and run promotions on rings, pendants, bracelets, and couple pieces. Watch and accessory brands run similar offers. Many jewellers also add free gift packaging or engraving during the week.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Fashion &amp; Clothing</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Fashion brands run Valentine&apos;s offers on date-night wear, couple outfits, and footwear. Some retailers highlight red and pink collections, and many run site-wide codes across the weekend.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Beauty &amp; Fragrance</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Perfume gift sets, skincare bundles, and makeup collections are standard Valentine&apos;s gifts. Beauty brands put together limited gift packs and run category-specific discount codes in the week before February 14.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Chocolates &amp; Food</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Chocolate boxes, desserts, cakes, and gourmet hampers see steady demand. Food delivery and cake-delivery platforms run Valentine&apos;s promo codes, and many offer same-day delivery for last-minute orders in larger cities.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Dining &amp; Experiences</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Restaurants release special Valentine&apos;s menus, and booking platforms run offers on table reservations. Staycations, spa packages, and couple experiences are also promoted. February 14 falls on a Sunday in 2027, so popular venues fill their slots early.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Electronics &amp; Gadgets</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Earbuds, smartwatches, phone accessories, and portable speakers are common gift picks. Electronics retailers run Valentine&apos;s promotions on audio and wearable products across the week.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 3: Valentine's Week 2027 Dates */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Valentine&apos;s Week</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Valentine&apos;s Week 2027 Dates
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F8FF] border-b border-[#E8E8F0]">
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">Day</th>
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">Date</th>
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">What to Expect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E8F0] text-[#4A4A6A]">
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Rose Day</td>
                <td className="py-3 px-4">Sunday, February 7, 2027</td>
                <td className="py-3 px-4">Flower and bouquet offers open</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Propose Day</td>
                <td className="py-3 px-4">Monday, February 8, 2027</td>
                <td className="py-3 px-4">Jewellery and ring promotions</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Chocolate Day</td>
                <td className="py-3 px-4">Tuesday, February 9, 2027</td>
                <td className="py-3 px-4">Chocolate, dessert, and cake offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Teddy Day</td>
                <td className="py-3 px-4">Wednesday, February 10, 2027</td>
                <td className="py-3 px-4">Soft toys and gift set promotions</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Promise Day</td>
                <td className="py-3 px-4">Thursday, February 11, 2027</td>
                <td className="py-3 px-4">Personalised gifts and keepsakes</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Hug Day</td>
                <td className="py-3 px-4">Friday, February 12, 2027</td>
                <td className="py-3 px-4">Fashion and lifestyle offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Kiss Day</td>
                <td className="py-3 px-4">Saturday, February 13, 2027</td>
                <td className="py-3 px-4">Beauty, fragrance, and dining offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Valentine&apos;s Day</td>
                <td className="py-3 px-4">Sunday, February 14, 2027</td>
                <td className="py-3 px-4">Main day; last-minute gifts and dining offers</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ARTICLE BLOCK 4: Valentine's Day 2027 Sale Dates */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Sale Schedule</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Valentine&apos;s Day 2027 Sale Dates
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F8FF] border-b border-[#E8E8F0]">
                <th className="py-3 px-4 font-bold text-[#1A1A2E] w-2/5">Period</th>
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">What to Expect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E8F0] text-[#4A4A6A]">
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Late January 2027</td>
                <td className="py-3 px-4">Early gift guides and pre-sale offers from select stores</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Monday–Friday, February 1–5, 2027</td>
                <td className="py-3 px-4">Main sale window opens; best time to order personalised gifts</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Saturday–Sunday, February 6–7, 2027</td>
                <td className="py-3 px-4">Valentine&apos;s Week begins; offers across gifting and flowers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Monday–Saturday, February 8–13, 2027</td>
                <td className="py-3 px-4">Peak offer period; delivery cut-offs start to apply</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Sunday, February 14, 2027</td>
                <td className="py-3 px-4">Valentine&apos;s Day; e-gift cards and dining offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Monday, February 15, 2027 onwards</td>
                <td className="py-3 px-4">Post-Valentine&apos;s clearance on gift sets and chocolates</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ARTICLE BLOCK 5: How to Use Valentine's Day Coupon Codes */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Coupon Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to Use Valentine&apos;s Day Coupon Codes
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <ol className="list-decimal list-inside space-y-2">
            <li>Find a verified Valentine&apos;s Day coupon code on this page or the relevant store page on CouponsCrew.</li>
            <li>Add items to your cart on the store&apos;s website or app.</li>
            <li>Enter the coupon code at checkout in the promo or discount code field.</li>
            <li>Confirm the discount applies before completing payment.</li>
          </ol>

          <div className="bg-[#F0EEFF] border border-[#5B4FBE]/20 rounded-2xl p-4 mt-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#5B4FBE] shrink-0 mt-0.5" />
            <p className="text-xs font-bold text-[#5B4FBE] leading-relaxed">
              Some Valentine&apos;s Day discounts apply automatically at checkout without a code. Check the store&apos;s offer page before searching for a separate one.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 6: Tips for Getting the Best Valentine's Day Deals */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Shopping Tips</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Tips for Getting the Best Valentine&apos;s Day Deals
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Order early for delivery. Delivery slots for flowers, cakes, and gifts fill up in the last few days. Ordering in the first week of February avoids missed deadlines.
          </p>
          <p>
            Allow time for personalised gifts. Engraved and custom-printed items need production time on top of shipping. Add several days to the estimate.
          </p>
          <p>
            Book dining well ahead. With February 14 on a Sunday, restaurant tables go quickly. Reserve as soon as plans are fixed.
          </p>
          <p>
            Compare gift bundles with single items. A bundle can cost less than buying the same items separately, but check that every item in it is one you want.
          </p>
          <p>
            Keep e-gift cards in reserve. If you run out of time for physical delivery, e-gift cards and digital vouchers work right up to the day.
          </p>
        </div>
      </div>

      {/* ARTICLE BLOCK 7: About This Page */}
      <div className="bg-gradient-to-br from-[#1A1A2E] to-[#2D2570] rounded-3xl p-8 text-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-white/40 rounded-full block"></span>
          <span className="text-xs font-black text-white/60 uppercase tracking-widest">CouponsCrew</span>
        </div>
        <h3 className="text-2xl font-black text-white leading-tight">
          About This Page
        </h3>
        <div className="mt-4 space-y-3 text-sm text-white/75 leading-relaxed">
          <p>
            CouponsCrew updates this Valentine&apos;s Day page ahead of February each year. Coupon codes and offer details are verified at the time of publication. Availability, discount amounts, and code validity are set by each store and can change without notice.
          </p>
          <p>
            For store-specific Valentine&apos;s Day coupon codes, visit the relevant store page on CouponsCrew.
          </p>
          <p className="text-white font-black tracking-wide pt-2">
            Last updated: January 2027
          </p>
        </div>
      </div>

    </div>

    {/* RIGHT - SIDEBAR CARDS (30%) */}
    <div className="lg:col-span-3 space-y-5 lg:sticky lg:top-8 self-start">

      {/* SIDEBAR CARD 1 - Savings Stack */}
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
          <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#D97706]" />
            Valentine&apos;s Day Savings Stack
          </h3>
          <p className="text-xs text-[#4A4A6A] mb-4">Combine early gift offers, themed-day deals, and verified coupon codes.</p>

          <div className="space-y-2">
            {[
              { label: "1. Main Sale Window", desc: "February 1–5, 2027" },
              { label: "2. Peak Offer Period", desc: "February 8–13, 2027" },
              { label: "3. CouponsCrew Code", desc: "Verified before publication" }
            ].map((layer, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-[#F8F8FF] rounded-xl border border-[#E8E8F0]">
                <div>
                  <p className="text-xs font-bold text-[#1A1A2E]">{layer.label}</p>
                  <p className="text-[10px] text-[#4A4A6A]">{layer.desc}</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#D97706]" />
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#E8E8F0]">
              <span className="text-xs font-bold text-[#1A1A2E]">Valentine&apos;s Week?</span>
              <span className="text-xs font-black text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20 px-2 py-0.5 rounded-full">
                Feb 7–14
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar FAQ Accordion */}
        <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-extrabold text-[#1A1A2E] text-sm">Frequently Asked Questions – Valentine&apos;s Day Offers 2027</h3>
          </div>

          <div className="space-y-2">
            {[
              {
                q: "When is Valentine's Day 2027?",
                a: "Valentine's Day 2027 is on Sunday, February 14, 2027. The date is the same every year."
              },
              {
                q: "When does Valentine's Week start in 2027?",
                a: "Valentine's Week begins with Rose Day on Sunday, February 7, 2027, and ends with Valentine's Day on February 14. Each day has its own theme, and many brands tie offers to those themes."
              },
              {
                q: "When do Valentine's Day 2027 sales start?",
                a: "Most sales open in the first week of February, with some early offers appearing in late January. The heaviest promotions run from February 8 to February 14, 2027."
              },
              {
                q: "What are the most popular Valentine's Day gifts?",
                a: "Flowers, chocolates, jewellery, perfume, personalised gifts, and dinner bookings are among the most common choices. Fashion and electronics also see steady demand."
              },
              {
                q: "Is Valentine's Day a public holiday?",
                a: "No. Valentine's Day is not a public holiday in India, the US, the UK, or most other countries. In 2027 it falls on a Sunday."
              },
              {
                q: "Are Valentine's Day coupon codes valid for the whole week?",
                a: "Some codes cover the whole of Valentine's Week and others are limited to one themed day. Check the validity dates listed with each code before checkout."
              },
              {
                q: "How do I know if a Valentine's Day coupon code on CouponsCrew is still valid?",
                a: "CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order."
              }
            ].map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`border rounded-xl transition-all duration-300 ${isOpen ? 'border-[#D97706] bg-[#FFFBEB]' : 'border-[#E8E8F0] bg-white hover:border-[#D97706]/40'
                    }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    aria-controls={`sidebar-faq-${index}`}
                    className="w-full flex items-center justify-between p-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-xl"
                  >
                    <span className={`text-xs font-bold pr-2 transition-colors ${isOpen ? 'text-[#D97706]' : 'text-[#1A1A2E]'}`}>
                      {faq.q}
                    </span>
                    <div
                      className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'bg-[#D97706] text-white rotate-45' : 'bg-gray-100 text-[#4A4A6A] rotate-0'
                        }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </div>
                  </button>

                  <div
                    id={`sidebar-faq-${index}`}
                    role="region"
                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 pb-3">
                        <div className="h-px w-full bg-[#E8E8F0] mb-2" />
                        <p className="text-[11px] text-[#4A4A6A] leading-relaxed font-medium">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SIDEBAR CARD 2 - Valentine's Day Details */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          Valentine&apos;s Day Details
        </h3>
        <div className="space-y-3">
          {[
            { name: "Rose Day", status: "Feb 7, 2027" },
            { name: "Valentine's Day", status: "Feb 14, 2027" },
            { name: "Clearance Window", status: "Feb 15, 2027+" }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between py-1.5 border-b border-[#E8E8F0] last:border-0">
              <span className="text-xs font-medium text-[#1A1A2E]">{item.name}</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SIDEBAR CARD 3 - Shopping Tip */}
      <div className="bg-[#FFF8E7] rounded-2xl border border-[#FF9900]/20 p-5">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-[#FF9900]" />
          <h3 className="font-extrabold text-[#1A1A2E] text-sm">Valentine&apos;s Day Tip</h3>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          Order early for delivery. Delivery slots for flowers, cakes, and gifts fill up in the last few days. Ordering in the first week of February avoids missed deadlines.
        </p>
      </div>

    </div>

  </div>
</section>


      </main>
      <Footer />
    </div>
  );
}
