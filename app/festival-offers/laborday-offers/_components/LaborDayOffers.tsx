'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { LABORDAY_OFFERS_DATA } from './laborDayOffersData';
import {
  LayoutGrid,
  Store,
  Sparkles,
  ShoppingBag, AlertCircle, ShieldCheck, CheckCircle2, HelpCircle, TrendingUp,
  BookOpen,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Gift,
  Plus,
  Minus,
  ExternalLink,
  Star,
  Calendar,
} from 'lucide-react';

export default function LaborDayOffers() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => {
    setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getCategoryBadgeClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('electronics')) return 'text-orange-700 bg-orange-100';
    if (cat.includes('fashion')) return 'text-pink-700 bg-pink-100';
    if (cat.includes('beauty')) return 'text-rose-700 bg-rose-100';
    if (cat.includes('sports')) return 'text-blue-700 bg-blue-100';
    if (cat.includes('eyewear')) return 'text-purple-700 bg-purple-100';
    if (cat.includes('mobile')) return 'text-blue-700 bg-blue-100';
    return 'text-gray-700 bg-gray-100';
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#4A4A6A] font-sans antialiased">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        <section className="w-full pt-6 pb-12">
          <div className="max-w-8xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">
                    Labour Day Deals 2027 – Labor Day Sale Offers & Coupon Codes
                    </h1>
                  
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Labour Day is observed on two different dates depending on where you shop. International Workers' Day falls on Saturday, May 1, 2027, and is observed in India and most of the world. In the US and Canada, Labor Day falls on Monday, September 6, 2027, the first Monday of September.

The September date is the bigger retail event. Labor Day weekend, running from Saturday, September 4 through Monday, September 6, 2027, closes out the summer and is one of the busiest sale weekends of the year in the US. The May 1 date brings a smaller but active round of offers from stores serving India and other markets.

