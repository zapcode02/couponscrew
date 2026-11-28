'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import {
  ChevronRight,
  Calendar,
  Clock,
  ArrowRight,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Link2,
  Check,
  List,
  Sparkles,
  ShoppingBag,
  ChevronDown,
  CheckCircle2,
  Tag,
} from 'lucide-react';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';

const PAGE_URL = 'https://www.couponscrew.com/blog/indian-streetwear-cyber-monday-december-deals-2026';
const PAGE_TITLE = 'Best Indian Streetwear Brands: Cyber Monday & December Deals 2026';

const RELATED_POSTS = [
  {
    slug: 'black-friday-india-2026-best-deals',
    title: 'Black Friday India 2026: Best Deals on Tech, Fashion & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1795539520/Black_Friday_India_2026_Deals_pnubzc.webp',
    date: 'Nov 24, 2026',
    readTime: '8 min read',
    excerpt: 'Black Friday 2026 is on November 27. Best deals on Amazon, Flipkart, Myntra, Hostinger, Puma, Nike & more — phones, laptops, fashion, fitness & web hosting.',
  },
  {
    slug: 'myntra-grand-wedding-sale-2026',
    title: 'Myntra Grand Wedding Sale 2026: Shaadi Season Ke Liye Best Deals — Up to 80% OFF on Lehengas, Sherwanis & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794759670/Myntra_Grand_Wedding_Sale_so8s5g.webp',
    date: 'Nov 15, 2026',
    readTime: '7 min read',
    excerpt: 'Myntra Grand Wedding Sale is live with up to 80% OFF on lehengas, sherwanis, sarees, and wedding accessories. Plus, flat ₹300 OFF on your first app purchase.',
  },
  {
    slug: 'bhai-dooj-2026-best-gift-ideas',
    title: 'Bhai Dooj 2026: Best Gift Ideas for Brothers & Sisters — Watches, Perfumes & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794196720/Bhai_Dooj_2026_Festive_Celebration_ss93tl.webp',
    date: 'Nov 9, 2026',
    readTime: '9 min read',
    excerpt: 'Bhai Dooj 2026 is on 11 November. Best gift ideas for brothers and sisters — watches, perfumes, skincare, gadgets and more.',
  },
];

const FAQS = [
  {
    q: 'Which Indian streetwear brands have Cyber Monday deals in 2026?',
    a: "Underrated Club, Bewakoof, and Snitch all have active sales around Cyber Monday 2026 (November 30). Snitch's Black Friday sale runs Nov 27–Dec 1 at flat 50% off. Underrated Club has up to 65% off on its sale section. Bewakoof runs up to 80% off with an extra 10% cashback on app orders.",
  },
  {
    q: 'Is there a coupon code for Underrated Club?',
    a: "Yes — use CREW10 at checkout on underratedclub.com to get an extra 10% off on eligible orders. Get the code and any newer offers via CouponsCrew's Underrated Club page. Underrated Club sells primarily through its own website and is not widely listed on Myntra or AJIO.",
  },
  {
    q: 'What is the best Indian streetwear brand to buy in December 2026?',
    a: "It depends on what you need. Underrated Club is the pick for quality oversized essentials and cargos. Bewakoof is best for licensed pop-culture merch (Marvel, DC, Disney) and budget basics. Snitch is the go-to for trend-driven men's fashion — co-ords, formal cargos, shirts.",
  },
  {
    q: 'How do I get extra discount on Bewakoof in December 2026?',
    a: 'Order through the Bewakoof app to get an extra 10% cashback credited to your Bewakoof wallet within 24 hours. The cashback is redeemable on your next order up to 20% of the cart value. Stack this with any active sale or coupon code for the deepest discount.',
  },
  {
    q: 'Which Indian streetwear brands offer winter hoodies under ₹999?',
    a: "Bewakoof regularly drops 320 GSM hoodies at ₹999 during app sales. Underrated Club's sale section has sweatshirts and hoodies at reduced prices. Snitch's December sale includes hoodies from around ₹799 at flat 50% off during their Black Friday–Cyber Monday window.",
  },
];

