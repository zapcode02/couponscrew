'use client';

import React from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import {
  ChevronRight,
  BookOpen,
  PenTool,
  Users,
  Calendar,
  Clock,
  ArrowRight,
} from 'lucide-react';
import Navbar from '../../../src/components/Navbar';
import Footer from '../../../src/components/Footer';

// ==========================================
// POSTS DATA
// ==========================================
const posts = [
  {
    slug: 'fitness-resolution-2027-gym-budget-guide',
    title: 'Fitness Resolution 2027: Gym Budget Guide for Beginners',
    category: 'Exercise and Fitness',
    image: '/blog/fitness-resolution-2027-gym-budget-guide.webp',
    date: 'Dec 31, 2026',
    readTime: '7 min read',
    excerpt: 'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
    tags: ['Fitness', 'Gym', 'Budget Guide'],
  },
  {
    slug: 'new-year-party-at-home-2027-food-grocery-offers',
    title: 'New Year Party at Home 2027: Themes, Food & Savings',
    category: 'Food and Grocery',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1798478299/new-year-party-at-home-2027-food-grocery-offers_opcohy.webp',
    date: 'Dec 28, 2026',
    readTime: '8 min read',
    excerpt: 'Plan a New Year party at home in 2027 with theme ideas, a food checklist, grocery saving tips, US host names with IST timings and places to celebrate.',
    tags: ['New Year', 'Food & Grocery', 'Party Ideas'],
  },
  {
    slug: 'secret-santa-gift-ideas-under-budget',
    title: 'Secret Santa Gift Ideas Under Budget in 2026',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797698586/Secret_Santa_Gifts_Under_Budget_ahphky.webp',
    date: 'Dec 19, 2026',
    readTime: '5 min read',
    excerpt: 'Budget Secret Santa gift ideas for colleagues, friends and family. What to buy, what to avoid, and how to save with coupons before Christmas.',
    tags: ['Christmas', 'Gift Ideas', 'Shopping Guide'],
  },
  {
    slug: 'christmas-gift-ideas-india-2026-streetwear-fitness',
    title: 'Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    excerpt: 'Christmas gift ideas under ₹1,999: Underrated Club hoodies with CREW10 and QNT gym gifts with CREW7. Order early for delivery before Dec 25.',
    tags: ['Christmas', 'Gift Ideas', 'Shopping Guide'],
  },
  {
    slug: 'indian-streetwear-cyber-monday-december-deals-2026',
    title: 'Best Indian Streetwear Brands: Cyber Monday & December Deals 2026',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1795889933/indian-streetwear-cyber-monday-december-deals-2026_pzrrb9.webp',
    date: 'Nov 28, 2026',
    readTime: '7 min read',
    excerpt: "Underrated Club, Bewakoof & Snitch are running Cyber Monday sales through December. Up to 65–80% off on streetwear — here's what to buy and where to save most.",
    tags: ['Streetwear', 'Cyber Monday', 'Shopping Guide'],
  },
  {
    slug: 'black-friday-india-2026-best-deals',
    title: 'Black Friday India 2026: Best Deals on Tech, Fashion & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1795539520/Black_Friday_India_2026_Deals_pnubzc.webp',
    date: 'Nov 24, 2026',
    readTime: '8 min read',
    excerpt: 'Black Friday 2026 is on November 27. Best deals on Amazon, Flipkart, Myntra, Hostinger, Puma, Nike & more — phones, laptops, fashion, fitness & web hosting.',
    tags: ['Black Friday', 'Festival Offers', 'Shopping Guide'],
  },
  {
    slug: 'him-science-ranveer-singh-aman-gupta-launch-2026',
    title: "Ranveer Singh and Aman Gupta Just Launched H.I.M — A Men's Skincare Brand Built for the Indian Man",
    category: 'Brand Launch',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794930338/him-science-ranveer-singh-aman-gupta-launch-2026_m0jzzi.webp',
    date: 'Nov 17, 2026',
    readTime: '6 min read',
    excerpt: "Ranveer Singh and boAt co-founder Aman Gupta have launched H.I.M (Handsome Indian Man) — a men's grooming brand with 8 products built specifically for Indian skin, Indian climate, and Indian biology.",
    tags: ['HIM Science', 'Ranveer Singh', "Men's Grooming"],
  },
  {
    slug: 'myntra-grand-wedding-sale-2026',
    title: 'Myntra Grand Wedding Sale 2026: Shaadi Season Ke Liye Best Deals — Up to 80% OFF on Lehengas, Sherwanis & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794759670/Myntra_Grand_Wedding_Sale_so8s5g.webp',
    date: 'Nov 15, 2026',
    readTime: '7 min read',
    excerpt: "Myntra Grand Wedding Sale is live with up to 80% OFF on lehengas, sherwanis, sarees, and wedding accessories. Plus, flat ₹300 OFF on your first app purchase. Here's everything worth buying right now.",
    tags: ['Myntra', 'Wedding Sale', 'Festival Offers'],
  },
  {
    slug: 'bhai-dooj-2026-best-gift-ideas',
    title: 'Bhai Dooj 2026: Best Gift Ideas for Brothers & Sisters — Watches, Perfumes & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794196720/Bhai_Dooj_2026_Festive_Celebration_ss93tl.webp',
    date: 'Nov 9, 2026',
    readTime: '9 min read',
    excerpt: 'Bhai Dooj 2026 is on 11 November. Best gift ideas for brothers and sisters — watches, perfumes, skincare, gadgets and more. Every budget covered.',
    tags: ['Bhai Dooj 2026', 'Festival Offers', 'Gift Ideas'],
  },
  {
    slug: 'diwali-2026-last-minute-deals-gifts-offers',
    title: 'Diwali 2026: Last Minute Deals, Gift Ideas & Offers You Can Still Get Today',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794117712/Diwali_2026_Last-Minute_Deals_ebzpca.webp',
    date: 'Nov 8, 2026',
    readTime: '8 min read',
    excerpt: "Diwali is tomorrow — 8 November 2026. Best last-minute gifts, same-day deals, and offers you can still get tonight. Don't panic. We've got you covered.",
    tags: ['Diwali 2026', 'Festival Offers', 'Last Minute Deals'],
  },
  {
    slug: 'dhanteras-2026-best-deals',
    title: 'Dhanteras 2026: Best Deals on Gold, Electronics & Home Appliances',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1793721685/Dhanteras_2026_Gold_and_Gadget_Deals_aansol.webp',
    date: 'Nov 3, 2026',
    readTime: '9 min read',
    excerpt: "Dhanteras 2026 is on 6 November — the most auspicious day to buy. Gold, electronics, home appliances — here's what to buy, when to buy, and where to find the best deals.",
    tags: ['Dhanteras', 'Festival Offers', 'Shopping Guide'],
  },
  {
    slug: 'amazon-great-indian-festival-2026-upcoming-sales',
    title: 'Amazon Great Indian Festival 2026: Sale Date, Prime Early Access, SBI Offer and Live Deals',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1790492673/amazon-great-indian-festival-2026-upcoming-sales_zz7w76.webp',
    date: 'Sep 27, 2026',
    readTime: '10 min read',
    excerpt: 'Amazon Great Indian Festival 2026 starts 8 October. See the SBI 10% offer, Prime early access, live Early Deal prices, deal timings and Amazon\'s full sale calendar.',
    tags: ['Amazon Great Indian Festival', 'Amazon Sale', 'Festival Offers'],
  },
  {
    slug: 'big-billion-days-2026-flipkart-upcoming-sales',
    title: "Big Billion Days 2026: Sale Date, Early Access, Bank Offers and Flipkart's Upcoming Sales",
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1790489840/big-billion-days-2026-flipkart-upcoming-sales_vdosgd.webp',
    date: 'Sep 27, 2026',
    readTime: '9 min read',
    excerpt: "Flipkart Big Billion Days 2026 starts 9 October with early access on 8 October. Axis Bank and ICICI Bank are the bank partners this year. See the full sale calendar, deal timings and tips to save more.",
    tags: ['Big Billion Days', 'Flipkart Sale', 'Festival Offers'],
  },
  {
    slug: 'how-to-save-money-shopping-online-india',
    title: 'How to Save Money Shopping Online in India — Introducing CouponsCrew',
    category: 'Shopping Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1783240314/how-to-save-money-shopping-online-india_hdltd5.webp',
    date: 'Jun 22, 2026',
    readTime: '9 min read',
    excerpt: 'Online shopping in India has never been bigger — and never been more confusing when it comes to actually getting a good price. Here is how to stack every discount layer, and why CouponsCrew exists.',
    tags: ['Online Shopping', 'Coupon Tips', 'Money Saving'],
  },
  {
    slug: 'raksha-bandhan-gift-ideas',
    title: '10 Best Raksha Bandhan Gift Ideas 2026 — Discount Codes to Save More',
    category: 'Festive Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787588384/raksha-bandhan-gift-ideas_z16zzz.webp',
    date: 'Aug 24, 2026',
    readTime: '8 min read',
    excerpt: 'Discover thoughtful and trending Raksha Bandhan gift ideas for brothers and sisters, and learn how to stack coupons, bank offers, and cashback to save extra on every gift.',
    tags: ['Festive Deals', 'Gift Guides', 'Money Saving'],
  },
  {
    slug: 'bigg-boss-season-20-where-to-watch-deals',
    title: 'Bigg Boss Season 20 (2026): Where to Watch, Price & Best Deals',
    category: 'Entertainment Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789314709/bigg-boss-season-20-where-to-watch-deals_ggtlzz.webp',
    date: 'Sep 6, 2026',
    readTime: '7 min read',
    excerpt: "Bigg Boss 20 is streaming on JioHotstar from September 6, 2026. Here's where to watch, what it costs, confirmed contestants, and the best deals to make your BB nights cheaper.",
    tags: ['Bigg Boss', 'Entertainment', 'OTT Deals'],
  },
  {
    slug: 'upi-changes-2000-payments-merchants-mdr-2026',
    title: 'UPI Is Changing: What ₹2,000+ Payments Mean for Merchants in 2026',
    category: 'Fintech Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789908955/upi-changes-2000-payments-merchants-mdr-2026_cwjqa7.webp',
    date: 'Sep 20, 2026',
    readTime: '6 min read',
    excerpt: 'From October 15, 2026, UPI transactions above ₹2,000 at merchants attract a 0.4% MDR. Here is who pays, who does not, and what your business should do now.',
    tags: ['UPI Payments', 'Merchant MDR', 'Fintech 2026'],
  },
  {
    slug: 'big-billion-days-vs-amazon-great-indian-festival',
    title: 'Big Billion Days vs Amazon Great Indian Festival 2026: Dates, Bank Offers and Which Sale Is Better',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1790298079/big-billion-days-vs-amazon-great-indian-festival_dmjxxj.webp',
    date: 'Sep 25, 2026',
    readTime: '8 min read',
    excerpt: 'Big Billion Days 2026 starts Oct 9, Amazon Great Indian Festival on Oct 8. Compare dates, bank offers, early access and phone deals to pick the right sale.',
    tags: ['Big Billion Days', 'Great Indian Festival', 'Festival Offers'],
  },
  {
    slug: 'myntra-big-fashion-festival-2026',
    title: 'Myntra Big Fashion Festival 2026: Date, Insider Early Access and Bank Offers',
    category: 'Fashion',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1790820841/myntra-big-fashion-festival-2026_gbsc9h.webp',
    date: 'Oct 1, 2026',
    readTime: '8 min read',
    excerpt: "Myntra Big Fashion Festival (BFF) 2026 opens on 8 October 2026 at midnight, with early access from 7 October for Myntra Insiders and VIP ticket holders.",
    tags: ['Myntra', 'Big Fashion Festival', 'Festival Offers'],
  },
  {
    slug: 'october-2026-sale-calendar-india',
    title: 'October 2026 Sale Calendar: Amazon, Flipkart, Myntra, Ajio, Nykaa and What Comes After',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1791033597/October_2026_Sale_Calendar_Festivities_i9ydzz.webp',
    date: 'Oct 3, 2026',
    readTime: '10 min read',
    excerpt: 'Every October 2026 sale date in one place: Amazon from 8 Oct, Flipkart from 9 Oct, Myntra from 8 Oct, plus Ajio, Nykaa and the festival dates to plan around.',
    tags: ['Sale Calendar', 'Festival Offers', 'October 2026'],
  },
  {
    slug: 'buy-phone-now-or-wait-for-sale-2026',
    title: 'Buy Your Phone Now or Wait for the Sale? Smartphones to Watch in October 2026',
    category: 'Electronics',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1791102378/Buy_Now_or_Wait_for_the_Sale_wbznsq.webp',
    date: 'Oct 4, 2026',
    readTime: '9 min read',
    excerpt: 'Phone prices in India rose through 2026. When to buy, which phones Flipkart has teased for Big Billion Days, and how to work out the real sale price.',
    tags: ['Smartphones', 'Big Billion Days', 'Electronics'],
  },
  {
    slug: 'no-cost-emi-real-cost-sale-2026',
    title: 'No Cost EMI in the Sale: What It Actually Costs and How to Check',
    category: 'Finance',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1791215474/No_Cost_EMI__What_You_Still_Pay_iuhik8.webp',
    date: 'Oct 5, 2026',
    readTime: '9 min read',
    excerpt: 'No Cost EMI is not always free. See the GST, processing fee and lost discounts behind it, with a worked example, before you shop Amazon or Flipkart sales.',
    tags: ['No Cost EMI', 'Finance', 'Festival Offers'],
  },
  {
    slug: 'appliance-buying-guide-exchange-offer-sale-2026',
    title: 'TV, Fridge, Washing Machine: Appliance Buying Guide and How Exchange Offers Work',
    category: 'Electronics',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1791303473/appliance-buying-guide-exchange-offer-sale-2026_c1xqzk.webp',
    date: 'Oct 6, 2026',
    readTime: '11 min read',
    excerpt: 'Buying a TV, fridge or washing machine in the October 2026 sales? Check the new star labels, recent price rises and how exchange value is really decided.',
    tags: ['Appliances', 'Exchange Offer', 'Electronics'],
  },
  {
    slug: 'navratri-2026-colours-outfit-deals',
    title: 'Navratri 2026 Colours: Outfit Deals for All Nine Days',
    category: 'Fashion',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1791728627/Navratri_2026_Colours_and_Outfit_Deals_k0hl00.webp',
    date: 'Oct 11, 2026',
    readTime: '8 min read',
    excerpt: 'Navratri 2026 colours for all nine days, 11 to 19 October, with outfit ideas, a 4-piece plan to wear all nine colours, and where to shop sale deals in time.',
    tags: ['Navratri', 'Fashion', 'Festival Offers'],
  },
  {
    slug: 'dussehra-shopping-guide-what-to-buy-where-to-save-2026',
    title: 'Dussehra Shopping Guide 2026: What to Buy & Where to Save',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1792237484/dussehra-shopping-guide-what-to-buy-where-to-save-2026_khbxak.webp',
    date: 'Oct 17, 2026',
    readTime: '8 min read',
    excerpt: 'Dussehra is on October 20 — and the sales are live. Get the full guide on ethnic wear, home decor, pooja essentials, and gifts, with the best deals across Amazon, Myntra, Ajio, and more.',
    tags: ['Dussehra Offers', 'Festive Deals', 'Shopping Guide'],
  },
  {
    slug: 'karwa-chauth-2026-shopping-guide',
    title: 'Karwa Chauth 2026 Shopping Guide: Best Sarees, Makeup & Jewellery Deals',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1792836858/karwa-chauth-2026-shopping-guide_ajy07h.webp',
    date: 'Oct 24, 2026',
    readTime: '7 min read',
    excerpt: 'Karwa Chauth is on Thursday, 29 October. Get the best deals on sarees, makeup, and jewellery from Myntra, Nykaa, Polki Sarees, and more — with coupons.',
    tags: ['Karwa Chauth', 'Fashion', 'Festival Offers'],
  },
  {
    slug: 'halloween-shopping-india-amazon-myntra-flipkart-under-999',
    title: 'Halloween Shopping in India: Amazon, Myntra & Flipkart Best Picks Under ₹999',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1793376959/Halloween_Shopping_in_India_f1otc2.webp',
    date: 'Oct 30, 2026',
    readTime: '7 min read',
    excerpt: 'Halloween kal hai aur deals aaj hain. Shop the best costumes, decor, and party picks under ₹999 on Amazon, Myntra, and Flipkart — before the cart haunts you.',
    tags: ['Halloween', 'Festival Offers', 'Shopping Guide'],
  },
  {
    slug: 'dhanteras-diwali-november-2026-india-deals',
    title: 'November 2026 Festival Calendar India: Dhanteras, Diwali, Bhai Dooj & More — Deals & Offers',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1793435015/November_2026_Festival_Deals_Calendar_n87njb.webp',
    date: 'Oct 31, 2026',
    readTime: '11 min read',
    excerpt: "Your complete November 2026 India festival guide — Dhanteras to Cyber Monday. Every festival, every deal, every offer in one place. Don't miss a single saving.",
    tags: ['Diwali', 'Dhanteras', 'Festival Offers'],
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      <main>
        {/* ==========================================
          SECTION 1 - HERO BANNER
          ========================================== */}
        <section className="relative w-full min-h-[380px] bg-gradient-to-br from-[#1A1A2E] via-[#2D2570] to-[#5B4FBE] overflow-hidden flex items-center justify-center text-center py-16 px-6">

          {/* Decorative dot grids */}
          <div className="absolute top-10 left-10 grid grid-cols-5 gap-3 pointer-events-none opacity-20 z-0">
            {Array.from({ length: 25 }).map((_, idx) => (
              <div key={idx} className="w-1.5 h-1.5 bg-white rounded-full"></div>
            ))}
          </div>
          <div className="absolute right-12 bottom-12 grid grid-cols-6 gap-2.5 pointer-events-none opacity-10 z-0">
            {Array.from({ length: 18 }).map((_, idx) => (
              <div key={idx} className="w-1.5 h-1.5 bg-white rounded-full"></div>
            ))}
          </div>

          <div className="absolute top-[-80px] left-[-80px] w-80 h-80 bg-purple-500 rounded-full opacity-10 filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-80px] right-[-80px] w-80 h-80 bg-[#FF5722] rounded-full opacity-10 filter blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10 space-y-5">
            {/* Breadcrumb row */}
            <div className="flex items-center justify-center gap-2 text-white/50 text-xs tracking-wider uppercase select-none">
              <Link href="/" className="hover:text-white transition-colors duration-200">HOME</Link>
              <ChevronRight size={12} className="text-white/40 shrink-0" />
              <span className="text-white font-semibold">BLOG</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mt-6">
              <span className="text-white">Our </span>
              <span className="text-[#FF5722]">Blog</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
              Real deal strategies, platform comparisons, and money-saving guides from people who spend their days verifying coupons. No filler, no generic listicles.
            </p>

            {/* 3 stat pills row */}
            <div className="pt-4 flex justify-center gap-4 flex-wrap select-none text-xs sm:text-sm">
              <div className="bg-white/10 border border-white/20 text-white font-semibold px-5 py-2 rounded-full flex items-center gap-2 hover:bg-white/15 transition-all duration-200">
                <BookOpen size={14} className="text-[#FF5722]" />
                <span>Verified Coupon Guides</span>
              </div>
              <div className="bg-white/10 border border-white/20 text-white font-semibold px-5 py-2 rounded-full flex items-center gap-2 hover:bg-white/15 transition-all duration-200">
                <PenTool size={14} className="text-[#FFD700]" />
                <span>Updated Regularly</span>
              </div>
              <div className="bg-white/10 border border-white/20 text-white font-semibold px-5 py-2 rounded-full flex items-center gap-2 hover:bg-white/15 transition-all duration-200">
                <Users size={14} className="text-teal-400" />
                <span>50,000+ Registered Users</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
          SECTION 2 - LATEST INSIGHTS
          ========================================== */}
        <section id="blog-grid-section" className="bg-[#F8F8FF] py-16 px-6">
          <div className="max-w-7xl mx-auto">

            {/* SECTION HEADING */}
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-[#1A1A2E]">
                Latest <span className="text-[#5B4FBE]">Insights</span>
              </h2>
              <div className="w-16 h-1 bg-[#FF5722] rounded-full mx-auto mt-3" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((post) => (
                <div key={post.slug} className="bg-white rounded-2xl border border-[#E8E8F0] overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group flex flex-col sm:flex-row shadow-xs">
                  {/* LEFT - Image block */}
                  <div className="relative overflow-hidden md:w-56 shrink-0 h-48 md:h-auto min-h-[192px]">
                    <NextImage
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={192}
                      sizes="(max-width: 768px) 100vw, 224px"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Category badge */}
                    <span className="absolute top-3 left-3 bg-[#5B4FBE] text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* RIGHT - Content */}
                  <div className="flex-1 p-5 flex flex-col justify-between text-left">
                    <div>
                      {/* Meta row */}
                      <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                        <div className="flex items-center gap-1 shrink-0">
                          <Calendar size={12} className="text-gray-400" />
                          <span>{post.date}</span>
                        </div>
                        <span className="w-1.5 h-1.5 bg-gray-200 rounded-full shrink-0" />
                        <div className="flex items-center gap-1 shrink-0">
                          <Clock size={12} className="text-gray-400" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <Link
                        href={`/blog/${post.slug}`}
                        className="block text-base sm:text-lg font-bold text-[#1A1A2E] leading-snug mt-2 hover:text-[#5B4FBE] transition-colors"
                      >
                        {post.title}
                      </Link>

                      {/* Excerpt */}
                      <p className="text-sm text-[#4A4A6A] leading-relaxed line-clamp-2 mt-2 font-light">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Bottom Row */}
                    <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-end">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-xs font-extrabold text-[#FF5722] hover:text-orange-600 active:scale-95 flex items-center gap-1 cursor-pointer transition-all duration-200 uppercase tracking-widest pl-2 py-1 select-none"
                      >
                        <span>READ MORE</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