This page covers verified Labour Day 2027 deals and coupon codes from stores listed on CouponsCrew, updated as offers go live.
                  </p>
                </div>
              </div>
              <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm min-h-[300px] flex-col items-center justify-center text-white p-8 text-center gap-5">
                <img
                  src="https://res.cloudinary.com/dqjlffxja/image/upload/v1789519968/Happy_labour_day_hj8rxy.webp"
                  alt="Labor Day Offers 2026"
                  className="absolute inset-0 w-full h-full object-cover z-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col gap-1">
              <Link href="/stores/categories" className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                <LayoutGrid className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />
                <span>Categories</span>
              </Link>
              <Link href="/stores" className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                <Store className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />
                <span>Stores</span>
              </Link>
              <Link href="/products" className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                <ShoppingBag className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />
                <span>Product Deals</span>
              </Link>
              <Link href="/festival-offers" className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                <Sparkles className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />
                <span>Festival Offers</span>
              </Link>
              <Link href="/blog" className="flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-sm font-medium text-[#1A1A2E] hover:bg-purple-50 hover:text-[#5B4FBE] transition-all group">
                <BookOpen className="w-4 h-4 text-gray-400 group-hover:text-[#5B4FBE] transition-colors" />
                <span>Blog</span>
              </Link>
            </div>

            {/* Newsletter Widget */}
            <div className="bg-[#F0EEFF] rounded-2xl p-4 border border-purple-100 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-purple-200/70 text-[#5B4FBE] flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">Never Miss a Festival Deal!</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Get the latest offers, deals and updates directly in your inbox.</p>
              </div>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-purple-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B4FBE]"
                />
                <button type="submit" className="w-full py-2 bg-[#5B4FBE] hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 shadow-sm">
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && <p className="text-[11px] text-emerald-600 font-bold text-center">Subscribed successfully!</p>}
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-9 space-y-8">

            {/* TOP OFFERS SECTION */}
            <section id="top-offers" className="space-y-4 max-w-4xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-blue-500" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900 leading-tight">Top Labor Day Offers 2026</h2>
                  <p className="text-xs text-gray-500">
                    Handpicked Labor Day deals from top brands to help you save more this holiday season.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {LABORDAY_OFFERS_DATA.map((offer) => (
                  <div
                    key={offer.id}
                    id={offer.id}
                    className="bg-white rounded-3xl border border-gray-200 overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-all relative"
                  >
                    {/* Left: Purple Discount Block with Cut-Out Notch */}
                    <div className="w-full md:w-48 bg-[#5B4FBE] text-white flex flex-col items-center justify-center p-6 text-center shrink-0 relative">
                      <span className="text-[11px] uppercase font-bold tracking-wider opacity-90">
                        {offer.badgeType || 'UP TO'}
                      </span>
                      <span className="text-4xl md:text-5xl font-black tracking-tight leading-none my-1">
                        {offer.discountValue}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider">OFF</span>
                      <span className="text-[10px] uppercase font-medium tracking-wider opacity-80 mt-3">
                        {offer.scopeText}
                      </span>
                      <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full"></div>
                    </div>

                    {/* Middle: Details & Expandable Points */}
                    <div className="flex-1 p-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-dashed border-gray-300">
                      <div>
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${getCategoryBadgeClass(offer.category)}`}>
                            {offer.category}
                          </span>
                          {offer.isVerified && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                              VERIFIED
                            </span>
                          )}
                        </div>

                        <h3 className="font-extrabold text-lg text-gray-900 leading-snug">
                          {offer.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                          {offer.description}
                        </p>

                        {/* Accordion Toggle "View Details" */}
                        {offer.points && offer.points.length > 0 && (
                          <div className="mt-3">
                            <button
                              type="button"
                              onClick={() => toggleDetails(offer.id)}
                              className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1 focus:outline-none cursor-pointer"
                            >
                              <span>View Details</span>
                              <ChevronDown
                                className={`w-4 h-4 text-indigo-600 transition-transform duration-200 ${
                                  expandedOffers[offer.id] ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                            {expandedOffers[offer.id] && (
                              <div className="mt-3 pt-3 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                                {offer.points.map((pt, pIdx) => (
                                  <div key={pIdx} className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0"></span>
                                    <span>{pt}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Brand Logo & Actions */}
                    <div className="w-full md:w-64 p-6 flex flex-col items-center justify-center gap-4 bg-white shrink-0">
                      <div className="flex flex-col items-center gap-1">
                        <img
                          src={offer.brandLogo}
                          alt={offer.brandName}
                          className="h-9 w-auto object-contain max-w-[130px]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="w-full space-y-2">
                        <a
                          href={offer.dealUrl}
                          target="_blank"
                          rel="noopener noreferrer nofollow sponsored"
                          className="w-full bg-[#FF5722] hover:bg-orange-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all"
                        >
                          <span>Get Deal</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <Link
                          href={`/stores/${offer.storeSlug ?? `${offer.brandName.toLowerCase().replace(/\s+/g, '-')}-coupon-code`}`}
                          className="w-full bg-white border border-gray-200 text-[#5B4FBE] hover:bg-purple-50 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all"
                        >
                          <span>Visit Store</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* POPULAR BRANDS THIS LABOR DAY */}
        <section className="space-y-6 pt-4">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Best Labor Day Deals by Top Brands
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Discover exclusive Labor Day discounts and special offers from leading brands.
            </p>
          </div>

          {/* Brands Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: 'Amazon',
                slug: 'amazon-coupon-code',
                logoBg: '#EAF2FB',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
                discountLabel: 'Up to 70% OFF',
              },
              {
                name: 'Flipkart',
                slug: 'flipkart-coupon-code',
                logoBg: '#EBF2FE',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
                discountLabel: 'Up to 80% OFF',
              },
              {
                name: 'Myntra',
                slug: 'myntra-coupon-code',
                logoBg: '#FFF0F4',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
                discountLabel: 'Up to 75% OFF',
              },
              {
                name: 'Nykaa',
                slug: 'nykaa-coupon-code',
                logoBg: '#FDE9F1',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
                discountLabel: 'Up to 60% OFF',
              },
              {
                name: 'Swiggy',
                slug: 'swiggy-coupon-code',
                logoBg: '#FEF0E3',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp',
                discountLabel: 'Up to 50% OFF',
              },
              {
                name: 'Blinkit',
                slug: 'blinkit-coupon-code',
                logoBg: '#FDF7E3',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787796580/blinkit-logo_f9retd.webp',
                discountLabel: 'Up to 40% OFF',
              },
              {
                name: 'Zepto',
                slug: 'zepto-coupon-code',
                logoBg: '#F3E9FC',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787624557/zaptio-logo_zsybmq.webp',
                discountLabel: 'Up to 45% OFF',
              },
              {
                name: 'Puma',
                slug: 'puma-coupon-code',
                logoBg: '#F0F4FF',
                logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp',
                discountLabel: 'Up to 50% OFF',
              },
            ].map((brand) => (
              <div
                key={brand.slug}
                className="bg-white border border-[#E8E8F0] rounded-2xl p-6 flex flex-col items-center text-center justify-between shadow-xs hover:shadow-md hover:border-purple-300 transition-all duration-200 group"
              >
                <div className="flex flex-col items-center text-center w-full">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center p-3 mb-3 shadow-xs"
                    style={{ backgroundColor: brand.logoBg }}
                  >
                    {brand.logoImage ? (
                      <img
                        src={brand.logoImage}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain rounded-xl"
                      />
                    ) : (
                      <span className="text-sm font-bold text-center">{brand.name}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-[#1A1A2E] text-base mb-2 group-hover:text-[#5B4FBE] transition-colors">
                    {brand.name}
                  </h3>
                  <span className="inline-block bg-[#FFF0EB] text-[#FF5722] font-bold text-xs px-3.5 py-1 rounded-full mb-5">
                    {brand.discountLabel}
                  </span>
                </div>
                <Link
                  href={`/stores/${brand.slug}`}
                  className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1 transition-all shadow-xs"
                >
                  <span>Get Deal</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* View More Stores Button */}
          <div className="flex justify-center pt-4">
            <Link
              href="/stores"
              className="inline-flex items-center gap-2.5 px-8 sm:px-10 py-3 sm:py-3.5 rounded-full border-2 border-[#5B4FBE] text-[#5B4FBE] font-extrabold text-sm sm:text-base bg-white hover:bg-blue-50/60 transition-all shadow-xs"
            >
              <LayoutGrid className="w-5 h-5 text-[#5B4FBE]" />
              <span>View More Stores</span>
            </Link>
          </div>
        </section>

        <section className="py-16 border-t border-[#E8E8F0] font-sans">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-10 gap-10">

    {/* LEFT - MAIN EDITORIAL CONTENT (70%) */}
    <div className="lg:col-span-7 space-y-10">

      {/* ARTICLE BLOCK 1: Why Labour Day Is a Shopping Event */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Labour Day 2027 Overview</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Why Labour Day Is a Shopping Event
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Labor Day weekend in the US is a long weekend tied to a federal holiday, which gives shoppers more time to compare prices and buy. Retailers treat it as an end-of-summer sale, clearing seasonal stock before autumn lines arrive. Furniture, mattresses, home appliances, and outdoor gear are the categories most closely tied to this weekend.
          </p>
          <p>
            May 1 works differently. In India it is observed as Labour Day in many states, and in Maharashtra it is also Maharashtra Day. Several brands run Labour Day or May Day promotions around it, often combined with early summer sales.
          </p>
          <p>
            <strong>Key shopping categories for Labour Day 2027:</strong>
          </p>
          <ul className="space-y-2 text-sm text-[#4A4A6A]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Mattresses &amp; bedding – among the most heavily discounted categories on Labor Day weekend</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Furniture &amp; home furnishings – indoor and outdoor pieces, end-of-summer clearance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Home appliances – refrigerators, washing machines, air conditioners, grills</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Fashion &amp; clothing – end-of-season summer clearance and early autumn arrivals</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Electronics &amp; gadgets – laptops, TVs, headphones, smart home devices</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Outdoor &amp; sports – camping gear, fitness equipment, garden tools</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Travel &amp; hotels – late-summer getaways and autumn booking offers</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ARTICLE BLOCK 2: Labour Day 2027 Offers by Category */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Category Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Labour Day 2027 Offers by Category
        </h3>

        <div className="mt-6 space-y-5">
          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Mattresses &amp; Bedding</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Labor Day weekend is one of the strongest times of the year for mattress and bedding promotions. Most online and in-store mattress brands run weekend-long sales, and many apply discounts automatically at checkout. Pillows, sheets, and sleep accessories usually follow the same window.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Furniture &amp; Home Furnishings</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Furniture retailers use Labor Day to clear summer stock and make room for autumn collections. Sofas, dining sets, storage, and outdoor patio furniture all feature. Outdoor pieces in particular tend to be marked down as the season ends.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Home Appliances</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Large and small appliances see steady offer activity across Labor Day weekend. Refrigerators, washing machines, dishwashers, and air conditioners are common sale items, and grills and outdoor cooking equipment are cleared as summer closes.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Fashion &amp; Clothing</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Fashion brands run end-of-summer clearance alongside early autumn launches. Summer wear, swimwear, and sandals are often reduced, while new-season jackets and knitwear start to appear at full price. Many brands run site-wide Labour Day codes across the weekend.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Electronics &amp; Gadgets</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Electronics retailers run Labour Day promotions on laptops, tablets, TVs, and audio products. Labor Day also falls close to back-to-school season, so student-focused tech offers overlap with the weekend sales.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Outdoor &amp; Sports</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Camping gear, hiking equipment, bikes, and fitness accessories are marked down as outdoor retailers clear summer inventory. Sportswear brands also run Labour Day offers on running shoes and activewear.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Travel &amp; Hotels</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Labor Day weekend is one of the last big summer travel weekends in the US and Canada. Booking platforms often release promo codes for autumn travel during this window, and hotels run late-summer stay offers.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 3: Labour Day 2027 Sale Dates */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Sale Schedule</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Labour Day 2027 Sale Dates
        </h3>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#1A1A2E]">May 1 (International Workers&apos; Day)</h3>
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
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Wednesday–Friday, April 28–30, 2027</td>
                  <td className="py-3 px-4">Early Labour Day and May Day promotions from select stores</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Saturday, May 1, 2027</td>
                  <td className="py-3 px-4">Labour Day — main offer day for brands serving India and international markets</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Sunday–Monday, May 2–3, 2027</td>
                  <td className="py-3 px-4">Extended offers on some stores; weekend sales continue</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#1A1A2E]">US &amp; Canada Labor Day (September 6)</h3>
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
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Monday–Wednesday, August 30–September 1, 2027</td>
                  <td className="py-3 px-4">Pre-Labor Day sales begin; early-access deals from select stores</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Thursday–Friday, September 2–3, 2027</td>
                  <td className="py-3 px-4">Main sale window opens across mattress, furniture, and appliance brands</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Saturday–Sunday, September 4–5, 2027</td>
                  <td className="py-3 px-4">Peak Labor Day weekend deals across all categories</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">Labor Day Monday, September 6, 2027</td>
                  <td className="py-3 px-4">Last day of the weekend sale; some stores extend</td>
                </tr>
                <tr className="bg-white">
                  <td className="py-3 px-4 font-medium text-[#1A1A2E]">September 7–10, 2027</td>
                  <td className="py-3 px-4">Post-Labor Day clearance from select retailers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 4: How to Use Labour Day Coupon Codes */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Coupon Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to Use Labour Day Coupon Codes
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <ol className="list-decimal list-inside space-y-2">
            <li>Find a verified Labour Day coupon code on this page or the relevant store page on CouponsCrew.</li>
            <li>Add items to your cart on the store&apos;s website or app.</li>
            <li>Enter the coupon code at checkout in the promo or discount code field.</li>
            <li>Confirm the discount applies before completing payment.</li>
          </ol>

          <div className="bg-[#F0EEFF] border border-[#5B4FBE]/20 rounded-2xl p-4 mt-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#5B4FBE] shrink-0 mt-0.5" />
            <p className="text-xs font-bold text-[#5B4FBE] leading-relaxed">
              Many Labour Day discounts apply automatically at checkout, especially on mattress and furniture sites. Check the store&apos;s offer page before searching for a separate code.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 5: Tips for Getting the Best Labour Day Deals */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Shopping Tips</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Tips for Getting the Best Labour Day Deals
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Watch prices in the weeks before. Tracking an item&apos;s price through August gives you a baseline, so you can tell whether the Labor Day price is a real reduction.
          </p>
          <p>
            Check delivery times on large items. Furniture and appliances bought during a holiday sale can take longer to ship. Confirm the estimated delivery date before you pay.
          </p>
          <p>
            Compare site-wide and category codes. Some retailers run separate codes for different product groups. A furniture code may not work on mattresses from the same store, so read the terms.
          </p>
          <p>
            Look for extended sales. Many stores stretch Labor Day offers from the Thursday before through the Tuesday after. If you miss the weekend, check whether the offer is still live.
          </p>
          <p>
            Keep the two dates apart. Offers tied to May 1 and offers tied to September 6 are separate campaigns. A May 1 code will not work in September.
          </p>
        </div>
      </div>

      {/* ARTICLE BLOCK 6: About This Page */}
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
            CouponsCrew updates this Labour Day page ahead of both May 1 and the September Labor Day weekend each year. Coupon codes and offer details are verified at the time of publication. Availability, discount amounts, and code validity are set by each store and can change without notice.
          </p>
          <p>
            For store-specific Labour Day coupon codes, visit the relevant store page on CouponsCrew.
          </p>
          <p className="text-white font-black tracking-wide pt-2">
            Last updated: April 2027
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
            Labour Day Savings Stack
          </h3>
          <p className="text-xs text-[#4A4A6A] mb-4">Combine sale prices, bank offers, and coupon codes.</p>

          <div className="space-y-2">
            {[
              { label: "1. May 1 (Labour Day)", desc: "India & international markets" },
              { label: "2. Sep 6 (Labor Day)", desc: "US & Canada long weekend" },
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
              <span className="text-xs font-bold text-[#1A1A2E]">Separate campaigns?</span>
              <span className="text-xs font-black text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20 px-2 py-0.5 rounded-full">
                Yes
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar FAQ Accordion */}
        <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-extrabold text-[#1A1A2E] text-sm">Frequently Asked Questions – Labour Day Offers 2027</h3>
          </div>

          <div className="space-y-2">
            {[
              {
                q: "When is Labour Day 2027?",
                a: "International Workers' Day, observed in India and most countries, is on Saturday, May 1, 2027. In the US and Canada, Labor Day is on Monday, September 6, 2027."
              },
              {
                q: "Why does Labor Day fall on a different date in the US?",
                a: "The US and Canada hold Labor Day on the first Monday of September rather than May 1. The September date was chosen as a national holiday in the late 19th century and has stayed there since."
              },
              {
                q: "When do Labor Day 2027 sales start?",
                a: "Most Labor Day sales open from the last days of August, with the heaviest promotions running from Thursday, September 2 through Monday, September 6, 2027."
              },
              {
                q: "Which categories have the best Labour Day deals?",
                a: "Mattresses, furniture, and home appliances carry the strongest Labor Day offers. Fashion clearance, electronics, outdoor gear, and travel also see promotions."
              },
              {
                q: "Is Labour Day a public holiday?",
                a: "Labor Day is a federal holiday in the US and a statutory holiday in Canada. May 1 is observed as a holiday in many Indian states, including Maharashtra, and in many countries around the world. In the UK, the early May bank holiday falls on Monday, May 3, 2027."
              },
              {
                q: "Are Labour Day coupon codes valid for the full weekend?",
                a: "Most Labor Day codes cover the whole long weekend, and some run longer. Others are limited to a single day. Check the validity dates shown with each code before checkout."
              },
              {
                q: "How do I know if a Labour Day coupon code on CouponsCrew is still valid?",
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

      {/* SIDEBAR CARD 2 - Labour Day Details */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          Labour Day Details
        </h3>
        <div className="space-y-3">
          {[
            { name: "May 1 (India & Global)", status: "May 1, 2027" },
            { name: "US & Canada Date", status: "Sep 6, 2027" },
            { name: "UK Bank Holiday", status: "May 3, 2027" }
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
          <h3 className="font-extrabold text-[#1A1A2E] text-sm">Labour Day Tip</h3>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          Keep the two dates apart. Offers tied to May 1 and offers tied to September 6 are separate campaigns. A May 1 code will not work in September.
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
