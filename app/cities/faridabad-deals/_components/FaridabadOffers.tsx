'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  MapPin,
  ArrowRight,
  ChevronRight,
  Gift,
  Store,
  LayoutGrid,
  Dumbbell,
  Home,
  Shirt,
  ShoppingBag,
  Sparkles,
  Smartphone,
  UtensilsCrossed,
  Plane,
  GraduationCap,
  Film,
  Wallet,
  Server,
  HeartPulse,
  Trophy,
  Monitor,
  Gamepad2,
  Gem,
  Glasses,
  Sofa,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  HelpCircle,
  Plus,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react'
import Navbar from '../../../../src/components/Navbar'
import Footer from '../../../../src/components/Footer'

/* ── Left Sidebar Stores (Image 3 Style) ── */
const SIDEBAR_STORES = [
  { name: 'Blinkit', slug: 'blinkit', bg: 'bg-yellow-400', text: 'text-gray-900', label: 'bl' },
  { name: 'Zepto', slug: 'zepto', bg: 'bg-purple-100', text: 'text-[#5B4FBE]', label: 'Z' },
  { name: 'Nykaa', slug: 'nykaa', bg: 'bg-pink-50', text: 'text-pink-600', label: 'N' },
  { name: 'Ajio', slug: 'ajio', bg: 'bg-gray-900', text: 'text-white', label: 'A' },
]

/* ── All 20 Categories ── */
const CATEGORIES = [
  {
    name: 'Exercise & Fitness',
    slug: 'exercise-fitness',
    count: '1 PRODUCT',
    description: 'Workout gear, fitness equipment, and health accessories to fuel your active lifestyle.',
    icon: Dumbbell,
    iconBg: 'bg-orange-100 text-orange-600',
  },
  {
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    count: '1 PRODUCT',
    description: 'Décor, lighting, and kitchen essentials to make your home a better place.',
    icon: Home,
    iconBg: 'bg-amber-100 text-amber-600',
  },
  {
    name: 'Clothing & Accessories',
    slug: 'clothing-accessories',
    count: '2 PRODUCTS',
    description: 'Kurtas, watches, and everyday wearables at verified Amazon deals.',
    icon: Shirt,
    iconBg: 'bg-rose-100 text-rose-600',
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    count: '2 PRODUCTS',
    description: 'Trending fashion picks for men and women — verified prices, real savings.',
    icon: ShoppingBag,
    iconBg: 'bg-pink-100 text-pink-600',
  },
  {
    name: 'Beauty',
    slug: 'beauty',
    count: '1 PRODUCT',
    description: 'Skincare kits and beauty products from trusted brands at the best prices.',
    icon: Sparkles,
    iconBg: 'bg-fuchsia-100 text-fuchsia-600',
  },
  {
    name: 'Electronics',
    slug: 'electronics',
    count: '1 PRODUCT',
    description: 'Smartphones, laptops, gadgets and accessories from trusted stores — verified deals.',
    icon: Smartphone,
    iconBg: 'bg-purple-100 text-[#5B4FBE]',
  },
  {
    name: 'Food & Grocery',
    slug: 'food-grocery',
    count: '1 PRODUCT',
    description: 'Food delivery, instant grocery and daily essentials from trusted stores — verified deals.',
    icon: UtensilsCrossed,
    iconBg: 'bg-green-100 text-green-600',
  },
  {
    name: 'Travel',
    slug: 'travel',
    count: '1 PRODUCT',
    description: 'Flights, buses, cabs and travel bookings from trusted platforms — verified deals.',
    icon: Plane,
    iconBg: 'bg-sky-100 text-sky-600',
  },
  {
    name: 'Education',
    slug: 'education',
    count: '1 PRODUCT',
    description: 'Online courses, test series and exam prep from trusted platforms — verified deals.',
    icon: GraduationCap,
    iconBg: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Entertainment',
    slug: 'entertainment',
    count: '1 PRODUCT',
    description: 'Streaming subscriptions, movie tickets and event bookings — verified deals.',
    icon: Film,
    iconBg: 'bg-indigo-100 text-indigo-600',
  },
  {
    name: 'Finance',
    slug: 'finance',
    count: '1 PRODUCT',
    description: 'Personal loans, credit cards, insurance and investment platforms — verified deals.',
    icon: Wallet,
    iconBg: 'bg-emerald-100 text-emerald-600',
  },
  {
    name: 'Web Hosting',
    slug: 'web-hosting',
    count: '1 PRODUCT',
    description: 'Shared hosting, VPS, domains and cloud hosting plans — verified deals.',
    icon: Server,
    iconBg: 'bg-slate-100 text-slate-700',
  },
  {
    name: 'Health',
    slug: 'health',
    count: '1 PRODUCT',
    description: 'Pharmacy, health supplements, fitness and diagnostic services — verified deals.',
    icon: HeartPulse,
    iconBg: 'bg-red-100 text-red-600',
  },
  {
    name: 'Sports',
    slug: 'sports',
    count: '1 PRODUCT',
    description: 'Sportswear, fitness equipment and sports accessories — verified deals.',
    icon: Trophy,
    iconBg: 'bg-yellow-100 text-yellow-700',
  },
  {
    name: 'Software',
    slug: 'software',
    count: '1 PRODUCT',
    description: 'Productivity software, antivirus, design tools and business software — verified deals.',
    icon: Monitor,
    iconBg: 'bg-cyan-100 text-cyan-700',
  },
  {
    name: 'Gaming',
    slug: 'gaming',
    count: '1 PRODUCT',
    description: 'Console games, PC downloads and gaming accessories — verified deals.',
    icon: Gamepad2,
    iconBg: 'bg-violet-100 text-violet-600',
  },
  {
    name: 'Jewellery',
    slug: 'jewellery',
    count: '1 PRODUCT',
    description: 'Gold, diamond and fashion jewellery, watches and gifting sets — verified deals.',
    icon: Gem,
    iconBg: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'Eyewear',
    slug: 'eyewear',
    count: '1 PRODUCT',
    description: 'Eyeglasses, sunglasses and contact lenses — verified deals.',
    icon: Glasses,
    iconBg: 'bg-teal-100 text-teal-600',
  },
  {
    name: 'Furniture',
    slug: 'furniture',
    count: '1 PRODUCT',
    description: 'Living room, bedroom and office furniture and home décor — verified deals.',
    icon: Sofa,
    iconBg: 'bg-orange-50 text-orange-700',
  },
  {
    name: 'Gift',
    slug: 'gift',
    count: '2 PRODUCTS',
    description: 'Personalized gifts, flowers, cakes and hampers from top gifting brands — verified deals.',
    icon: Gift,
    iconBg: 'bg-pink-50 text-pink-700',
  },
]