const TABLE_OF_CONTENTS = [
  { id: 'quick-reference', label: 'Quick Reference: Cyber Monday Deals 2026' },
  { id: 'underrated-club', label: 'Underrated Club: Up to 65% Off' },
  { id: 'bewakoof', label: 'Bewakoof: Up to 80% Off + App Cashback' },
  { id: 'snitch', label: 'Snitch: Flat 50% Off Through Dec 1' },
  { id: 'where-to-shop', label: 'Where to Shop (With Extra Discounts)' },
  { id: 'december-angle', label: 'Why December is the Best Month' },
  { id: 'stack-deals', label: 'How to Stack Deals for Maximum Saving' },
  { id: 'faqs', label: 'Frequently Asked Questions' },
];

const SALE_TABLE = [
  { brand: 'Underrated Club', window: 'Ongoing (End of Season)', discount: 'Up to 65% off + extra 10% (CREW10)', bestFor: 'Oversized essentials, cargos, denim' },
  { brand: 'Bewakoof', window: 'Ongoing + App Sale', discount: 'Up to 80% off', bestFor: 'Licensed merch, graphic tees, joggers' },
  { brand: 'Snitch', window: 'Nov 27 – Dec 1', discount: 'Flat 50% off', bestFor: "Men's fashion, co-ords, cargos, shirts" },
  { brand: 'Bonkers Corner', window: 'Ongoing', discount: 'Up to 60% off', bestFor: 'Heavy hoodies, premium streetwear' },
  { brand: 'The Souled Store', window: 'Ongoing', discount: 'Up to 50% off', bestFor: 'Fandom tees, pop-culture merch' },
];

