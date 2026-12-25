'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { PONGAL_OFFERS_DATA } from './pongalOffersData';
import {
  LayoutGrid, Store, Sparkles, ShoppingBag, AlertCircle, ShieldCheck,
  CheckCircle2, HelpCircle, TrendingUp, BookOpen, ChevronRight, ChevronDown,
  ArrowRight, Gift, Plus, ExternalLink, Star,
} from 'lucide-react';

export default function PongalOffers() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  const getCategoryBadgeClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('electronics')) return 'text-orange-700 bg-orange-100';
    if (cat.includes('fashion')) return 'text-pink-700 bg-pink-100';
    if (cat.includes('groceries')) return 'text-green-700 bg-green-100';
    if (cat.includes('food')) return 'text-green-700 bg-green-100';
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Pongal Offers 2027 – Thai Pongal Deals & Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Thai Pongal 2027 falls on Friday, January 15, 2027, according to the panchang for India. The harvest festival runs for four days, from Bhogi on Thursday, January 14 to Kaanum Pongal on Sunday, January 17, 2027. Thai Pongal coincides with Makar Sankranti, so the same days see festive shopping across much of India.

Pongal is the main harvest festival of Tamil Nadu and is also observed in Puducherry, Sri Lanka, and among Tamil communities abroad. Families buy new clothes, cook in new pots, exchange gifts, and travel home to be together. Retailers run offers on clothing, kitchenware, sweets, appliances, and travel in the weeks before January 15.

