'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { ONAM_OFFERS_DATA } from './onamOffersData';
import {
  LayoutGrid, Store, Sparkles, ShoppingBag, AlertCircle, ShieldCheck,
  HelpCircle, BookOpen, ChevronRight, ChevronDown,
  ArrowRight, Gift, Plus, ExternalLink, Star,CheckCircle2, TrendingUp,
} from 'lucide-react';

export default function OnamOffers() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  const getCategoryBadgeClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('electronics')) return 'text-orange-700 bg-orange-100';
    if (cat.includes('fashion') || cat.includes('ethnic') || cat.includes('traditional')) return 'text-pink-700 bg-pink-100';
    if (cat.includes('beauty')) return 'text-rose-700 bg-rose-100';
    if (cat.includes('sports')) return 'text-blue-700 bg-blue-100';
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Onam Offers 2027 – Festive Sale, Deals & Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Thiruvonam, the main day of Onam 2027, falls on Sunday, September 12, 2027. Onam is Kerala's harvest festival and the homecoming of the legendary King Mahabali, and it is celebrated by Malayali families across India and abroad. The ten-day festival begins with Atham, around September 3, and builds up to Thiruvonam. Third Onam and Fourth Onam follow on September 13 and September 14.

Onam is also the biggest shopping season of the year in Kerala. Families buy new clothes, groceries for the sadya feast, gold, and household goods, and many travel home. Retailers run offers on all of these through the days leading up to Thiruvonam.

