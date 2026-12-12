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
  Sparkles,
  Tag,
  ChevronDown,
  ChevronUp,
  Gift,
} from 'lucide-react';
import Navbar from '../../../../src/components/Navbar';
import Footer from '../../../../src/components/Footer';

const PAGE_URL = 'https://www.couponscrew.com/blog/christmas-gift-ideas-india-2026-streetwear-fitness';
const PAGE_TITLE = 'Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999';

const RELATED_POSTS = [
  {
    slug: 'indian-streetwear-cyber-monday-december-deals-2026',
    title: 'Best Indian Streetwear Brands: Cyber Monday & December Deals 2026',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1795889933/indian-streetwear-cyber-monday-december-deals-2026_pzrrb9.webp',
    date: 'Nov 28, 2026',
    readTime: '7 min read',
    excerpt: "Underrated Club, Bewakoof & Snitch are running Cyber Monday sales through December. Up to 65–80% off on streetwear — here's what to buy and where to save most.",
  },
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
    q: 'What are good Christmas gifts under ₹1,999 in India?',
    a: 'Good picks under ₹1,999 are an oversized hoodie or sweatshirt from Underrated Club (use code CREW10 for an extra 10% off), a 500 g QNT Prime Whey tub or a shaker for a gym-goer (code CREW7 gives 7% off), a graphic tee, a cap, or a gym bag.',
  },
  {
    q: 'Is there a coupon code for Underrated Club?',
    a: 'Yes. Use CREW10 at checkout on Underrated Club to get an extra 10% off on eligible orders.',
  },
  {
    q: 'Is there a coupon code for QNT Sport?',
    a: 'Yes. Use CREW7 on QNT products to get 7% off.',
  },
  {
    q: 'What is a good Christmas gift for someone who goes to the gym?',
    a: 'A small tub of whey protein, a shaker bottle, a gym bag, or a comfortable oversized hoodie for workouts and travel. If you\'re unsure of their taste, pick a common flavour like chocolate or coffee.',
  },
  {
    q: 'When should I order Christmas gifts online in India?',
    a: 'Order by around December 18 to 20 to be safe. Delivery to smaller cities can take longer, and popular sizes sell out during year-end sales.',
  },
];