This page covers verified Pongal 2027 deals and coupon codes from stores listed on CouponsCrew, updated as offers go live.
                  </p>
                </div>
              </div>
              <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm min-h-[300px]">
                <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1789520210/Pongal_bteo5o.webp" alt="Pongal Offers 2026" className="absolute inset-0 w-full h-full object-cover z-0" />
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
                  <h2 className="text-lg font-extrabold text-gray-900 leading-tight">Top Pongal Offers 2026</h2>
                  <p className="text-xs text-gray-500">Handpicked Pongal deals from top brands to help you save more this harvest festival season.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {PONGAL_OFFERS_DATA.map((offer) => (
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
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Best Pongal Deals by Top Brands</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">Discover exclusive Pongal discounts and special offers from leading brands.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'Amazon', slug: 'amazon-coupon-code', logoBg: '#EAF2FB', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg', discountLabel: 'Up to 55% OFF' },
              { name: 'Flipkart', slug: 'flipkart-coupon-code', logoBg: '#EBF2FE', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp', discountLabel: 'Up to 65% OFF' },
              { name: 'Myntra', slug: 'myntra-coupon-code', logoBg: '#FFF0F4', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp', discountLabel: 'Up to 50% OFF' },
              { name: 'Nykaa', slug: 'nykaa-coupon-code', logoBg: '#FDE9F1', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp', discountLabel: 'Up to 45% OFF' },
              { name: 'Swiggy', slug: 'swiggy-coupon-code', logoBg: '#FEF0E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp', discountLabel: 'Up to 35% OFF' },
              { name: 'Zomato', slug: 'zomato-coupon-code', logoBg: '#FFF0F0', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp', discountLabel: 'Up to 40% OFF' },
              { name: 'Blinkit', slug: 'blinkit-coupon-code', logoBg: '#FDF7E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787796580/blinkit-logo_f9retd.webp', discountLabel: 'Up to 30% OFF' },
              { name: 'Zepto', slug: 'zepto-coupon-code', logoBg: '#F3E9FC', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787624557/zaptio-logo_zsybmq.webp', discountLabel: 'Up to 35% OFF' },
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

      {/* ARTICLE BLOCK 1: Why Pongal Is a Shopping Event */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Pongal 2027 Overview</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Why Pongal Is a Shopping Event
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Pongal is a thanksgiving festival, and preparing for it involves a lot of buying. Homes are cleaned, old items are discarded on Bhogi, and many families buy new clothes and cooking vessels to mark a fresh start. The festival is also a time for gifts and family travel.
          </p>
          <p>
            It falls in mid-January, right after the year-end sales and ahead of the Republic Day period, which gives shoppers a second round of festive offers soon after the new year.
          </p>
          <p>
            <strong>Key shopping categories for Pongal 2027:</strong>
          </p>
          <ul className="space-y-2 text-sm text-[#4A4A6A]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>New clothes &amp; ethnic wear – sarees, dhotis, kurtas, kids&apos; festive outfits</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Kitchenware &amp; cookware – Pongal pots, brass and clay vessels, pressure cookers, stoves</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Sweets, groceries &amp; gifting – rice, jaggery, ghee, dry fruits, hampers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Home decor – kolam supplies, lamps, festive decor, mats</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Jewellery &amp; accessories – gold, silver, and fashion jewellery</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Electronics &amp; appliances – televisions, mixers, grinders, refrigerators</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Travel &amp; bookings – bus, train, and flight tickets for the festival journey</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ARTICLE BLOCK 2: Pongal 2027 Offers by Category */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Category Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Pongal 2027 Offers by Category
        </h3>

        <div className="mt-6 space-y-5">
          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">New Clothes &amp; Ethnic Wear</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              New clothes are a core part of Pongal. Fashion brands and saree sellers run offers on cotton and silk sarees, dhotis, shirts, and children&apos;s festive wear. Many launch festive collections in the weeks before the festival, and some run site-wide codes.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Kitchenware &amp; Cookware</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Cooking Pongal in a new pot is a tradition for many families, so kitchenware sells strongly. Stores run offers on traditional clay, brass, and steel vessels, as well as pressure cookers, gas stoves, and cooking sets.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Sweets, Groceries &amp; Gifting</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              The festival centres on freshly harvested rice, jaggery, and sweet dishes such as sakkarai pongal. Grocery and gifting platforms run offers on rice, jaggery, ghee, dry fruits, and festive hampers. Order early, as delivery slots fill up in the final days.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Home Decor</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Homes are decorated with kolam designs at the entrance, and lamps and festive items are put out. Stores run offers on kolam supplies, lamps, flowers, and decor sets.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Jewellery &amp; Accessories</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Gold and fashion jewellery see steady demand for the festival and for gifts. Jewellers run offers on making charges and festive collections. Check hallmark and making-charge terms before you buy.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Electronics &amp; Appliances</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Many families use the occasion to upgrade home appliances. Retailers run offers on televisions, wet grinders, mixers, refrigerators, and washing machines, often with exchange bonuses and EMI options.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Travel &amp; Bookings</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Many people travel home for Pongal, and tickets are in high demand around the festival. Travel platforms run promo codes on bus, train, and flight bookings. Book as early as possible, as the days around January 14 are busy.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 3: Pongal 2027 Festival Days */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Festival Days</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Pongal 2027 Festival Days
        </h3>

        <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F8FF] border-b border-[#E8E8F0]">
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">Day</th>
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">Date</th>
                <th className="py-3 px-4 font-bold text-[#1A1A2E]">What It Means for Shoppers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E8F0] text-[#4A4A6A]">
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Bhogi Pongal</td>
                <td className="py-3 px-4">Thursday, January 14, 2027</td>
                <td className="py-3 px-4">Home cleaning and decor offers; old items discarded</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Thai Pongal</td>
                <td className="py-3 px-4">Friday, January 15, 2027</td>
                <td className="py-3 px-4">Main day; clothing, kitchenware, and food delivery offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Mattu Pongal</td>
                <td className="py-3 px-4">Saturday, January 16, 2027</td>
                <td className="py-3 px-4">Day for cattle; gifting and family outing offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Kaanum Pongal</td>
                <td className="py-3 px-4">Sunday, January 17, 2027</td>
                <td className="py-3 px-4">Family visits and outings; dining and entertainment offers</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-[#4A4A6A] leading-relaxed">
          Some panchangs outside India place Thai Pongal on January 14 because of the time zone. Check the date for your region.
        </p>
      </div>

      {/* ARTICLE BLOCK 4: Pongal 2027 Sale Dates */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Sale Schedule</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Pongal 2027 Sale Dates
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
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Late December 2026–early January 2027</td>
                <td className="py-3 px-4">Early festive sales; clothing and kitchenware offers begin</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">January 4–13, 2027</td>
                <td className="py-3 px-4">Pre-festival sales; peak for gifting, groceries, and travel bookings</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">January 14–17, 2027</td>
                <td className="py-3 px-4">Pongal days; offers on food delivery, dining, and last-minute gifts</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">After January 17, 2027</td>
                <td className="py-3 px-4">Post-festival clearance, followed by Republic Day sales</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ARTICLE BLOCK 5: How to Use Pongal Coupon Codes */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Coupon Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to Use Pongal Coupon Codes
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <ol className="list-decimal list-inside space-y-2">
            <li>Find a verified Pongal coupon code on this page or the relevant store page on CouponsCrew.</li>
            <li>Add items to your cart on the store&apos;s website or app.</li>
            <li>Enter the coupon code at checkout in the promo or discount code field.</li>
            <li>Confirm the discount applies before completing payment.</li>
          </ol>

          <div className="bg-[#F0EEFF] border border-[#5B4FBE]/20 rounded-2xl p-4 mt-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#5B4FBE] shrink-0 mt-0.5" />
            <p className="text-xs font-bold text-[#5B4FBE] leading-relaxed">
              Some festive discounts apply automatically at checkout without a code. Check the store&apos;s offer page before searching for a separate one.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 6: Tips for Getting the Best Pongal Deals */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Shopping Tips</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Tips for Getting the Best Pongal Deals
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Book travel first. Festival tickets sell out quickly. Book transport before you shop for anything else.
          </p>
          <p>
            Order traditional items early. Clay and brass pots and kolam supplies run short in the final days. Order a couple of weeks ahead.
          </p>
          <p>
            Check delivery cut-offs. Perishable and festive items must arrive before January 14. Confirm the delivery date before you pay.
          </p>
          <p>
            Compare gift hampers with single items. A hamper can cost less, but only if you want everything in it.
          </p>
          <p>
            Plan big appliance purchases carefully. Compare prices now and again around Republic Day to see which offer is better.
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
            CouponsCrew updates this Pongal page ahead of the festival each year. Coupon codes and offer details are verified at the time of publication. Availability, discount amounts, and code validity are set by each store and can change without notice.
          </p>
          <p>
            For store-specific Pongal coupon codes, visit the relevant store page on CouponsCrew.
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
            Pongal Savings Stack
          </h3>
          <p className="text-xs text-[#4A4A6A] mb-4">Combine early festive sales, pre-festival offers, and verified coupon codes.</p>

          <div className="space-y-2">
            {[
              { label: "1. Early Festive Sales", desc: "Late Dec 2026–early Jan 2027" },
              { label: "2. Main Festival Day", desc: "Friday, January 15, 2027" },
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
              <span className="text-xs font-bold text-[#1A1A2E]">Festival window?</span>
              <span className="text-xs font-black text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20 px-2 py-0.5 rounded-full">
                Jan 14–17
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar FAQ Accordion */}
        <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-extrabold text-[#1A1A2E] text-sm">Frequently Asked Questions – Pongal Offers 2027</h3>
          </div>

          <div className="space-y-2">
            {[
              {
                q: "When is Pongal 2027?",
                a: "Thai Pongal 2027 is on Friday, January 15, 2027. The four-day festival runs from Bhogi on January 14 to Kaanum Pongal on January 17, 2027."
              },
              {
                q: "Is Pongal the same day as Makar Sankranti?",
                a: "Yes. Thai Pongal falls on the day the Sun enters Makara, which is also Makar Sankranti. The two are observed on the same day in 2027, under different names in different states."
              },
              {
                q: "Why is Pongal sometimes on January 14 and sometimes on January 15?",
                a: "The festival is set by the Sun's entry into Capricorn, which falls on January 14 or 15, depending on the year and the time zone. In 2027, the India panchang gives January 15."
              },
              {
                q: "When do Pongal 2027 sales start?",
                a: "Most offers begin in late December or early January and build through the days before January 14. Food, dining, and gifting offers continue during the festival."
              },
              {
                q: "Is Pongal a public holiday?",
                a: "It is a regional holiday in Tamil Nadu and Puducherry, and Pongal-related days are also holidays in some other states. It is not a national holiday, so check your state's holiday list."
              },
              {
                q: "Which categories have the best Pongal deals?",
                a: "New clothes, kitchenware and cookware, groceries and gifting, appliances, and travel bookings see the most common offers."
              },
              {
                q: "How do I know if a Pongal coupon code on CouponsCrew is still valid?",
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

      {/* SIDEBAR CARD 2 - Pongal Details */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          Pongal Details
        </h3>
        <div className="space-y-3">
          {[
            { name: "Bhogi Pongal", status: "Jan 14, 2027" },
            { name: "Thai Pongal", status: "Jan 15, 2027" },
            { name: "Kaanum Pongal", status: "Jan 17, 2027" }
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
          <h3 className="font-extrabold text-[#1A1A2E] text-sm">Pongal Tip</h3>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          Book travel first. Festival tickets sell out quickly. Book transport before you shop for anything else.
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