export default function IndianStreetwearBlog() {
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(PAGE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-6 flex-wrap select-none">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog" className="hover:text-[#5B4FBE] transition-colors">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-[#1A1A2E] font-semibold truncate">Indian Streetwear Cyber Monday 2026</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* MAIN ARTICLE */}
            <article className="lg:col-span-8 space-y-8">

              {/* Header */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 bg-[#FFF0EA] text-[#FF5722] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-xs">
                    <Tag size={13} className="text-[#FF5722]" />
                    Shopping Guide
                  </span>
                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold px-3 py-1 rounded-full">
                    <Sparkles size={12} className="text-amber-600" />
                    November 28, 2026
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A2E] leading-tight tracking-tight">
                  Best Indian Streetwear Brands: Cyber Monday &amp; December Deals 2026
                </h1>

                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium flex-wrap pt-1 border-b border-[#E8E8F0] pb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#5B4FBE]" />
                    <span>Nov 28, 2026</span>
                  </div>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} className="text-[#FF5722]" />
                    <span>7 min read</span>
                  </div>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                  <span className="text-[#1A1A2E] font-semibold">By CouponsCrew Editorial Team</span>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative w-full h-48 sm:h-106 rounded-3xl overflow-hidden shadow-xl border border-[#E8E8F0] bg-gray-100 group">
                <NextImage
                  src="https://res.cloudinary.com/dqjlffxja/image/upload/v1795889933/indian-streetwear-cyber-monday-december-deals-2026_pzrrb9.webp"
                  alt="Best Indian Streetwear Brands: Cyber Monday & December Deals 2026"
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 70vw, 800px"
                  priority
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              {/* Intro Box */}
              <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#FCFAFF] to-[#FFF2EA] rounded-3xl p-6 sm:p-8 border border-orange-100/80 shadow-md border-l-4 border-l-[#FF5722] space-y-5">
                <div className="absolute top-0 right-0 w-44 h-44 bg-[#FF5722]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#5B4FBE]/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 bg-[#FF5722]/10 border border-[#FF5722]/20 px-3.5 py-1 rounded-full text-lg sm:text-xl font-black text-[#1A1A2E] italic tracking-tight shadow-xs">
                    <Sparkles size={16} className="text-[#FF5722]" />
                    Cyber Monday is Monday.
                  </span>
                </div>
                <p className="text-base sm:text-lg text-[#1A1A2E] font-extrabold leading-snug tracking-tight border-b border-[#E8E8F0]/80 pb-3">
                  Three homegrown Indian streetwear brands — the biggest discounts of the year, right now.
                </p>
                <div className="space-y-3.5 text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  <p>
                    <strong className="text-[#5B4FBE] font-bold">Cyber Monday 2026 is on November 30.</strong> Underrated Club, Bewakoof, and Snitch are running their biggest sales of the year. Snitch&apos;s sale runs through December 1 at flat 50% off. Bewakoof is offering up to 80% off with extra cashback on the app. December is also prime time for winter wear clearance, wedding season fits, and New Year outfit shopping — which means these deals get better before they end.
                  </p>
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-orange-100 shadow-xs">
                    <p>
                      This guide covers where the real deals are across Indian streetwear — Underrated Club, Bewakoof, Snitch — with direct links to verified coupon codes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile Table of Contents */}
              <div className="lg:hidden bg-white rounded-2xl p-5 border border-[#E8E8F0] shadow-xs">
                <div className="flex items-center gap-2 font-bold text-[#1A1A2E] text-sm mb-3">
                  <List size={16} className="text-[#5B4FBE]" />
                  <span>In This Streetwear Guide</span>
                </div>
                <ul className="space-y-2 text-xs">
                  {TABLE_OF_CONTENTS.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="flex items-center gap-2 text-[#4A4A6A] hover:text-[#5B4FBE] transition-colors py-1">
                        <span className="w-5 h-5 rounded-full bg-[#F0EEFF] text-[#5B4FBE] font-bold text-[10px] flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SECTION 1: Quick Reference Table */}
              <section id="quick-reference" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF0EA] text-[#FF5722] flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    📅
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    Quick Reference: Indian Streetwear Cyber Monday Deals 2026
                  </h2>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0]">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-[#5B4FBE] text-white font-bold">
                        <th className="p-4 sm:px-6">Brand</th>
                        <th className="p-4 sm:px-6">Sale Window</th>
                        <th className="p-4 sm:px-6">Max Discount</th>
                        <th className="p-4 sm:px-6">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8E8F0]">
                      {SALE_TABLE.map((row, i) => (
                        <tr key={row.brand} className={i % 2 === 0 ? 'bg-white hover:bg-[#FAF9FF] transition-colors' : 'bg-[#F8F8FF] hover:bg-[#FAF9FF] transition-colors'}>
                          <td className="p-4 sm:px-6 font-semibold text-[#1A1A2E]">{row.brand}</td>
                          <td className="p-4 sm:px-6 text-[#4A4A6A]">{row.window}</td>
                          <td className="p-4 sm:px-6 font-bold text-[#FF5722]">{row.discount}</td>
                          <td className="p-4 sm:px-6 text-[#4A4A6A]">{row.bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-[#F0EEFF]/60 border border-[#5B4FBE]/20 rounded-xl p-3.5 text-xs sm:text-sm text-[#4A4A6A] font-medium">
                  All live deals updated in real time:{' '}
                  <Link href="/festival-offers/cyber-monday-offers" className="font-bold text-[#5B4FBE] hover:underline">CouponsCrew Cyber Monday Offers →</Link>
                </div>
              </section>

              {/* SECTION 2: Underrated Club */}
              <section id="underrated-club" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#F0EEFF] text-[#5B4FBE] flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    👕
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    Underrated Club: End of Season Sale Up to 65% Off
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  Underrated Club is a homegrown Indian streetwear brand built around quality, comfort, and everyday style — known for oversized essentials, shirts, cargos, denim, and modern streetwear staples. In June 2026, Underrated Club expanded its quick-commerce network across Mumbai and Bengaluru, making selected products available through faster delivery channels.
                </p>

                <div className="space-y-5">
                  <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#FFF9F5] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base sm:text-lg font-black text-[#1A1A2E]">What&apos;s on Sale</h3>
                    <p className="text-sm text-[#4A4A6A] leading-relaxed font-medium">
                      The URC End of Season Sale has 170+ products for men and 180+ for women — same design process, same fabric testing as full-price drops. Best picks: oversized tees, cargos (the brand&apos;s signature silhouette), sweatshirts and hoodies for winter, denim in relaxed and straight cuts.
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#FFF9F5] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base sm:text-lg font-black text-[#1A1A2E]">CouponsCrew Exclusive: Code CREW10</h3>
                    <p className="text-sm text-[#4A4A6A] leading-relaxed font-medium">
                      Use coupon code <strong className="text-[#5B4FBE]">CREW10</strong> at checkout on underratedclub.com for an extra 10% OFF on eligible orders. That stacks on top of whatever the sale price already is — if something is 40% off, you&apos;re walking away at 50% off effectively.
                    </p>
                  </div>

                  <div className="bg-[#FAF9FF] border border-[#E8E8F0] rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#1A1A2E] tracking-wide uppercase">
                      <CheckCircle2 size={14} className="text-[#5B4FBE]" />
                      <span>December Wedding Season Angle</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#4A4A6A] font-medium">
                      {[
                        "Underrated Club's cargos and oversized shirts work as wedding guest casuals for evening sangeets and mehendi functions",
                        'Relaxed-fit denim and structured shirts cover cocktail events without looking overdressed',
                        'December is peak wedding month — brands push exactly these styles',
                      ].map((tip) => (
                        <li key={tip} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-[#E8E8F0]">
                          <span className="text-[#5B4FBE] font-bold mt-0.5">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 text-sm">
                  <Link href="/stores/underrated-club-coupon-code" className="inline-flex items-center gap-1.5 bg-[#F0EEFF] text-[#5B4FBE] font-bold px-4 py-2 rounded-xl hover:bg-[#E3DFFF] transition-colors shadow-2xs text-xs">
                    Get Code CREW10
                  </Link>
                </div>
              </section>

              {/* SECTION 3: Bewakoof */}
              <section id="bewakoof" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    🎨
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    Bewakoof: Up to 80% Off + Extra 10% App Cashback
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  Bewakoof is India&apos;s most-shopped homegrown fashion brand — clean basics, licensed pop-culture merch (Marvel, DC, Disney, Naruto, F.R.I.E.N.D.S), and pricing that rarely crosses ₹999 during sales.
                </p>

                <div className="space-y-5">
                  <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#FFF9F5] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base sm:text-lg font-black text-[#1A1A2E]">Three Categories That Drive the Best Value</h3>
                    <ul className="space-y-2 text-sm text-[#4A4A6A] font-medium">
                      <li className="flex items-start gap-2"><span className="text-[#5B4FBE] font-bold mt-0.5">1.</span><span><strong>Graphic &amp; oversized tees</strong> — Marvel, DC, Disney licensed merch. Marvel Oversized Tee consistently priced at ₹699 during app sales.</span></li>
                      <li className="flex items-start gap-2"><span className="text-[#5B4FBE] font-bold mt-0.5">2.</span><span><strong>Joggers &amp; cargo joggers</strong> — ₹999 for two during combo sales.</span></li>
                      <li className="flex items-start gap-2"><span className="text-[#5B4FBE] font-bold mt-0.5">3.</span><span><strong>Hoodies &amp; sweatshirts</strong> — 320 GSM hoodies drop to ₹999 on app.</span></li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#F9F8FF] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base sm:text-lg font-black text-[#1A1A2E]">How to Get Maximum Discount</h3>
                    <p className="text-sm text-[#4A4A6A] leading-relaxed font-medium">
                      Order through the <strong>Bewakoof app</strong> for extra 10% cashback credited within 24 hours — redeemable on your next order up to 20% of cart value. Stack with any active coupon code at checkout. Bewakoof is also listed on{' '}
                      <Link href="/stores/myntra-coupon-code" className="font-bold text-[#5B4FBE] hover:underline">Myntra</Link> and{' '}
                      <Link href="/stores/ajio-coupon-code" className="font-bold text-[#5B4FBE] hover:underline">AJIO</Link> — check both for combo discounts.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FFF5F2] border border-[#FF5722]/20 rounded-xl p-3.5 text-xs sm:text-sm text-[#4A4A6A] font-medium">
                  💡 <strong>December angle:</strong> Bewakoof&apos;s licensed Marvel and DC hoodies make great Christmas gifts in the ₹699–₹999 range — the fandom angle is unmatched among Indian streetwear brands.
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { href: '/stores/myntra-coupon-code', label: 'Myntra Coupons' },
                    { href: '/stores/ajio-coupon-code', label: 'AJIO Coupons' },
                  ].map((link) => (
                    <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 bg-[#F0EEFF] text-[#5B4FBE] font-bold px-4 py-2 rounded-xl hover:bg-[#E3DFFF] transition-colors shadow-2xs text-xs">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </section>

              {/* SECTION 4: Snitch */}
              <section id="snitch" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    🧢
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    Snitch: Flat 50% Off Through December 1
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  Snitch announced its biggest Black Friday Sale yet — flat 50% off on new drops along with a range of exclusive deals, running from 27 November to 1 December across the Snitch app, website, and all retail stores nationwide. Founded in 2019 in Bengaluru, Snitch scaled to ₹506 crore revenue by FY25 — one of the fastest growth trajectories in Indian D2C fashion.
                </p>

                <div className="space-y-5">
                  <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#FFF9F5] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-3 shadow-xs">
                    <h3 className="text-base sm:text-lg font-black text-[#1A1A2E]">What to Pick Up at Flat 50% Off</h3>
                    <ul className="space-y-2 text-sm text-[#4A4A6A] font-medium">
                      {[
                        'Oversized graphic tees (originally ₹999–₹1,199 → ~₹500–₹600)',
                        "Co-ord sets — Snitch's strongest category for the December party season",
                        'Formal cargos — works for weddings, New Year\'s Eve, office parties',
                        'Shirts — Cuban collar and camp collar styles',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 bg-white p-3 rounded-xl border border-[#E8E8F0]">
                          <span className="text-[#5B4FBE] font-bold mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#FFF5F2] border border-[#FF5722]/20 rounded-xl p-3.5 text-xs sm:text-sm text-[#4A4A6A] font-medium">
                  ⚠️ <strong>Heads up:</strong> This sale closes <strong>December 1</strong>. If you&apos;re reading this after that date, Snitch typically follows up with a year-end December sale — check the app.
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link href="/stores/myntra-coupon-code" className="inline-flex items-center gap-1.5 bg-[#F0EEFF] text-[#5B4FBE] font-bold px-4 py-2 rounded-xl hover:bg-[#E3DFFF] transition-colors shadow-2xs text-xs">
                    Myntra Coupons
                  </Link>
                </div>
              </section>

              {/* SECTION 5: Where to Shop */}
              <section id="where-to-shop" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    🛍️
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    Where to Shop Indian Streetwear in December
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  Not all these brands have dedicated CouponsCrew pages yet, but the platforms they sell on do. Here&apos;s where to stack deals:
                </p>

                <div className="space-y-4">
                  {[
                    {
                      name: 'Myntra',
                      href: '/stores/myntra-coupon-code',
                      detail: "Bewakoof, Snitch, The Souled Store, Bonkers Corner, and 1,000+ other Indian brands are listed. Myntra's End of Reason Sale typically runs in December, adding an extra 10–40% on top of brand discounts.",
                    },
                    {
                      name: 'AJIO',
                      href: '/stores/ajio-coupon-code',
                      detail: "AJIO's Indian brand curation is strong. Bewakoof is listed here with periodic AJIO-exclusive flash deals. The AJIO app often has steeper discounts than the website for the same products.",
                    },
                    {
                      name: 'Amazon',
                      href: '/stores/amazon-coupon-code',
                      detail: "The Souled Store and select Bewakoof products are available. Amazon's December sale window runs alongside Cyber Monday through mid-December.",
                    },
                  ].map((p) => (
                    <div key={p.name} className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#FFF9F5] border border-[#E8E8F0] rounded-2xl p-5 sm:p-6 space-y-2 shadow-xs">
                      <Link href={p.href} className="font-black text-base text-[#5B4FBE] hover:underline">{p.name}</Link>
                      <p className="text-sm text-[#4A4A6A] leading-relaxed font-medium">{p.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { href: '/stores/myntra-coupon-code', label: 'Myntra Coupons' },
                    { href: '/stores/ajio-coupon-code', label: 'AJIO Coupons' },
                    { href: '/stores/amazon-coupon-code', label: 'Amazon Coupons' },
                  ].map((link) => (
                    <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 bg-[#F0EEFF] text-[#5B4FBE] font-bold px-4 py-2 rounded-xl hover:bg-[#E3DFFF] transition-colors shadow-2xs text-xs">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </section>

              {/* SECTION 6: December Angle */}
              <section id="december-angle" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    📅
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    December 2026: Why It&apos;s the Best Month for Indian Streetwear Shopping
                  </h2>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      rule: '1. Wedding season fits.',
                      detail: "December is peak wedding month in India. Brands push co-ords, formal cargos, and statement shirts hard. Snitch's co-ord sets and Underrated Club's structured shirts are the two categories that work best for sangeet and cocktail events without looking overdressed.",
                      num: '01',
                    },
                    {
                      rule: '2. Winter wear clearance.',
                      detail: 'Apparel brands in India have brought forward their year-end festival sales this season to clear excess winter wear inventory. That means hoodies, sweatshirts, and cargos get marked down hard through the month.',
                      num: '02',
                    },
                    {
                      rule: '3. New Year outfit shopping.',
                      detail: 'Dec 25–31 is the heaviest online fashion shopping window of the year after Diwali. Brands that have inventory left after Cyber Monday will drop prices further in the final week to clear stock before January.',
                      num: '03',
                    },
                  ].map((item) => (
                    <div key={item.rule} className="relative overflow-hidden bg-gradient-to-r from-[#FFF5F2] via-[#FFF9F5] to-white border border-[#FF5722]/20 rounded-2xl p-5 space-y-2 shadow-2xs hover:border-[#FF5722]/40 transition-colors">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-black text-[#1A1A2E] text-sm sm:text-base tracking-tight">{item.rule}</p>
                        <span className="text-xs font-black text-[#FF5722] bg-[#FF5722]/10 px-2.5 py-1 rounded-full shrink-0">{item.num}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A4A6A] leading-relaxed font-medium">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#FFF5F2] border border-[#FF5722]/20 rounded-xl p-3.5 text-xs sm:text-sm text-[#4A4A6A] font-medium">
                  💡 <strong>Pro tip:</strong> If you can wait until December 26–28, end-of-year clearance prices are usually steeper than Cyber Monday for carry-over inventory.
                </div>
              </section>

              {/* SECTION 7: Stack Deals */}
              <section id="stack-deals" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-sm space-y-6 group transition-all duration-300 hover:shadow-md">
                <div className="flex items-center gap-3 border-b border-[#E8E8F0]/80 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-2xl shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    🛒
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                    How to Stack Deals for Maximum Saving
                  </h2>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      rule: 'Underrated Club exclusive: Use code CREW10.',
                      detail: 'Use CREW10 at checkout on underratedclub.com for an extra 10% off eligible orders. Bewakoof and Snitch also accept codes at checkout — even 10% off a sale price adds up on bigger orders.',
                      num: '01',
                      link: { href: '/stores/underrated-club-coupon-code', label: 'Get the code on CouponsCrew' },
                    },
                    {
                      rule: 'Buy via Myntra or AJIO.',
                      detail: 'Platform-level discounts stack on top of brand markdowns. Use Myntra or AJIO codes at checkout for the final saving.',
                      num: '02',
                    },
                    {
                      rule: 'Bewakoof app cashback.',
                      detail: 'Always order on the app. Extra 10% cashback credited within 24 hours, usable on next order up to 20% of cart value.',
                      num: '03',
                    },
                    {
                      rule: 'Combo buys.',
                      detail: "All three brands have better per-unit pricing on 2+ item combos. Bewakoof's buy-2-tees and Snitch's combo co-ords are the strongest value plays.",
                      num: '04',
                    },
                    {
                      rule: 'Check Cyber Monday and Christmas offers.',
                      detail: 'Aggregated deals from all platforms in one place — codes get refreshed as the season progresses.',
                      num: '05',
                      link: { href: '/festival-offers/cyber-monday-offers', label: 'Cyber Monday offers' },
                    },
                  ].map((item) => (
                    <div key={item.rule} className="relative overflow-hidden bg-gradient-to-r from-[#FFF5F2] via-[#FFF9F5] to-white border border-[#FF5722]/20 rounded-2xl p-5 space-y-2 shadow-2xs hover:border-[#FF5722]/40 transition-colors">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-black text-[#1A1A2E] text-sm sm:text-base tracking-tight">{item.rule}</p>
                        <span className="text-xs font-black text-[#FF5722] bg-[#FF5722]/10 px-2.5 py-1 rounded-full shrink-0">{item.num}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A4A6A] leading-relaxed font-medium">
                        {item.detail}
                        {item.link && (
                          <>{' '}<Link href={item.link.href} className="font-bold text-[#5B4FBE] hover:underline">{item.link.label}</Link>.</>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Cyber Monday CTA */}
              <div className="bg-gradient-to-r from-[#5B4FBE]/5 via-orange-500/5 to-transparent border border-[#5B4FBE]/20 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-[#5B4FBE] uppercase tracking-wider block">🏷️ All Deals in One Place</span>
                  <h3 className="font-extrabold text-[#1A1A2E] text-base mt-0.5">Live Cyber Monday 2026 Coupon Codes</h3>
                  <p className="text-xs text-gray-500 mt-1">Verified codes across Underrated Club, Bewakoof, Snitch, Myntra, AJIO &amp; more — updated as deals drop.</p>
                </div>
                <Link
                  href="/festival-offers/cyber-monday-offers"
                  className="inline-flex items-center gap-2 bg-[#5B4FBE] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#4d42a6] transition-colors shrink-0 shadow-sm"
                >
                  <span>Cyber Monday Offers 2026</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* SECTION 8: FAQs */}
              <section id="faqs" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8F0] shadow-xs space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-xl shrink-0">
                    ❓
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
                    Indian Streetwear December 2026: FAQ
                  </h2>
                </div>

                <div className="space-y-3">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="border border-[#E8E8F0] rounded-2xl overflow-hidden transition-colors">
                        <button
                          type="button"
                          onClick={() => toggleFaq(idx)}
                          className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#1A1A2E] hover:bg-[#FAF9FF] transition-colors"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown size={18} className={`text-gray-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#5B4FBE]' : ''}`} />
                        </button>
                        {isOpen && (
                          <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#4A4A6A] leading-relaxed border-t border-[#F0EEFF] pt-3 bg-[#FAF9FF]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Closing Callout */}
              <div className="bg-gradient-to-br from-[#1A1A2E] via-[#5B4FBE] to-[#FF5722] rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-3">
                <h3 className="text-xl sm:text-2xl font-black leading-snug italic">
                  December is genuinely the best month to build your streetwear wardrobe.
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-2xl">
                  Cyber Monday kicks it off, Christmas week keeps discounts going, and end-of-season clearance finishes the job. Check all active deals on CouponsCrew.
                </p>
                <div className="pt-2">
                  <Link
                    href="/festival-offers/cyber-monday-offers"
                    className="inline-flex items-center gap-2 bg-white text-[#1A1A2E] text-xs font-extrabold px-5 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-sm"
                  >
                    <span>Explore Cyber Monday Offers</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Share Bar */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E8F0] flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1A1A2E]">
                  <Share2 size={16} className="text-[#5B4FBE]" />
                  <span>Share this guide</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8E8F0] text-xs font-semibold hover:bg-gray-50 text-[#1A1A2E] transition-colors"
                  >
                    {copied ? <Check size={13} className="text-emerald-600" /> : <Link2 size={13} />}
                    <span>{copied ? 'Copied' : 'Copy Link'}</span>
                  </button>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(PAGE_TITLE)}&url=${encodeURIComponent(PAGE_URL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-[#E8E8F0] hover:bg-gray-50 text-[#1A1A2E] transition-colors"
                    aria-label="Share on X"
                  >
                    <Twitter size={14} />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PAGE_URL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-[#E8E8F0] hover:bg-gray-50 text-[#1A1A2E] transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <Facebook size={14} />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-[#E8E8F0] hover:bg-gray-50 text-[#1A1A2E] transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={14} />
                  </a>
                </div>
              </div>

            </article>

            {/* SIDEBAR */}
            <aside className="lg:col-span-4 space-y-6">

              {/* Table of Contents Desktop */}
              <div className="hidden lg:block bg-white rounded-3xl p-6 border border-[#E8E8F0] shadow-sm sticky top-24">
                <div className="flex items-center gap-2 pb-3 border-b border-[#E8E8F0] font-extrabold text-[#1A1A2E] text-sm">
                  <List size={16} className="text-[#5B4FBE]" />
                  <span>Table of Contents</span>
                </div>
                <nav className="mt-4 space-y-2.5">
                  {TABLE_OF_CONTENTS.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-start gap-2.5 text-xs text-[#4A4A6A] hover:text-[#5B4FBE] transition-colors py-1"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#F0EEFF] group-hover:bg-[#5B4FBE] group-hover:text-white text-[#5B4FBE] font-bold text-[10px] flex items-center justify-center shrink-0 transition-colors">
                        {idx + 1}
                      </span>
                      <span className="leading-snug pt-0.5">{item.label}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-6 pt-5 border-t border-[#E8E8F0] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1A1A2E]">
                    <Tag size={16} className="text-orange-500" />
                    <span>Exclusive Code: CREW10</span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Use <strong>CREW10</strong> at checkout on underratedclub.com for an extra 10% off eligible orders — stacks on top of sale prices.
                  </p>
                </div>
              </div>

              {/* Related Posts Widget */}
              <div className="bg-white rounded-3xl p-6 border border-[#E8E8F0] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E8F0]">
                  <h3 className="font-extrabold text-[#1A1A2E] text-base">Related Guides</h3>
                  <Link href="/blog" className="text-xs font-bold text-[#5B4FBE] hover:underline">View All</Link>
                </div>

                <div className="space-y-4">
                  {RELATED_POSTS.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group flex gap-3 items-start p-2 rounded-2xl hover:bg-[#F8F8FF] transition-all"
                    >
                      <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E8E8F0]">
                        <NextImage src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-[#5B4FBE] uppercase">{post.category}</span>
                        <h4 className="text-xs font-bold text-[#1A1A2E] group-hover:text-[#5B4FBE] transition-colors line-clamp-2 leading-snug">{post.title}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CouponsCrew Banner Widget */}
              <div className="bg-gradient-to-br from-[#5B4FBE] to-[#7C3AED] rounded-3xl p-6 text-white shadow-md relative overflow-hidden space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-yellow-300" />
                </div>
                <h3 className="font-black text-lg text-white leading-snug">
                  Save Extra With Verified Coupon Codes
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Stack Cyber Monday prices with verified coupons on Underrated Club, Bewakoof, Myntra, AJIO &amp; Amazon.
                </p>
                <Link
                  href="/festival-offers/cyber-monday-offers"
                  className="inline-flex items-center gap-2 bg-white text-[#5B4FBE] text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors mt-2"
                >
                  <span>View Cyber Monday Deals</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

            </aside>
          </div>
        </div>
      </main>

      {/* Read More Section */}
      <section className="py-12 sm:py-16 border-t border-[#E8E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest block mb-1">EXPLORE MORE</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">Read More Blogs</h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">Discover more money-saving tips, shopping guides and exclusive deal updates.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RELATED_POSTS.map((blog) => (
              <div key={blog.slug} className="bg-white border border-[#E8E8F0] rounded-3xl overflow-hidden shadow-xs hover:shadow-md hover:border-purple-200 transition-all flex flex-col justify-between">
                <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100">
                  <NextImage src={blog.image} alt={blog.title} fill className="object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block bg-[#F0EEFF] text-[#5B4FBE] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                      {blog.category}
                    </span>
                    <h3 className="font-extrabold text-base sm:text-lg text-[#1A1A2E] leading-snug">{blog.title}</h3>
                    <p className="text-xs text-[#4A4A6A] line-clamp-3 leading-relaxed">{blog.excerpt}</p>
                  </div>
                  <div className="pt-4 border-t border-[#E8E8F0] flex items-center justify-between text-xs text-gray-500 font-medium">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Calendar size={13} className="text-gray-400" />{blog.date}</span>
                      <span className="flex items-center gap-1"><Clock size={13} className="text-gray-400" />{blog.readTime}</span>
                    </div>
                    <Link href={`/blog/${blog.slug}`} className="text-[#5B4FBE] font-bold hover:underline flex items-center gap-1">
                      <span>Read More</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center pt-4">
            <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-[#5B4FBE] text-[#5B4FBE] font-bold hover:bg-[#5B4FBE] hover:text-white transition-colors">
              <span>View All Blogs</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