This page covers verified Onam 2027 deals and coupon codes from stores listed on CouponsCrew, updated as offers go live.
                  </p>
                </div>
              </div>
              <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm min-h-[300px]">
                <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1789520025/Onam_utol17.webp" alt="Onam Offers 2026" className="absolute inset-0 w-full h-full object-cover z-0" />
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
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Get the latest Onam offers and deals in your inbox.</p>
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
                  <h2 className="text-lg font-extrabold text-gray-900 leading-tight">Top Onam Offers 2026</h2>
                  <p className="text-xs text-gray-500">Handpicked Onam deals from Amazon, Flipkart, Myntra, Nykaa and Puma.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {ONAM_OFFERS_DATA.map((offer) => (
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
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Best Onam Deals by Top Brands</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">Discover exclusive Onam discounts from leading brands.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'Amazon', slug: 'amazon-coupon-code', logoBg: '#EAF2FB', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg', discountLabel: 'Up to 70% OFF' },
              { name: 'Flipkart', slug: 'flipkart-coupon-code', logoBg: '#EBF2FE', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp', discountLabel: 'Up to 65% OFF' },
              { name: 'Myntra', slug: 'myntra-coupon-code', logoBg: '#FFF0F4', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp', discountLabel: 'Up to 60% OFF' },
              { name: 'Nykaa', slug: 'nykaa-coupon-code', logoBg: '#FDE9F1', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp', discountLabel: 'Up to 50% OFF' },
              { name: 'Puma', slug: 'puma-coupon-code', logoBg: '#F0F4FF', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/puma-logo_m1h9yp.webp', discountLabel: 'Up to 45% OFF' },
              { name: 'Swiggy', slug: 'swiggy-coupon-code', logoBg: '#FEF0E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp', discountLabel: 'Up to 40% OFF' },
              { name: 'Zomato', slug: 'zomato-coupon-code', logoBg: '#FFF0F0', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp', discountLabel: 'Up to 40% OFF' },
              { name: 'Blinkit', slug: 'blinkit-coupon-code', logoBg: '#FDF7E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787796580/blinkit-logo_f9retd.webp', discountLabel: 'Up to 30% OFF' },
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

      {/* ARTICLE BLOCK 1: Why Onam Is a Shopping Event */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Onam 2027 Overview</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Why Onam Is a Shopping Event
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Onam combines a family festival with a harvest and gift-giving tradition. New clothes, called Onakodi, are given to family members, and the sadya, the vegetarian feast served on a banana leaf, needs a long list of ingredients. Homes are decorated with a pookalam, a floral carpet, on each of the ten days.
          </p>
          <p>
            Retailers prepare early. Fashion stores, jewellers, supermarkets, and electronics sellers all launch Onam campaigns, and many travel platforms add offers for the journey home. Malayali communities abroad, including in the Gulf, also shop and send gifts around the festival.
          </p>
          <p>
            <strong>Key shopping categories for Onam 2027:</strong>
          </p>
          <ul className="space-y-2 text-sm text-[#4A4A6A]">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Onakodi &amp; festive wear – kasavu sarees, set mundu, kurtas, kids&apos; ethnic wear</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Sadya groceries &amp; festive food – rice, vegetables, coconut oil, spices, payasam ingredients, banana chips</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Pookalam supplies &amp; decor – flowers, rangoli supplies, lamps, festive decor</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Gold &amp; jewellery – gold, silver, and fashion jewellery</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Electronics &amp; appliances – televisions, refrigerators, washing machines, mobiles</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Home &amp; kitchen – cookware, serveware, uruli, and dinner sets</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B4FBE] mt-2 shrink-0"></span>
              <span>Gifting &amp; travel – Onam hampers, flights, buses, and train bookings</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ARTICLE BLOCK 2: Onam 2027 Offers by Category */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Category Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Onam 2027 Offers by Category
        </h3>

        <div className="mt-6 space-y-5">
          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Onakodi &amp; Festive Wear</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              New clothes are central to Onam. Fashion brands and saree sellers run offers on kasavu sarees, set mundu, and ethnic wear for men, women, and children. Many launch festive collections in the weeks before the festival. Order early, as stitching and exchanges take time.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Sadya Groceries &amp; Festive Food</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Grocery platforms and supermarkets run offers on sadya ingredients, including rice, vegetables, coconut oil, spices, and sweets. Onam kits and ready-to-cook packs are also popular. Check the delivery slot, since fresh produce must arrive in time for the feast.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Pookalam Supplies &amp; Decor</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Flowers, rangoli supplies, lamps, and festive decor see offers on home and lifestyle platforms. Order early, as flower deliveries are most in demand in the days before Thiruvonam.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Gold &amp; Jewellery</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Jewellers in Kerala and online platforms run Onam offers on gold, silver, and fashion jewellery, often with reduced making charges. Compare the making charges, hallmark, and buyback terms across sellers, not only the headline offer.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Electronics &amp; Appliances</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Onam is a major season for electronics and appliance sales. Retailers run offers on televisions, refrigerators, washing machines, and mobiles, often with exchange bonuses and EMI options. Compare the final price after all offers, and check the warranty and delivery terms.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Home &amp; Kitchen</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Cooking the sadya needs cookware and serveware, and many families buy new utensils for the festival. Home stores run offers on cookware sets, dinner sets, and kitchen appliances.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Gifting &amp; Travel</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Onam hampers and gift boxes are popular for family and friends, including those abroad. Travel platforms run offers on flights, buses, and trains to Kerala. Book early, as tickets in the days before Thiruvonam sell out fast.
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 3: Onam 2027 Festival Days */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Festival Days</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Onam 2027 Festival Days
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
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Atham (first day)</td>
                <td className="py-3 px-4">Around Friday, September 3, 2027</td>
                <td className="py-3 px-4">Start of the ten days; pookalam supplies and early festive offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Uthradom (First Onam, Onam Eve)</td>
                <td className="py-3 px-4">Saturday, September 11, 2027</td>
                <td className="py-3 px-4">Final sadya shopping; last-minute grocery and flower orders</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Thiruvonam</td>
                <td className="py-3 px-4">Sunday, September 12, 2027</td>
                <td className="py-3 px-4">Main day; sadya, festive wear, and gifting</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Third Onam</td>
                <td className="py-3 px-4">Monday, September 13, 2027</td>
                <td className="py-3 px-4">Regional holiday in Kerala; family visits and travel</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Fourth Onam</td>
                <td className="py-3 px-4">Tuesday, September 14, 2027</td>
                <td className="py-3 px-4">Regional holiday in Kerala; end of the main celebrations</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-[#4A4A6A] leading-relaxed">
          Dates follow the Malayalam calendar and the Thiruvonam nakshatra, and can differ slightly between sources. Check the Kerala government&apos;s official holiday notification.
        </p>
      </div>

      {/* ARTICLE BLOCK 4: Onam 2027 Sale Dates */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Sale Schedule</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Onam 2027 Sale Dates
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
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Mid–late August 2027</td>
                <td className="py-3 px-4">Early Onam sales; fashion, gold, and appliance offers begin</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">Late August–September 2, 2027</td>
                <td className="py-3 px-4">Pre-Onam sales build; groceries, wear, and travel bookings peak</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">September 3–10, 2027</td>
                <td className="py-3 px-4">Atham to Uthradom; peak offers across all categories</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">September 11–14, 2027</td>
                <td className="py-3 px-4">Festival days; food delivery, gifting, and last-minute offers</td>
              </tr>
              <tr className="bg-white">
                <td className="py-3 px-4 font-medium text-[#1A1A2E]">After September 14, 2027</td>
                <td className="py-3 px-4">Post-Onam clearance and the start of the wider festive season</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ARTICLE BLOCK 5: How to Use Onam Coupon Codes */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Coupon Guide</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to Use Onam Coupon Codes
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <ol className="list-decimal list-inside space-y-2">
            <li>Find a verified Onam coupon code on this page or the relevant store page on CouponsCrew.</li>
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

      {/* ARTICLE BLOCK 6: Tips for Getting the Best Onam Deals */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Shopping Tips</span>
        </div>
        <h3 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Tips for Getting the Best Onam Deals
        </h3>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Book travel first. Tickets to Kerala sell out quickly before Thiruvonam. Book transport before other purchases.
          </p>
          <p>
            Order festive wear early. Allow time for alterations and exchanges, especially for set mundu and kasavu sarees.
          </p>
          <p>
            Confirm delivery for fresh items. Vegetables, flowers, and other perishable items must arrive on time. Check the delivery window before you pay.
          </p>
          <p>
            Compare gold terms. Check the hallmark, making charges, and buyback policy, and compare the final price across sellers.
          </p>
          <p>
            Compare bundles with single items. Onam kits and hampers can cost less, but only if you want everything in them.
          </p>
          <p>
            Plan big purchases carefully. Compare prices now and again before Diwali, since several festive sales follow Onam.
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
            CouponsCrew updates this Onam page ahead of the festival each year. Coupon codes and offer details are verified at the time of publication. Availability, discount amounts, and code validity are set by each store and can change without notice.
          </p>
          <p>
            For store-specific Onam coupon codes, visit the relevant store page on CouponsCrew.
          </p>
          <p className="text-white font-black tracking-wide pt-2">
            Last updated: August 2027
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
            Onam Savings Stack
          </h3>
          <p className="text-xs text-[#4A4A6A] mb-4">Combine early Onam offers, jewellery &amp; appliance deals, and verified coupon codes.</p>

          <div className="space-y-2">
            {[
              { label: "1. Early Onam Sales", desc: "Mid–late August 2027" },
              { label: "2. Atham to Uthradom", desc: "September 3–10, 2027" },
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
              <span className="text-xs font-bold text-[#1A1A2E]">Main day?</span>
              <span className="text-xs font-black text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20 px-2 py-0.5 rounded-full">
                Sep 12, 2027
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar FAQ Accordion */}
        <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            <h3 className="font-extrabold text-[#1A1A2E] text-sm">Frequently Asked Questions – Onam Offers 2027</h3>
          </div>

          <div className="space-y-2">
            {[
              {
                q: "When is Onam 2027?",
                a: "Thiruvonam, the main day of Onam, falls on Sunday, September 12, 2027. The ten-day festival begins with Atham around September 3."
              },
              {
                q: "What are Third Onam and Fourth Onam?",
                a: "They are the days after Thiruvonam. In 2027, Third Onam is on Monday, September 13, and Fourth Onam is on Tuesday, September 14. Both are regional holidays in Kerala."
              },
              {
                q: "Why does the date change every year?",
                a: "Onam follows the Malayalam calendar and the Thiruvonam nakshatra in the month of Chingam, so the date moves between August and September. Some websites list different dates for 2027, so check the official Kerala government holiday notice."
              },
              {
                q: "When do Onam 2027 sales start?",
                a: "Most offers begin in mid or late August and build through the days before Thiruvonam. Many stores keep offers running through the Onam days."
              },
              {
                q: "Is Onam a public holiday?",
                a: "Thiruvonam and the days around it are regional holidays in Kerala. It is not a national holiday, and the exact holidays are announced by the Kerala government."
              },
              {
                q: "Which categories have the best Onam deals?",
                a: "Festive wear, sadya groceries, gold and jewellery, electronics and appliances, and travel are the most common. Home and kitchen items also see offers."
              },
              {
                q: "How do I know if an Onam coupon code on CouponsCrew is still valid?",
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

      {/* SIDEBAR CARD 2 - Onam Details */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
          Onam Details
        </h3>
        <div className="space-y-3">
          {[
            { name: "Atham (First Day)", status: "Sep 3, 2027" },
            { name: "Thiruvonam", status: "Sep 12, 2027" },
            { name: "Fourth Onam", status: "Sep 14, 2027" }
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
          <h3 className="font-extrabold text-[#1A1A2E] text-sm">Onam Tip</h3>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          Book travel first. Tickets to Kerala sell out quickly before Thiruvonam. Book transport before other purchases.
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
