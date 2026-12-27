'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { RAKSHABANDHAN_OFFERS_DATA } from './rakshaBandhanOffersData';
import {
  LayoutGrid, Store, Sparkles, ShoppingBag, AlertCircle, ShieldCheck,
  HelpCircle, BookOpen, ChevronRight, ChevronDown,
  ArrowRight, Gift, Plus, ExternalLink, Star,
} from 'lucide-react';

export default function RakshaBandhanOffers() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [expandedOffers, setExpandedOffers] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => setExpandedOffers((prev) => ({ ...prev, [id]: !prev[id] }));
  const getCategoryBadgeClass = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes('electronics') || cat.includes('gadgets')) return 'text-orange-700 bg-orange-100';
    if (cat.includes('fashion') || cat.includes('ethnic')) return 'text-pink-700 bg-pink-100';
    if (cat.includes('beauty') || cat.includes('gifts')) return 'text-rose-700 bg-rose-100';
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
                  <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Raksha Bandhan Sale 2027 – Rakhi Offers, Gift Deals & Coupon Codes</h1>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    
                    Raksha Bandhan 2027 falls on Tuesday, August 17, 2027, in India. The Purnima tithi begins on the morning of August 16 and ends at around 12:58 PM on August 17. According to the panchang for New Delhi, the rakhi can be tied from about 5:51 AM to 12:58 PM on August 17, and Bhadra ends before sunrise that day. In the United States, where the tithi falls earlier on the clock, the date is Monday, August 16.

Rakhi comes just two days after Independence Day on August 15, which falls on a Sunday in 2027. The two events overlap, so stores often run combined sales with rakhis, gifts, and general offers running side by side.

