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
  Heart,
  ExternalLink,
  Copy,
  Check,
  Lock,
  RefreshCw,
  Headset,
  ArrowRight,
  TrendingUp,
  Info,
  AlertCircle
} from 'lucide-react';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';
import { Coupon, MEESHO_COUPONS } from './meeshoCoupons';

export type { Coupon };

function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ');
}

// TODO: replace with real affiliate tracking link once available
const AFFILIATE_URL = 'https://www.meesho.com/';

export default function MeeshoStore() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [activeModalCoupon, setActiveModalCoupon] = useState<Coupon | null>(null);
  const [expandedCouponId, setExpandedCouponId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isReadMore, setIsReadMore] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [newsEmail, setNewsEmail] = useState<string>('');
  const [newsSubscribed, setNewsSubscribed] = useState<boolean>(false);
  const [newsSubmitting, setNewsSubmitting] = useState<boolean>(false);
  const [newsError, setNewsError] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('Latest');

  const coupons: Coupon[] = MEESHO_COUPONS;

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

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim() || newsSubmitting) return;

    setNewsSubmitting(true);
    setNewsError('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsEmail.trim() }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Subscription failed');
      }

      setNewsSubscribed(true);
      setNewsEmail('');
      setTimeout(() => setNewsSubscribed(false), 5000);
    } catch {
      setNewsError('Something went wrong. Please try again.');
      setTimeout(() => setNewsError(''), 5000);
    } finally {
      setNewsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'How do I use a Meesho coupon code?',
      a: 'To use a Meesho coupon code, browse verified codes here on CouponsCrew, copy your preferred code by clicking “Get Deal”, and paste it into the promo code field during checkout on the Meesho app or website. For no-code deals, clicking “Get Deal” takes you directly to the offer page on Meesho.'
    },
    {
      q: 'Does Meesho offer free delivery?',
      a: 'Yes. Meesho offers free delivery on all orders with no minimum cart value required. This free delivery policy applies across categories including fashion, home, beauty and electronics, making it one of the most buyer-friendly shipping policies in Indian e-commerce.'
    },
    {
      q: 'Why is my Meesho coupon code not working?',
      a: 'A Meesho promo code may not work if it has expired, if the products in your cart do not qualify for that specific offer, or if you have not met the minimum order value stated in the offer terms. Always check the offer details before applying a code at checkout.'
    },
    {
      q: 'Can I return products bought on Meesho?',
      a: 'Yes. Meesho has a return and exchange policy that allows you to raise a return request within the specified window after delivery. The exact return period depends on the product category. Raise a return through the Meesho app or website with your order details.'
    },
    {
      q: 'Is Meesho safe to buy from?',
      a: 'Yes. Meesho is one of India’s largest e-commerce platforms, backed by marquee investors including SoftBank, Sequoia, and Meta. Sellers on Meesho are verified, and the platform has buyer protection policies in place for returns, refunds, and disputes.'
    },
    {
      q: 'How often are Meesho coupons updated on CouponsCrew?',
      a: 'Our team verifies and updates Meesho coupons every day. Expired codes are removed immediately so you never waste time trying a dead offer. The best available Meesho deals are always shown at the top of this page.'
    },
    {
      q: 'What categories can I shop on Meesho?',
      a: 'Meesho covers a wide range of categories including women’s fashion, men’s clothing, kids’ wear, beauty and personal care, home and kitchen, footwear, bags and accessories, electronics, and more. It is especially known for affordable ethnic wear, sarees, and home essentials at factory-direct prices.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      {/* ==========================================
          BREADCRUMBS & HERO CONTAINER
          ========================================== */}
      <section className="w-full bg-[#FFFFFF] pt-6 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2  text-xs md:text-sm text-[#4A4A6A] select-none mb-6">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors font-medium">Home</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link href="/stores" className="hover:text-[#5B4FBE] transition-colors font-medium">Stores</Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-[#5B4FBE] font-semibold">Meesho Coupon Code</span>
          </div>

          {/* Main Hero Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Store Detail Card (Left 7 Columns) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#E8E8F0] shadow-sm flex flex-col justify-between">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Logo Section */}
                <div className="flex flex-col items-center gap-3">
                  <a
                    href={AFFILIATE_URL}
                    target="_blank"
                    rel="noopener noreferrer nofollow sponsored"
                    className="w-28 h-28 bg-[#F9EEF7] border border-[#E8E8F0] rounded-2xl flex items-center justify-center p-4 shadow-sm shrink-0"
                  >
                    <img
                      src="https://res.cloudinary.com/dqjlffxja/image/upload/v1798303573/messho_nthkgt.webp"
                      alt="Meesho Logo"
                      className="w-full h-auto object-contain"
                    />
                  </a>
                  {/* Rating indicator */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1 bg-[#FFF8E7] text-[#FFB000] px-2.5 py-0.5 rounded-full text-xs font-bold border border-[#FFE7B3]">
                      <Star size={12} className="fill-current" />
                      <span>4.4 / 5</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase">User Rating</span>
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex-1 space-y-4">
                  <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-black text-[#1A1A2E] tracking-tight">Meesho Coupon Codes</h1>
                  </div>

                  <p className="text-sm md:text-base leading-relaxed text-[#4A4A6A]">
                    Get the best savings with the latest Meesho coupon code this Dec 2026. Enjoy 82% off the BRIT ACCENT Perfume Combo, 80% off Bellavita Unisex Perfumes, and 79% off the Women's Utility Jacket. New shoppers can also claim up to 35% off their first app order on eligible purchases. Looking for a Meesho promo code? We regularly verify the latest offers to help you save on perfumes, fashion, beauty, home essentials, baby care, and everyday shopping.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-[#E8E8F0] flex flex-wrap items-center gap-4">
                <a
                  href={AFFILIATE_URL}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className="bg-[#5B4FBE] hover:bg-[#7D1663] text-white font-extrabold text-sm px-7 py-3.5 rounded-xl transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                  <span>Visit Meesho</span>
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

            {/* Promo Banner Image (Right 5 Columns) — desktop only */}
            <a
              href={AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              className="hidden lg:block lg:col-span-5 relative overflow-hidden rounded-3xl shadow-sm h-full aspect-[770/563]"
            >
              <NextImage
                src="https://res.cloudinary.com/dqjlffxja/image/upload/v1798303573/messho_nthkgt.webp"
                alt="Meesho Offers"
                fill
                sizes="(max-width: 1024px) 0px, 480px"
                referrerPolicy="no-referrer"
                className="object-contain p-16 w-full h-full bg-[#F9EEF7]"
                priority
              />
            </a>
          </div>
        </div>
      </section>

      {/* ==========================================
          STATS STRIP ACCENT BAR — desktop only
          ========================================== */}
      <section className="hidden lg:block bg-white border-b border-[#E8E8F0] py-6 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 select-none">
          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#F0EEFF] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0">
              <Tag size={18} />
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">100+</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Active Offers</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 md:border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#FFF2ED] text-[#5B4FBE] rounded-2xl flex items-center justify-center shrink-0">
              <TrendingUp size={18} />
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">Up to 80%</div>
              <div className="text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">Best Discount</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 border-r border-[#E8E8F0]/70 last:border-0 pr-4">
            <div className="w-11 h-11 bg-[#EAFDF3] text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-lg font-black">₹</span>
            </div>
            <div>
              <div className="text-lg font-black text-[#1A1A2E] leading-none">₹5,000+</div>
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

      {/* ==========================================
          MAIN LAYOUT CONTAINER
          ========================================== */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* LEFT COLUMN: Coupons, Editorial Content, FAQ (70% width) */}
          <main className="flex-1 space-y-10 order-1">

            {/* Header Control Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E8F0] select-none">
              <div>
                <h2 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Meesho Coupons & Offers</h2>
                <p className="text-xs text-gray-400 mt-1">Save more with these verified Meesho coupon codes & offers.</p>
              </div>
            </div>

            {/* Coupons Card List */}
            <div className="space-y-6 max-w-5xl mx-auto p-4">
              {coupons.map((coupon) => {
                const isExpanded = expandedCouponId === coupon.id;
                const isCopied = copiedCode === coupon.code;

                return (
                  <div
                    key={coupon.id}
                    className="bg-[#F8F9FA] rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden"
                  >
                    {/* Main Flex Container */}
                    <div className="flex flex-row items-stretch">

                      {/* LEFT DISCOUNT SECTION */}
                      <div
                        className="w-24 sm:w-32 lg:w-40 bg-[#5B4FBE] flex flex-col items-center justify-center py-6 px-2 text-white relative shrink-0"
                      >
                        {/* Ticket Cutout Circles */}
                        <div className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>
                        <div className="absolute -right-3 -bottom-3 w-6 h-6 rounded-full bg-[#F8F9FA]"></div>

                        <span className="text-[9px] sm:text-[11px] uppercase tracking-[1px] font-medium opacity-90 text-center">
                          {coupon.badgeType || 'UP TO'}
                        </span>
                        <span className="text-xl sm:text-3xl lg:text-[38px] font-black leading-none tracking-tight my-1.5 text-center">
                          {coupon.badge ? coupon.badge.replace('UP TO ', '').replace('FLAT ', '') : '80%'}
                        </span>
                        <span className="text-[9px] sm:text-[11px] uppercase tracking-[1px] font-medium opacity-90 text-center">
                          OFF
                        </span>
                      </div>

                      {/* RIGHT WRAPPER: Center Content + Right Action */}
                      <div className="flex-1 flex flex-col lg:flex-row items-stretch">

                        {/* CENTER CONTENT SECTION */}
                        <div className="flex-1 p-4 sm:p-5 lg:p-6 flex flex-col justify-center">
                          <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                            <span className="bg-[#5B4FBE]/10 text-[#5B4FBE] text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                              {coupon.type || 'Best Offer'}
                            </span>
                            <span className="bg-[#E6F7ED] text-[#00A854] text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
                              {coupon.verified || 'Verified'}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg lg:text-[22px] font-black text-[#0B1A30] leading-snug tracking-tight">
                            {coupon.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed max-w-2xl">
                            {coupon.description}
                          </p>

                          {/* View Details Toggle */}
                          {coupon.points && coupon.points.length > 0 && (
                            <button
                              onClick={() => setExpandedCouponId(isExpanded ? null : coupon.id)}
                              className="mt-3 flex items-center gap-1 text-xs sm:text-sm font-bold text-[#5B4FBE] hover:opacity-80 w-fit transition-opacity"
                            >
                              View Details
                              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          )}

                          {/* Details List */}
                          {isExpanded && coupon.points && coupon.points.length > 0 && (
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

                        {/* RIGHT ACTION SECTION */}
                        <div className="lg:w-64 w-full border-t lg:border-t-0 lg:border-l border-dashed border-slate-300 p-4 sm:p-5 lg:p-6 flex flex-col justify-center items-center lg:items-stretch bg-transparent">
                          {/* Action Button */}
                          <button
                            onClick={() => (coupon.code ? handleCopyCode(coupon) : handleGetDeal())}
                            className={`w-full h-11 sm:h-12 rounded-2xl font-bold text-sm sm:text-base transition-all shadow-sm ${
                              isCopied
                                ? 'bg-green-600 text-white'
                                : 'bg-[#5B4FBE] hover:bg-[#7D1663] text-white'
                            }`}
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

          {/* RIGHT COLUMN: Sidebar (30% width) */}
          <aside className="w-full lg:w-80 flex-shrink-0 self-start space-y-6 order-2">

           <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Meesho smart watch: what a low price can mean
  </h3>

  <p className="text-xs font-semibold text-[#2C2C40] leading-relaxed mb-4">
    A Meesho smart watch needs more checking than clothing, because the price range is wide and quality varies. Read the specifications and reviews carefully before you pay.
  </p>

  <ul className="space-y-3.5 text-xs font-semibold text-[#4A4A6A] list-disc list-inside mb-4">
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Brand and warranty:</span>{" "}
      <span className="text-[#2C2C40]">
        check whether a warranty is mentioned and who provides it.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Features:</span>{" "}
      <span className="text-[#2C2C40]">
        confirm what the listing promises, such as calling, heart-rate tracking or battery life, and look for reviews that test those claims.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Compatibility:</span>{" "}
      <span className="text-[#2C2C40]">
        check that it works with your phone and the app it needs.
      </span>
    </li>
    <li className="leading-relaxed">
      <span className="font-extrabold text-[#1A1A2E]">Return eligibility:</span>{" "}
      <span className="text-[#2C2C40]">
        electronics can have stricter return rules, so read the product page.
      </span>
    </li>
  </ul>

  <p className="pt-3.5 border-t border-[#E8E8F0] text-xs font-semibold text-[#2C2C40] leading-relaxed">
    A smartwatch is not a medical device, so do not rely on its health readings for medical decisions.
  </p>
</div>

            {/* Sidebar Card 2: Promo Sale Banner */}
            <div className="bg-gradient-to-br from-[#5B4FBE] to-[#C2185B] rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-xs min-h-[220px]">
              <div className="absolute top-[-20px] right-[-20px] w-28 h-28 bg-white/5 rounded-full pointer-events-none" />

              <div className="space-y-2 relative z-10 text-left">
                <h3 className="font-extrabold text-lg tracking-tight">Meesho Fashion & Home Sale</h3>
                <span className="inline-block bg-[#FF5722] text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Live Now!
                </span>
                <p className="text-white/80 text-xs mt-2 leading-relaxed">
                  Up to 80% OFF on Fashion, Home & Beauty — Free Delivery
                </p>
              </div>

              <a
                href={AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer nofollow sponsored"
                className="mt-6 w-full bg-white hover:bg-gray-100 text-[#5B4FBE] py-3 rounded-xl text-xs font-black text-center transition-all cursor-pointer relative z-10 block"
              >
                Shop Now
              </a>
            </div>

            {/* Sidebar Card 3: Top Categories */}
            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-5 shadow-xs">
              <h3 className="font-extrabold text-[#1A1A2E] text-base mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
                Top Categories at Meesho
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#1A1A2E]">Women’s Ethnic Wear</span>
                  <span className="text-[#5B4FBE] font-bold">Up to 80% OFF</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#1A1A2E]">Home & Kitchen</span>
                  <span className="text-[#5B4FBE] font-bold">Up to 75% OFF</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#1A1A2E]">Beauty & Personal Care</span>
                  <span className="text-[#5B4FBE] font-bold">Up to 65% OFF</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#1A1A2E]">Men’s Fashion</span>
                  <span className="text-[#5B4FBE] font-bold">Up to 70% OFF</span>
                </div>
                <div className="flex justify-between items-center font-semibold">
                  <span className="text-[#1A1A2E]">Kids’ Wear</span>
                  <span className="text-[#5B4FBE] font-bold">Up to 60% OFF</span>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E8E8F0] pt-4 text-center select-none">
                <Link href="/stores/categories" className="text-xs font-black text-[#5B4FBE] hover:underline flex items-center justify-center gap-1">
                  <span>View All Categories</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs text-left max-w-3xl mx-auto my-6">
  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Returns and exchanges on Meesho
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed mb-6">
    <p>
      Meesho describes its return and exchange policy as flexible for products you are not satisfied with. Its own guide says the product must be in its original condition with no signs of use, and that you must raise the request within 7 days of delivery. The steps are in the app: open the Orders tab, choose the order, tap Returns, and then pick a refund or an exchange.
    </p>
    <p>
      Rules can differ by product and seller, so read the return line on the product page before you buy. Keep the packaging and tags until you are sure about the product.
    </p>
  </div>

  <h3 className="font-extrabold text-[#1A1A2E] text-lg mb-4 tracking-tight border-b border-[#E8E8F0] pb-3 select-none">
    Meesho sale calendar: when the biggest discounts appear
  </h3>

  <div className="space-y-3.5 text-xs font-semibold text-[#2C2C40] leading-relaxed">
    <p>
      The largest Meesho sale of the year is the Mega Blockbuster Sale. In 2026 it started on 9 October, according to a trade report on the Meesho app update, with discounts advertised up to 80% and deals under ₹99. Meesho also runs smaller events through the year, and the dates change.
    </p>
    <p>
      If you can wait, add items to your wishlist and compare prices when a sale begins. If you cannot, use a first-order offer and buy from sellers with strong ratings.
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
          Meesho Coupon Code: How to Save on Sarees, Jewellery, Dresses and More (December 2026)
        </h2>

        <div className="text-gray-600 font-normal leading-relaxed space-y-6">
          <p>
            A Meesho coupon code is a code or offer that lowers the price of your order on Meesho, India&apos;s value-focused online marketplace. Most of Meesho&apos;s savings show up as lower listed prices, app-only first-order offers and sale events, so a typed code is the smaller part of the picture. Check each offer&apos;s terms and the final total at checkout before you pay.
          </p>

          <div className="my-8 rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.05)] overflow-hidden">
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] border-collapse text-left" itemScope itemType="https://schema.org/Table">
      <caption className="sr-only">Meesho Coupon Offers and Deals</caption>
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
            First App Order
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
              Up to 35% OFF
            </span>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Special Meesho app-only offer on fashion, beauty, home &amp; daily essentials.
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              New Users
            </span>
          </td>
        </tr>

        <tr className="group even:bg-slate-50/60 hover:bg-[#F5F3FF]/80 transition-colors duration-150 align-middle">
          <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap" itemProp="name">
            Unisex Perfumes
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                80% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹160</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹798</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Bellavita Unisex Perfumes (40ml) — great for daily wear and gifting.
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
            Perfume Combo (Pack of 4)
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                82% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹292</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹1,596</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            BRIT ACCENT Combo Pack of 4 Eau de Toilette with four long-lasting fragrance variants.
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
            Women&apos;s Winterwear
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                79% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹1,449</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹6,899</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Women&apos;s Black Utility Zip-Up Jacket for stylish casual daily wear.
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
            Perfume Combo (Pack of 2)
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                77% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹182</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹798</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            BRIT ACCENT Combo Pack of 2 Eau de Toilette suitable for both men and women.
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
            Skincare Essentials
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                74% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹255</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹999</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Ghar Soaps Magic Soap (200g) crafted for everyday skincare.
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
            Men&apos;s Perfumes
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                73% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹200</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹748</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Bellavita Perfumes for Men (20ml) — compact size ideal for daily use or travel.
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
            Baby Care Wipes
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                70% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹271</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹900</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Little Angel Baby Wipes — soft wipes suitable for daily baby care.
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
            Unisex Perfumes
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                66% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹136</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹399</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Wildplay Unisex Perfumes suitable for both men and women.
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
            Men&apos;s Face Wash
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                66% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹308</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹897</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Muuchstac Ocean Face Wash (Pack of 3) to clean dirt, oil and impurities.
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
            Oral Care Combo
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                63% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">₹101</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹270</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Dabur Red Gel (150g + 150g Combo) including two toothpaste packs.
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
            Baby Diapers
          </td>
          <td className="px-5 py-4 whitespace-nowrap">
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex w-fit items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-extrabold text-amber-700 ring-1 ring-inset ring-amber-200/80">
                60% OFF
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-extrabold text-slate-900">From ₹241</span>
                <span className="text-xs font-medium text-slate-400 line-through">₹598</span>
              </div>
            </div>
          </td>
          <td className="px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 max-w-md" itemProp="description">
            Selected Little Angel Baby Diapers for reliable daily baby care.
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
                How to use a Meesho coupon code
              </h3>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Open the Meesho app or website and add your products to the cart.</li>
                <li>Go to checkout and look for the offers, coupon or promo code section.</li>
                <li>Paste the code and apply it.</li>
                <li>Check that the discount line appears and the total has dropped.</li>
                <li>Pay only after the lower price shows.</li>
              </ol>

              <p>
                If there is no code box on your screen, the discount you see is applied automatically or the offer is not available on your account. The usual reasons a code fails are an expired offer, a minimum order value, a first-order-only condition, or a category the offer excludes.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                What Meesho offers actually look like
              </h3>

              <p>
                Meesho offers come in a few repeating shapes, and knowing which one you are looking at saves time.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-left border-collapse bg-white rounded-2xl shadow-sm overflow-hidden">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="p-4 font-bold">Offer shape</th>
                      <th className="p-4 font-bold">How it works</th>
                      <th className="p-4 font-bold">What to check</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    <tr>
                      <td className="p-4 font-semibold">Listed price drop</td>
                      <td className="p-4">The lower price shows on the product page</td>
                      <td className="p-4">Compare the final price across sellers</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">First-order offer</td>
                      <td className="p-4">An extra discount on a new account&apos;s first order, often app-only</td>
                      <td className="p-4">Minimum order and the category</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Sale event</td>
                      <td className="p-4">A time-limited sale such as the Mega Blockbuster Sale</td>
                      <td className="p-4">Start and end dates</td>
                    </tr>
                    <tr className="bg-gray-50/50">
                      <td className="p-4 font-semibold">Low-price deals</td>
                      <td className="p-4">Select items at very low prices</td>
                      <td className="p-4">Stock, sizes and seller rating</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Referral offer</td>
                      <td className="p-4">A code from an existing user</td>
                      <td className="p-4">Whether it applies to your account</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Meesho&apos;s own app listing mentions an extra discount of up to 20% on the first order, only on the app, and select items at very low prices. Meesho&apos;s own offers page says it also runs special discount codes during promotional events. A Meesho promo code is therefore usually tied to an event or an account condition, not available all year.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Code or sale price: which saves more on Meesho?
              </h3>

              <p>
                A Meesho discount code is useful only when it beats the price you already see. Because many Meesho items are already priced low, a small code on a small cart may save very little, while a sale event can lower many items at once.
              </p>

              <p>
                A quick way to compare:
              </p>

              <ol className="list-decimal pl-6 space-y-2">
                <li>Note the cart total before any code.</li>
                <li>Apply the code and note the new total.</li>
                <li>Check whether a minimum order value forced you to add items you did not need.</li>
                <li>If you added extra items to qualify, count their price as part of the cost.</li>
              </ol>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Meesho online shopping: how the marketplace works
              </h3>

              <p>
                Meesho online shopping works as a marketplace: many independent sellers list products, and Meesho handles the app, payments and logistics. That is why the same style of item can appear at different prices from different sellers.
              </p>

              <p>
                Trade sources describe Meesho as following a zero or low commission model for sellers, which is one reason prices can stay low. For you as a buyer, it means the seller matters. Meesho shopping online goes better when you check a few things first:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Read the product reviews, especially recent ones with photos.</li>
                <li>Check the seller rating shown on the product page.</li>
                <li>Look at the size chart and the return option.</li>
                <li>Compare the final price including delivery.</li>
              </ul>

              <p>
                Meesho is also a listed company, with shares trading on the BSE, which adds a layer of public disclosure that a small seller site does not have.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Meesho saree: what to check before you buy
              </h3>

              <p>
                A Meesho saree is one of the most searched categories on the platform, and the checks are about fabric and photos. Product photos can look different from the real colour, so look for customer photos in reviews.
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>Fabric: read the material listed, such as georgette, cotton, silk blend or chiffon, since feel and care differ.</li>
                <li>Blouse piece: check whether the blouse piece is included and its length.</li>
                <li>Colour: compare the listing photo with review photos taken in daylight.</li>
                <li>Wash care: note whether it says dry clean only.</li>
              </ul>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Meesho jewellery: fashion jewellery, not fine jewellery
              </h3>

              <p>
                Meesho jewellery is mostly fashion and imitation jewellery, and the listing should say so. A low price usually points to plated or alloy pieces, not gold or silver.
              </p>

              <p>
                Read the description for the base metal, the plating and any warranty on the finish. Keep the jewellery dry, and store each piece separately to reduce tarnish. If a listing says &quot;gold&quot; or &quot;silver&quot; with no purity mark or certificate, treat it as fashion jewellery.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Dresses Meesho: sizing and fabric
              </h3>

              <p>
                Dresses Meesho lists cover western wear, kurtis, gowns and party wear, and sizing is the main risk. Sizes vary between sellers, so use the size chart on each listing and not your usual size.
              </p>

              <p>
                Measure your bust, waist and hips and compare them with the chart. If you are between sizes, read the reviews for notes such as &quot;runs small&quot;. Also check the fabric, the lining and whether the dress has a stretch.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Meesho t shirt: fit, fabric and print
              </h3>

              <p>
                A Meesho t shirt is easy to compare because the details are simple. Look at the fabric weight or type, the fit (regular, oversized or slim) and the print quality in customer photos. Cotton and cotton blends feel different, and the listing should name the material. Wash a new printed t-shirt inside out and in cold water to protect the print.
              </p>

              <hr className="my-6 border-slate-200" />

              <h3 className="text-xl font-black text-[#5B4FBE] mb-4">
                Staying safe with Meesho codes
              </h3>

              <ul className="list-disc pl-6 space-y-2">
                <li>Use codes shown inside the Meesho app or on pages you trust.</li>
                <li>Do not share an OTP, card PIN or UPI PIN with anyone who claims to offer a discount.</li>
                <li>Do not pay through a link sent in a message by a stranger.</li>
                <li>Be careful with a &quot;free gift&quot; or a &quot;lottery prize&quot; message that mentions Meesho. Meesho does not need your bank details to give a discount.</li>
              </ul>
            </div>
          </div>

          <hr className="my-10 border-gray-200" />

          {/* FAQs Section Header in H3 */}
          <h3 className="text-2xl font-black text-black mt-16 mb-8">
            Meesho offers: common questions
          </h3>

          {/* FAQ List */}
          <div className="space-y-4">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is there a working code today?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Offers change often and some apply only to new accounts, so check the dates on the offer cards on this page and then test the code at checkout. If the total does not change, the terms are not being met.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Where do I enter a code?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Enter it in the offers or coupon section at checkout, then apply it and check that the total drops.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Does Meesho have a first-order discount?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Meesho&apos;s app listing mentions an extra discount on the first order, only on the app. The amount and terms can change, so check the offer on your own screen.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Can I return a Meesho order?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Meesho describes a return and exchange policy with a 7-day window from delivery, for products that are unused. Read the return line on the product page, since rules can differ.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is Meesho jewellery real gold or silver?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Most Meesho jewellery is fashion jewellery. Read the description for the metal and plating before you buy.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h3 className="font-black text-black text-base">
                Is it safe to buy a smart watch on Meesho?
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                It can be, if you check the seller rating, the warranty and recent reviews. A very low price on a branded watch is a reason to look closer.
              </p>
            </div>

          </div>

          <hr className="my-10 border-gray-200" />

          <p>
            Compare the final price, read the reviews, and use a Meesho coupon code only when it lowers your cart total. This page will be updated when verified offers appear.
          </p>

        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-10">
        <div className="bg-[#f0eeff] rounded-[40px] p-10 border border-[#5B4FBE]/5">
          <h3 className="text-black font-black text-lg mb-8 uppercase tracking-widest">
            Popular Meesho Searches
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {["Meesho Coupons", "Meesho Sarees", "Meesho Jewellery", "First Order Offers", "Dresses & Kurtis", "Mega Blockbuster Sale", "CouponsCrew Home"].map(tag => (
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



      {/* ==========================================
          INTERACTIVE CODE COPYING MODAL / POPUP
          ========================================== */}
      {showModal && activeModalCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-xs select-none">
          <div className="bg-white rounded-3xl border border-[#E8E8F0] shadow-2xl p-6 md:p-8 max-w-md w-full text-center relative space-y-5 animate-in fade-in zoom-in-95 duration-200">

            {/* Success icon */}
            <div className="w-16 h-16 bg-[#EAFDF3] border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500">
              <Check size={28} className="stroke-[3]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#1A1A2E]">Coupon Code Copied!</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-semibold">
                Use the code <span className="font-extrabold text-[#5B4FBE]">{activeModalCoupon.code}</span> at Meesho checkout for instant discounts.
              </p>
            </div>

            {/* Code Box */}
            <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl py-3 px-4 flex items-center justify-between gap-4">
              <span className="font-mono font-bold text-sm tracking-wider text-gray-500 select-all">
                {activeModalCoupon.code}
              </span>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase">
                Copied
              </span>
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
                className="w-full bg-[#5B4FBE] hover:bg-[#7D1663] text-white py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>Continue to Meesho</span>
                <ExternalLink size={14} />
              </a>

              <button
                onClick={() => setShowModal(false)}
                className="w-full text-xs font-bold text-gray-400 hover:text-[#1A1A2E] py-2 transition-colors cursor-pointer"
              >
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