export default function ChristmasGiftIdeas2026Blog() {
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
            <span className="text-[#1A1A2E] font-semibold truncate">Christmas Gift Ideas India 2026</span>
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
                  <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 text-xs font-semibold px-3 py-1 rounded-full">
                    <Gift size={12} className="text-red-500" />
                    December 12, 2026
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A2E] leading-tight tracking-tight">
                  Christmas Gift Ideas India 2026: Streetwear &amp; Fitness Gifts Under ₹1,999
                </h1>

                <div className="flex items-center gap-4 text-xs text-gray-500 font-medium flex-wrap pt-1 border-b border-[#E8E8F0] pb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#5B4FBE]" />
                    <span>Dec 12, 2026</span>
                  </div>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} className="text-[#FF5722]" />
                    <span>5 min read</span>
                  </div>
                  <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                  <span className="text-[#1A1A2E] font-semibold">By CouponsCrew Editorial Team</span>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border border-[#E8E8F0] bg-gray-100 group">
                <NextImage
                  src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp"
                  alt="Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999"
                  width={1200}
                  height={630}
                  priority
                  referrerPolicy="no-referrer"
                  className="w-full h-auto group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              {/* Intro Box */}
              <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#FCFAFF] to-[#FFF2EA] rounded-3xl p-6 sm:p-8 border border-orange-100/80 shadow-md border-l-4 border-l-[#FF5722] space-y-4">
                <div className="absolute top-0 right-0 w-44 h-44 bg-[#FF5722]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-[#5B4FBE]/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 bg-[#FF5722]/10 border border-[#FF5722]/20 px-3.5 py-1 rounded-full text-lg sm:text-xl font-black text-[#1A1A2E] italic tracking-tight shadow-xs">
                    <Sparkles size={16} className="text-[#FF5722]" />
                    Christmas is on December 25.
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#4A4A6A] leading-relaxed font-medium">
                  Christmas is on December 25, so the safe window to order online is the next week. The easiest gifts under ₹1,999 are an oversized hoodie or sweatshirt from{' '}
                  <Link href="/stores/underrated-club-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Underrated Club</Link>{' '}
                  (code <strong>CREW10</strong> takes an extra 10% off) and a protein tub or shaker from{' '}
                  <Link href="/stores/qntsport-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">QNT</Link>{' '}
                  for the gym-goer in your life (code <strong>CREW7</strong> takes 7% off).
                </p>
              </div>

              {/* Quick Gift Guide Table */}
              <section id="quick-gift-guide" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  Quick Gift Guide: What to Buy and Who It Suits
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0] shadow-sm">
                  <table className="w-full text-left border-collapse bg-white">
                    <thead>
                      <tr className="bg-[#5B4FBE] text-white">
                        <th className="p-4 font-bold text-sm">Gift</th>
                        <th className="p-4 font-bold text-sm">Best for</th>
                        <th className="p-4 font-bold text-sm">Budget</th>
                        <th className="p-4 font-bold text-sm">Coupon code</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                      <tr>
                        <td className="p-4 font-semibold">Oversized hoodie or sweatshirt</td>
                        <td className="p-4">Brother, friend, partner</td>
                        <td className="p-4">Under ₹1,999</td>
                        <td className="p-4"><strong>CREW10</strong> at <Link href="/stores/underrated-club-coupon-code" className="text-[#5B4FBE] hover:underline font-semibold">Underrated Club</Link></td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="p-4 font-semibold">Oversized graphic tee</td>
                        <td className="p-4">Secret Santa, college friends</td>
                        <td className="p-4">Under ₹999</td>
                        <td className="p-4"><strong>CREW10</strong> at <Link href="/stores/underrated-club-coupon-code" className="text-[#5B4FBE] hover:underline font-semibold">Underrated Club</Link></td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold">QNT Prime Whey, 500 g tub</td>
                        <td className="p-4">Anyone starting the gym in January</td>
                        <td className="p-4">About ₹1,799</td>
                        <td className="p-4"><strong>CREW7</strong> at <Link href="/stores/qntsport-coupon-code" className="text-[#5B4FBE] hover:underline font-semibold">QNT</Link></td>
                      </tr>
                      <tr className="bg-gray-50/50">
                        <td className="p-4 font-semibold">Shaker bottle</td>
                        <td className="p-4">Gym regulars, add-on gift</td>
                        <td className="p-4">Under ₹500</td>
                        <td className="p-4"><strong>CREW7</strong> at <Link href="/stores/qntsport-coupon-code" className="text-[#5B4FBE] hover:underline font-semibold">QNT</Link></td>
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold">Gym bag or sports gear</td>
                        <td className="p-4">Runners, gym-goers</td>
                        <td className="p-4">Under ₹1,999</td>
                        <td className="p-4">See <Link href="/stores/nike-coupon-code" className="text-[#5B4FBE] hover:underline">Nike</Link>, <Link href="/stores/adidas-coupon-code" className="text-[#5B4FBE] hover:underline">Adidas</Link>, <Link href="/stores/puma-coupon-code" className="text-[#5B4FBE] hover:underline">Puma</Link></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Streetwear Gifts */}
              <section id="streetwear-gifts" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  Streetwear Gifts: Underrated Club Hoodies and Sweatshirts
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#4A4A6A] leading-relaxed">
                  <p>
                    A hoodie is the gift that almost never misses in December. Underrated Club is a homegrown streetwear brand known for oversized essentials, shirts, cargos and denim, and its End of Season Sale has sweatshirts and hoodies marked down for both men and women.
                  </p>
                  <p>
                    <strong>Coupon:</strong> apply code <strong className="text-[#5B4FBE]">CREW10</strong> at checkout to get an extra 10% off on eligible orders. It comes on top of the sale price, so a hoodie already on sale gets cheaper again at the cart.
                  </p>
                  <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl p-5 space-y-2">
                    <p className="font-bold text-[#1A1A2E]">How to keep it under ₹1,999:</p>
                    <ul className="space-y-1.5 text-sm text-[#4A4A6A]">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Open the <Link href="/stores/underrated-club-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Underrated Club sale section</Link> and sort by price, low to high
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Pick plain colours (black, grey, off-white) if you don&apos;t know the person&apos;s taste
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Go one size up for the oversized look, since most of the range is cut relaxed
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Add a graphic tee under ₹999 if you want a second gift
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight size={16} className="text-[#FF5722] shrink-0" />
                    <Link href="/stores/underrated-club-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">
                      Get the Underrated Club coupon code
                    </Link>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-900 font-medium">
                    <strong>Tip for gifting:</strong> if you&apos;re unsure of the size, order a tee or a cap. Hoodies are easier to exchange early than late, so don&apos;t leave it until the 24th.
                  </div>
                </div>
              </section>

              {/* Gym Gifts */}
              <section id="gym-gifts" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  Gifts for the Gym-Goer: QNT Whey, Shaker and Gym Gear
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#4A4A6A] leading-relaxed">
                  <p>
                    January is when most people start going to the gym, which makes a small supplement gift useful right now. QNT is a Gurugram-based sports nutrition brand that makes supplements and electrolyte drinks.
                  </p>
                  <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl p-5 space-y-2">
                    <p className="font-bold text-[#1A1A2E]">What fits the budget:</p>
                    <ul className="space-y-1.5 text-sm text-[#4A4A6A]">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        <span><strong>QNT Prime Whey, 500 g</strong> was listed at ₹1,799 on HealthKart when this was written. It is a whey blend with about 25 g protein per scoop, so it works as a first tub for a beginner.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        <span><strong>A shaker bottle</strong> is a cheap add-on that costs far less than a tub and still feels like a real gift.</span>
                      </li>
                    </ul>
                  </div>
                  <p>
                    <strong>Coupon:</strong> use code <strong className="text-[#5B4FBE]">CREW7</strong> to get 7% off on QNT products. Small, but on a ₹1,799 tub it is still a saving you don&apos;t get by default.
                  </p>
                  <div className="flex items-center gap-2">
                    <ArrowRight size={16} className="text-[#FF5722] shrink-0" />
                    <Link href="/stores/qntsport-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">
                      Get the QNT coupon code
                    </Link>
                  </div>
                  <div className="bg-[#F8F8FF] border border-[#E8E8F0] rounded-2xl p-5 space-y-2">
                    <p className="font-bold text-[#1A1A2E]">Before you buy supplements as a gift:</p>
                    <ul className="space-y-1.5 text-sm text-[#4A4A6A]">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Choose a mild, common flavour like chocolate or coffee
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Don&apos;t buy for someone who is pregnant, on medication, or has a medical condition without asking them first
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B4FBE]" />
                        Check the expiry date on delivery, as with any food product
                      </li>
                    </ul>
                  </div>
                  <p className="text-sm text-[#4A4A6A]">
                    Want to compare brands first? See other fitness stores like{' '}
                    <Link href="/stores/muscleblaze-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">MuscleBlaze</Link>{' '}
                    and the{' '}
                    <Link href="/stores/categories/exercise-and-fitness" className="text-[#5B4FBE] font-semibold hover:underline">exercise and fitness category</Link>.
                  </p>
                </div>
              </section>

              {/* Gift by Person */}
              <section id="gift-by-person" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  Gift Ideas by Person (All Under ₹1,999)
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-[#4A4A6A] leading-relaxed">
                  <div className="bg-white border border-[#E8E8F0] rounded-2xl p-5 space-y-3 shadow-xs">
                    <p><strong className="text-[#1A1A2E]">For your brother or male friend:</strong> a black or grey oversized hoodie from Underrated Club with CREW10, plus a shaker if he trains.</p>
                    <p><strong className="text-[#1A1A2E]">For your girlfriend or female friend:</strong> Underrated Club also has a women&apos;s sale section with sweatshirts and relaxed-fit pieces. Add a beauty gift from <Link href="/stores/nykaa-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Nykaa</Link> if you want a second item.</p>
                    <p><strong className="text-[#1A1A2E]">For a gym beginner:</strong> a 500 g QNT tub plus a gym bag or sports tee from <Link href="/stores/puma-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Puma</Link> or <Link href="/stores/adidas-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Adidas</Link>.</p>
                    <p><strong className="text-[#1A1A2E]">For Secret Santa (₹500 to ₹999):</strong> a graphic tee, a cap, or a shaker bottle.</p>
                    <p><strong className="text-[#1A1A2E]">For parents:</strong> skip streetwear. Check <Link href="/stores/amazon-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Amazon</Link> or <Link href="/stores/flipkart-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Flipkart</Link> for warm winter basics and use platform coupons at checkout.</p>
                  </div>
                </div>
              </section>

              {/* Save More */}
              <section id="save-more" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  How to Save More on Christmas Gifts
                </h2>
                <div className="bg-white border border-[#E8E8F0] rounded-2xl p-5 shadow-xs space-y-3 text-sm sm:text-base text-[#4A4A6A]">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 bg-[#5B4FBE] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">1</span>
                    <p><strong className="text-[#1A1A2E]">Use the brand codes.</strong> CREW10 for Underrated Club, CREW7 for QNT.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 bg-[#5B4FBE] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">2</span>
                    <p><strong className="text-[#1A1A2E]">Check the platform sales.</strong>{' '}
                      <Link href="/stores/myntra-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">Myntra</Link> and{' '}
                      <Link href="/stores/ajio-coupon-code" className="text-[#5B4FBE] font-semibold hover:underline">AJIO</Link>{' '}
                      carry many brands during year-end sales, and platform coupons can stack on brand discounts.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 bg-[#5B4FBE] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">3</span>
                    <p><strong className="text-[#1A1A2E]">Look at the festival page.</strong>{' '}
                      <Link href="/festival-offers/christmas-offers" className="text-[#5B4FBE] font-semibold hover:underline">Christmas offers on CouponsCrew</Link>{' '}
                      collects live deals across stores in one place.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 bg-[#5B4FBE] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">4</span>
                    <p><strong className="text-[#1A1A2E]">Order early.</strong> Popular sizes and flavours go out of stock in the last week, and delivery to smaller cities takes longer.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 bg-[#5B4FBE] text-white rounded-full flex items-center justify-center text-xs font-black shrink-0">5</span>
                    <p><strong className="text-[#1A1A2E]">Bundle for free shipping or sale thresholds</strong> where the store has one, instead of placing three small orders.</p>
                  </div>
                </div>
                <p className="text-sm text-[#4A4A6A]">
                  For more fashion-led gifting, browse the{' '}
                  <Link href="/stores/categories/fashion" className="text-[#5B4FBE] font-semibold hover:underline">fashion category</Link>.
                </p>
              </section>

              {/* FAQ */}
              <section id="faqs" className="space-y-4 scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                  FAQ: Christmas Gifts Under ₹1,999 in India
                </h2>
                <div className="space-y-3">
                  {FAQS.map((faq, idx) => (
                    <div key={idx} className="bg-white border border-[#E8E8F0] rounded-2xl shadow-xs overflow-hidden">
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-bold text-[#1A1A2E] text-sm sm:text-base">{faq.q}</span>
                        {openFaqIndex === idx ? (
                          <ChevronUp size={18} className="text-[#5B4FBE] shrink-0" />
                        ) : (
                          <ChevronDown size={18} className="text-gray-400 shrink-0" />
                        )}
                      </button>
                      {openFaqIndex === idx && (
                        <div className="px-5 pb-5 text-sm text-[#4A4A6A] leading-relaxed border-t border-[#E8E8F0] pt-4">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Closing line */}
              <div className="bg-[#F0EEFF] border border-[#5B4FBE]/10 rounded-2xl p-5 text-sm text-[#4A4A6A] leading-relaxed">
                Christmas gifting works best when you decide early and use the codes before checkout. Check live{' '}
                <Link href="/festival-offers/christmas-offers" className="text-[#5B4FBE] font-bold hover:underline">Christmas offers</Link>{' '}
                on CouponsCrew for anything new before you pay.
              </div>

              {/* Share */}
              <div className="border-t border-[#E8E8F0] pt-6 space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                  <Share2 size={14} />
                  Share this article
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PAGE_URL)}`}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-2 bg-[#1877F2] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#166FE5] transition-colors"
                  >
                    <Facebook size={14} />
                    Facebook
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(PAGE_URL)}&text=${encodeURIComponent(PAGE_TITLE)}`}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-2 bg-[#1DA1F2] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#1a94df] transition-colors"
                  >
                    <Twitter size={14} />
                    Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="inline-flex items-center gap-2 bg-[#0A66C2] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#0958a8] transition-colors"
                  >
                    <Linkedin size={14} />
                    LinkedIn
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 bg-white border border-[#E8E8F0] text-[#1A1A2E] text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors shadow-xs"
                  >
                    {copied ? <Check size={14} className="text-green-500" /> : <Link2 size={14} />}
                    {copied ? 'Copied!' : 'Copy link'}
                  </button>
                </div>
              </div>

            </article>

            {/* SIDEBAR */}
            <aside className="lg:col-span-4 space-y-6 self-start lg:sticky lg:top-8">

              {/* Table of Contents */}
              <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs">
                <h3 className="font-black text-[#1A1A2E] text-sm mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <ChevronRight size={16} className="text-[#5B4FBE]" />
                  In This Article
                </h3>
                <ul className="space-y-2.5">
                  {[
                    { id: 'quick-gift-guide', label: 'Quick Gift Guide: What to Buy and Who It Suits' },
                    { id: 'streetwear-gifts', label: 'Streetwear Gifts: Underrated Club Hoodies and Sweatshirts' },
                    { id: 'gym-gifts', label: 'Gifts for the Gym-Goer: QNT Whey, Shaker and Gym Gear' },
                    { id: 'gift-by-person', label: 'Gift Ideas by Person (All Under ₹1,999)' },
                    { id: 'save-more', label: 'How to Save More on Christmas Gifts' },
                    { id: 'faqs', label: 'FAQ: Christmas Gifts Under ₹1,999 in India' },
                  ].map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-xs font-semibold text-[#4A4A6A] hover:text-[#5B4FBE] transition-colors flex items-start gap-2 leading-snug"
                      >
                        <ChevronRight size={12} className="mt-0.5 shrink-0 text-[#5B4FBE]" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coupon codes highlight */}
              <div className="bg-gradient-to-br from-[#5B4FBE] to-[#4A3FAD] rounded-3xl p-6 text-white shadow-md space-y-4">
                <h3 className="font-black text-base flex items-center gap-2">
                  <Gift size={18} />
                  Coupon Codes in This Post
                </h3>
                <div className="space-y-3">
                  <div className="bg-white/10 rounded-2xl p-4 space-y-1">
                    <p className="text-xs font-bold text-white/70 uppercase tracking-wider">Underrated Club</p>
                    <p className="font-mono font-black text-xl tracking-widest text-white">CREW10</p>
                    <p className="text-xs text-white/80">Extra 10% off at checkout</p>
                    <Link href="/stores/underrated-club-coupon-code" className="mt-2 inline-flex items-center gap-1 bg-white text-[#5B4FBE] text-xs font-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                      Get Deal <ArrowRight size={11} />
                    </Link>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 space-y-1">
                    <p className="text-xs font-bold text-white/70 uppercase tracking-wider">QNT Sport</p>
                    <p className="font-mono font-black text-xl tracking-widest text-white">CREW7</p>
                    <p className="text-xs text-white/80">7% off on QNT products</p>
                    <Link href="/stores/qntsport-coupon-code" className="mt-2 inline-flex items-center gap-1 bg-white text-[#5B4FBE] text-xs font-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                      Get Deal <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Related Guides */}
              <div className="bg-white border border-[#E8E8F0] rounded-3xl p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-black text-[#1A1A2E] text-sm uppercase tracking-wider">Related Guides</h3>
                  <Link href="/blog" className="text-xs font-bold text-[#5B4FBE] hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {RELATED_POSTS.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex items-start gap-3 hover:opacity-80 transition-opacity">
                      <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                        <NextImage
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-[#5B4FBE] uppercase tracking-wider">{post.category}</span>
                        <p className="text-xs font-bold text-[#1A1A2E] leading-snug line-clamp-2 group-hover:text-[#5B4FBE] transition-colors mt-0.5">{post.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

            </aside>
          </div>

          {/* Read More Blogs — full width */}
          <div className="mt-14 pt-10 border-t border-[#E8E8F0]">
            <p className="text-xs font-bold text-[#5B4FBE] uppercase tracking-widest mb-1">Explore More</p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mb-1">Read More Blogs</h2>
            <p className="text-sm text-gray-500 mb-8">Discover more money-saving tips, shopping guides and exclusive deal updates.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {RELATED_POSTS.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col bg-white border border-[#E8E8F0] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow">
                  <div className="relative w-full overflow-hidden bg-gray-100">
                    <NextImage
                      src={post.image}
                      alt={post.title}
                      width={600}
                      height={350}
                      className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-2">
                    <span className="inline-block text-[10px] font-bold text-[#5B4FBE] border border-[#5B4FBE]/20 bg-[#5B4FBE]/5 px-2.5 py-1 rounded-full uppercase tracking-wider w-fit">{post.category}</span>
                    <h4 className="text-base font-black text-[#1A1A2E] leading-snug group-hover:text-[#5B4FBE] transition-colors">{post.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#E8E8F0]">
                      <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium">
                        <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-[#5B4FBE]">Read More <ArrowRight size={12} /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Link href="/blog" className="inline-flex items-center gap-2 border-2 border-[#5B4FBE] text-[#5B4FBE] font-bold text-sm px-8 py-3 rounded-full hover:bg-[#5B4FBE] hover:text-white transition-colors">
                View All Blogs <ArrowRight size={16} />
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