This page covers verified Raksha Bandhan 2027 deals and coupon codes from stores listed on CouponsCrew, updated as offers go live.
                  </p>
                </div>
              </div>
              <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm min-h-[300px]">
                <img src="https://res.cloudinary.com/dqjlffxja/image/upload/v1789519911/Raksha_Bandhan_wpscfy.webp" alt="Raksha Bandhan Offers 2026" className="absolute inset-0 w-full h-full object-cover z-0" />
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
                <h4 className="font-bold text-gray-900 text-sm leading-tight">Never Miss a Rakhi Deal!</h4>
                <p className="text-[11px] text-gray-600 mt-1 leading-snug">Get the latest Raksha Bandhan offers and gifts in your inbox.</p>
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
                  <h2 className="text-lg font-extrabold text-gray-900 leading-tight">Top Raksha Bandhan Offers 2026</h2>
                  <p className="text-xs text-gray-500">Handpicked Raksha Bandhan deals and gift ideas from Amazon, Flipkart, Myntra, Nykaa and Puma.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {RAKSHABANDHAN_OFFERS_DATA.map((offer) => (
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
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">Best Raksha Bandhan Gift Deals by Top Brands</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">Discover the best Raksha Bandhan gifting deals and special offers.</p>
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
              { name: 'Blinkit', slug: 'blinkit-coupon-code', logoBg: '#FDF7E3', logoImage: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787796580/blinkit-logo_f9retd.webp', discountLabel: 'Up to 35% OFF' },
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
            <div className="lg:col-span-7 space-y-10">
              <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
                  <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Raksha Bandhan 2026</span>
                </div>
                <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">Raksha Bandhan 2026 — The Festival of Brothers and Sisters</h2>
                <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
                  <p>Raksha Bandhan in 2026 falls on Friday, August 28. It is one of India&apos;s most beloved festivals, celebrating the bond between brothers and sisters. Sisters tie a rakhi (sacred thread) on their brother&apos;s wrist, and brothers give gifts and sweets in return. The festival is celebrated across North India, Maharashtra, Gujarat, Rajasthan and throughout the Indian diaspora.</p>
                  <p>Raksha Bandhan is one of the biggest gifting occasions of the year — second only to Diwali in terms of gifting spend. Personalised gifts, gadgets, wearables, fashion accessories, beauty hampers, sweets and rakhis are the most popular purchases. Amazon and Flipkart run dedicated Raksha Bandhan gifting storefronts every year.</p>
                  <p><strong>Best Raksha Bandhan gifting ideas:</strong> Smartwatches and fitness bands (popular brother gifts), beauty and skincare hampers (popular sister gifts), personalised gift sets, fashion accessories, perfumes, sweets and dry fruits, and designer rakhis with gift combos.</p>
                  <p><strong>Shopping tip:</strong> Order Raksha Bandhan gifts at least 7 to 10 days before August 28 to ensure delivery before the festival, especially if the gift needs to be sent to another city.</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#1A1A2E] to-[#2D2570] rounded-3xl p-8 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-6 bg-white/40 rounded-full block"></span>
                  <span className="text-xs font-black text-white/60 uppercase tracking-widest">From CouponsCrew</span>
                </div>
                <h2 className="text-2xl font-black text-white leading-tight">Happy Raksha Bandhan 2026!</h2>
                <div className="mt-4 space-y-3 text-sm text-white/75 leading-relaxed">
                  <p>CouponsCrew will update this page with live Raksha Bandhan 2026 deals, verified coupon codes and gift alerts from Amazon, Flipkart, Myntra and 500+ brands as the sale goes live.</p>
                  <p className="text-white font-black tracking-wide pt-2">Happy Raksha Bandhan 2026 — from everyone at CouponsCrew!</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-5 lg:sticky lg:top-8 self-start">
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2"><HelpCircle className="w-4 h-4 text-[#D97706]" /><h3 className="font-extrabold text-[#1A1A2E] text-sm">Raksha Bandhan FAQ 2026</h3></div>
                <div className="space-y-2">
                  {[
                    { q: 'When is Raksha Bandhan 2026?', a: 'Raksha Bandhan 2026 falls on Friday, August 28, 2026.' },
                    { q: 'Which platforms run Raksha Bandhan sales?', a: 'Amazon, Flipkart, Myntra, Nykaa and Puma all run dedicated Raksha Bandhan sales around August 28 with discounts on gifts, fashion, gadgets and beauty products.' },
                    { q: 'What are the best Raksha Bandhan gifts for brothers?', a: 'Smartwatches, fitness bands, earphones, gaming accessories, sports shoes, wallets and personalised gifts are the most popular Raksha Bandhan gifts for brothers.' },
                    { q: 'What are the best Raksha Bandhan gifts for sisters?', a: 'Beauty hampers, skincare sets, perfumes, fashion accessories, jewellery, handbags and personalised gift boxes are the most popular Raksha Bandhan gifts for sisters.' },
                    { q: 'Where can I find verified Raksha Bandhan promo codes?', a: 'CouponsCrew maintains tested and verified Raksha Bandhan promo codes for Amazon, Flipkart, Myntra, Nykaa and 500+ brands. Check this page and individual store pages.' },
                  ].map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                      <div key={index} className={`border rounded-xl transition-all duration-300 ${isOpen ? 'border-[#D97706] bg-[#FFFBEB]' : 'border-[#E8E8F0] bg-white hover:border-[#D97706]/40'}`}>
                        <button onClick={() => toggleAccordion(index)} aria-expanded={isOpen} className="w-full flex items-center justify-between p-3 text-left focus:outline-none rounded-xl">
                          <span className={`text-xs font-bold pr-2 transition-colors ${isOpen ? 'text-[#D97706]' : 'text-[#1A1A2E]'}`}>{faq.q}</span>
                          <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'bg-[#D97706] text-white rotate-45' : 'bg-gray-100 text-[#4A4A6A] rotate-0'}`}><Plus className="w-3.5 h-3.5" /></div>
                        </button>
                        <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                          <div className="overflow-hidden"><div className="px-3 pb-3"><div className="h-px w-full bg-[#E8E8F0] mb-2" /><p className="text-[11px] text-[#4A4A6A] leading-relaxed font-medium">{faq.a}</p></div></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
                <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#22C55E]" />Raksha Bandhan Details</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Date', status: 'Aug 28, 2026' },
                    { name: 'Day', status: 'Friday' },
                    { name: 'Main Region', status: 'Pan India' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1.5 border-b border-[#E8E8F0] last:border-0">
                      <span className="text-xs font-medium text-[#1A1A2E]">{item.name}</span>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full text-[#22C55E] bg-[#F0FDF4] border border-[#22C55E]/20">{item.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[#FFF8E7] rounded-2xl border border-[#FF9900]/20 p-5">
                <div className="flex items-center gap-2 mb-2"><AlertCircle className="w-4 h-4 text-[#FF9900]" /><h3 className="font-extrabold text-[#1A1A2E] text-sm">Rakhi Gifting Tip</h3></div>
                <p className="text-xs text-[#4A4A6A] leading-relaxed">Order Raksha Bandhan gifts at least 7 to 10 days before August 28 to ensure delivery before the festival — especially for gifts being sent to another city. Amazon and Flipkart offer same-day and next-day delivery for Rakhi gifts in select cities.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