import { FARIDABAD_OFFERS } from './faridabadOffersData'

export default function CityOffersPage() {
  const [expandedOffer, setExpandedOffer] = useState<string | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggleAccordion = (index: number) => setOpenIndex(openIndex === index ? null : index)

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors">
              Home
            </Link>
            <span>›</span>
            <Link href="/cities" className="hover:text-[#5B4FBE] transition-colors">
              Cities
            </Link>
            <span>›</span>
            <span className="text-[#1A1A2E] font-medium">Gurgaon</span>
          </div>

          {/* ── HERO SECTION (Image 1 Style: 2-Column Split) ── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Copy Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E8E8F0] p-7 sm:p-9 shadow-sm flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block" />
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#5B4FBE] uppercase tracking-widest">
                  <MapPin size={13} />
                  City Deals &amp; Offers
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] leading-tight">
                Coupons and offers in Faridabad
              </h1>
              <p className="mt-4 text-sm text-[#4A4A6A] leading-relaxed">
               A discount is useful only if it works at your address. In Faridabad, coverage for delivery, rides and local services can differ between NIT, the older sectors, Ballabgarh and Greater Faridabad (Neharpar). Use this page to find the right kind of offer and check it before you pay.
              </p>
            </div>

            {/* Right Visual / Banner Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#F0EEFF] via-white to-[#FFF3EE] rounded-3xl border border-[#E8E8F0] shadow-sm overflow-hidden flex flex-col items-center justify-center p-8 text-center relative">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-md border border-purple-100 flex items-center justify-center mb-4">
                <MapPin className="w-10 h-10 text-[#5B4FBE]" />
              </div>
              <p className="text-xs font-black text-[#FF5722] uppercase tracking-widest mb-1">
                Verified 2027 Offers
              </p>
              <h2 className="text-xl font-black text-[#1A1A2E]">
                Save Big on Top Brands
              </h2>
              <p className="text-xs text-[#4A4A6A] mt-2 max-w-xs leading-relaxed">
                Replace this block with your custom hero banner image (`&lt;img src="..." /&gt;`)
                anytime you want.
              </p>
            </div>
          </section>

          {/* ── MAIN BODY: LEFT SIDEBAR (STORES + CATEGORIES) + RIGHT (OFFERS & CATEGORY GRID) ── */}
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* ── LEFT SIDEBAR ── */}
            <aside className="w-full lg:w-64 shrink-0 space-y-5">
              {/* Stores Card (Image 3 style) */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-4 shadow-sm">
                <div className="flex items-center gap-2 px-1 mb-3">
                  <Store size={16} className="text-[#5B4FBE]" />
                  <h3 className="text-sm font-black text-[#1A1A2E]">Popular Stores</h3>
                </div>
                <div className="space-y-1">
                  {SIDEBAR_STORES.map((store) => (
                    <Link
                      key={store.slug}
                      href={`/stores/${store.slug}`}
                      className="flex items-center justify-between px-2.5 py-2.5 rounded-xl hover:bg-[#F8F8FF] transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-lg ${store.bg} ${store.text} text-xs font-black flex items-center justify-center shrink-0`}
                        >
                          {store.label}
                        </span>
                        <span className="text-sm font-semibold text-[#1A1A2E] group-hover:text-[#5B4FBE] transition-colors">
                          {store.name}
                        </span>
                      </div>
                      <ChevronRight
                        size={15}
                        className="text-gray-400 group-hover:text-[#5B4FBE] transition-colors"
                      />
                    </Link>
                  ))}
                </div>
                <Link
                  href="/stores"
                  className="mt-3 w-full py-2.5 px-3 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-[#5B4FBE] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View All Stores</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Categories Sidebar Card (Image 3 style — all 20 categories) */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-4 shadow-sm">
                <div className="flex items-center gap-2 px-1 mb-3">
                  <LayoutGrid size={16} className="text-[#5B4FBE]" />
                  <h3 className="text-sm font-black text-[#1A1A2E]">Categories</h3>
                </div>
                <div className="space-y-1 max-h-[520px] overflow-y-auto pr-1">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon
                    return (
                      <Link
                        key={cat.slug}
                        href={`/stores/categories/${cat.slug}`}
                        className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors text-[#4A4A6A] hover:bg-[#F8F8FF] hover:text-[#1A1A2E]"
                      >
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${cat.iconBg}`}
                        >
                          <Icon size={13} />
                        </span>
                        <span className="text-xs font-semibold truncate">{cat.name}</span>
                      </Link>
                    )
                  })}
                </div>
                <Link
                  href="/stores/categories"
                  className="mt-3 w-full py-2.5 px-3 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-[#5B4FBE] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>View All Categories</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {/* Newsletter Card */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 text-center shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#F0EEFF] flex items-center justify-center mx-auto mb-3">
                  <Gift size={22} className="text-[#5B4FBE]" />
                </div>
                <p className="text-sm font-black text-[#1A1A2E] mb-1">Never Miss a Deal!</p>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                  Get the latest offers, deals and updates directly in your inbox.
                </p>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-[#E8E8F0] rounded-xl px-3 py-2 text-xs mb-3 focus:outline-none focus:ring-2 focus:ring-[#5B4FBE] focus:border-transparent"
                />
                <button className="w-full bg-[#5B4FBE] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#4a3fa8] transition-colors cursor-pointer">
                  Subscribe →
                </button>
              </div>
            </aside>

            {/* ── RIGHT MAIN CONTENT ── */}
            <div className="flex-1 min-w-0 space-y-10">
              {/* ── OFFERS LIST ── */}
              <section className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <ArrowRight size={16} />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] tracking-tight">
                      Top Offers in Faridabad
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4A6A] mt-0.5">
                      Handpicked deals from top brands to help you save more.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {FARIDABAD_OFFERS.map((offer) => {
                    const isExpanded = expandedOffer === offer.id
                    return (
                      <div
                        key={offer.id}
                        className="bg-white rounded-2xl border border-[#E8E8F0] hover:border-purple-200 shadow-sm hover:shadow-lg transition-all overflow-hidden"
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* Left Purple Discount Ticket Panel */}
                          <div className="md:w-48 bg-gradient-to-br from-[#5B4FBE] to-[#4A3FA8] text-white p-6 flex flex-col items-center justify-center text-center relative shrink-0">
                            <span className="text-[10px] font-bold tracking-widest uppercase opacity-90">
                              {offer.discountTop}
                            </span>
                            <div className="text-4xl font-black leading-none my-1">
                              {offer.discountValue}
                            </div>
                            <span className="text-xs font-extrabold uppercase tracking-wider">
                              {offer.discountBottom}
                            </span>
                            <span className="mt-2 text-[9px] font-bold uppercase tracking-wider opacity-85">
                              {offer.discountSub}
                            </span>
                            <span className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white" />
                          </div>

                          {/* Middle Content */}
                          <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center">
                            <div className="flex items-center gap-2 flex-wrap mb-2.5">
                              <span className="bg-rose-50 text-rose-600 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                                {offer.categoryTag}
                              </span>
                              {offer.verified && (
                                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                                  <CheckCircle2 size={10} />
                                  Verified
                                </span>
                              )}
                            </div>
                            <h3 className="text-base sm:text-lg font-black text-[#1A1A2E] leading-snug">
                              {offer.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#4A4A6A] mt-2 leading-relaxed">
                              {offer.description}
                            </p>
                            <button
                              onClick={() => setExpandedOffer(isExpanded ? null : offer.id)}
                              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#5B4FBE] hover:underline w-fit cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          </div>

                          {/* Right Actions */}
                          <div className="md:w-52 p-5 sm:p-6 md:border-l border-t md:border-t-0 border-dashed border-[#E8E8F0] flex flex-col items-center justify-center gap-2.5 shrink-0">
                            <span className="text-xl font-black tracking-tight text-[#1A1A2E] mb-1">
                              {offer.storeName}
                            </span>
                            <Link
                              href={offer.dealHref}
                              className="w-full bg-[#FF5722] hover:bg-[#e64a19] text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                            >
                              <span>Get Deal</span>
                              <ArrowRight size={13} />
                            </Link>
                            <Link
                              href={offer.storeHref}
                              className="w-full bg-white hover:bg-[#F8F8FF] text-[#5B4FBE] border border-purple-200 text-xs font-bold py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>Visit Store</span>
                              <ExternalLink size={12} />
                            </Link>
                          </div>
                        </div>

                        {/* Expandable Details */}
                        {isExpanded && (
                          <div className="px-6 py-4 bg-[#F8F8FF] border-t border-[#E8E8F0]">
                            <ul className="space-y-1.5 text-xs text-[#4A4A6A] list-disc list-inside">
                              {offer.details.map((line, i) => (
                                <li key={i}>{line}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </section>


            </div>
          </div>

           <section className="py-16 border-t border-[#E8E8F0] font-sans">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-10 gap-10">

    {/* LEFT - MAIN EDITORIAL CONTENT (70%) */}
    <div className="lg:col-span-7 space-y-10">

      {/* ARTICLE BLOCK 1: How to use a coupon in Faridabad */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Coupon Guide</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to use a coupon in Faridabad
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <ol className="list-decimal list-inside space-y-2">
            <li>Decide what you want to order, book or buy.</li>
            <li>Choose an offer and read its terms.</li>
            <li>Enter your exact address or pincode on the brand&apos;s app or website.</li>
            <li>Apply the code at checkout.</li>
            <li>Check the final amount, including all fees, and then pay.</li>
          </ol>
        </div>
      </div>

      {/* ARTICLE BLOCK 2: Offers you can look for */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Category Guide</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Offers you can look for
        </h2>

        <div className="mt-6 space-y-5">
          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Food and dining</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Check whether the offer is for delivery, takeaway or dine-in, and whether your nearby outlet takes part. Delivery fees can change with distance.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Grocery and daily needs</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Quick delivery may be available in one locality and not in the next. Confirm your pincode before building a large cart. Browse{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/food-and-grocery"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                food and grocery offers
              </a>
              .
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Rides and travel</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              The Violet Line of the Delhi Metro links Faridabad with Delhi, so some trips need a cab or bike ride only for the first or last stretch. Compare the fare after discount with other ways to get there. For longer journeys, check{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/travel"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                travel offers
              </a>{" "}
              and their cancellation rules.
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Fashion and beauty</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Check delivery dates, size exchange and return rules before ordering sale items. See{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/fashion"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                fashion offers
              </a>{" "}
              and{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/beauty"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                beauty offers
              </a>
              .
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Electronics and home</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              For large items, confirm delivery to your address, installation charges and warranty. Explore{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/electronics"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                electronics offers
              </a>{" "}
              and{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/home-and-kitchen"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                home and kitchen offers
              </a>
              .
            </p>
          </div>

          <div className="p-6 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-base font-bold text-[#1A1A2E]">Health, fitness and learning</h3>
            <p className="mt-2 text-sm text-[#4A4A6A] leading-relaxed">
              Look at location rules for gyms, tests and classroom courses. For health products or services, choose on the basis of need and professional advice, not the size of the discount. Browse{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/exercise-and-fitness"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                exercise and fitness offers
              </a>{" "}
              and{" "}
              <a
                href="https://www.couponscrew.com/stores/categories/education"
                className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
              >
                education offers
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      {/* ARTICLE BLOCK 3: Seasonal shopping in Faridabad */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#D97706] rounded-full block"></span>
          <span className="text-xs font-black text-[#D97706] uppercase tracking-widest">Seasonal Guide</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Seasonal shopping in Faridabad
        </h2>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Festive periods such as Diwali and Holi bring more sales, and so do online sale events. Faridabad also hosts the Surajkund International Crafts Mela, a well-known fair for crafts and handlooms. Online coupons may not apply at fair stalls, so check before you count on one. For current sale pages, visit{" "}
            <a
              href="https://www.couponscrew.com/festival-offers"
              className="font-semibold text-[#5B4FBE] underline hover:text-[#1A1A2E]"
            >
              festival offers
            </a>
            .
          </p>
        </div>
      </div>

    </div>

    {/* RIGHT - SIDEBAR CARDS (30%) */}
    <div className="lg:col-span-3 space-y-5 lg:sticky lg:top-8 self-start">

      {/* SIDEBAR CARD 1 - Quick Category Links */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <h3 className="font-extrabold text-[#1A1A2E] text-sm mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#D97706]" />
          Browse Offer Categories
        </h3>
        <div className="space-y-2">
          {[
            { label: "Food and grocery offers", href: "https://www.couponscrew.com/stores/categories/food-and-grocery" },
            { label: "Travel offers", href: "https://www.couponscrew.com/stores/categories/travel" },
            { label: "Fashion offers", href: "https://www.couponscrew.com/stores/categories/fashion" },
            { label: "Beauty offers", href: "https://www.couponscrew.com/stores/categories/beauty" },
            { label: "Electronics offers", href: "https://www.couponscrew.com/stores/categories/electronics" },
            { label: "Home and kitchen offers", href: "https://www.couponscrew.com/stores/categories/home-and-kitchen" },
            { label: "Exercise and fitness offers", href: "https://www.couponscrew.com/stores/categories/exercise-and-fitness" },
            { label: "Education offers", href: "https://www.couponscrew.com/stores/categories/education" },
            { label: "Festival offers", href: "https://www.couponscrew.com/festival-offers" }
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="flex items-center justify-between p-2.5 bg-[#F8F8FF] hover:bg-[#F0EEFF] rounded-xl border border-[#E8E8F0] transition-colors"
            >
              <span className="text-xs font-bold text-[#1A1A2E]">{item.label}</span>
              <CheckCircle2 className="w-4 h-4 text-[#5B4FBE] shrink-0" />
            </a>
          ))}
        </div>
      </div>

      {/* SIDEBAR CARD 2 - Pincode & Delivery Check */}
      <div className="bg-[#FFF8E7] rounded-2xl border border-[#FF9900]/20 p-5">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-[#FF9900]" />
          <h3 className="font-extrabold text-[#1A1A2E] text-sm">Faridabad Pincode Check</h3>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          Enter your exact address or pincode on the brand&apos;s app or website before building a large cart, and check the final amount including all fees before you pay.
        </p>
      </div>

    </div>

  </div>
</section>


        </div>
      </main> 

      

      <Footer />
    </div>
  )
}