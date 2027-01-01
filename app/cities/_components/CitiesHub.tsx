'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  MapPin,
  ArrowRight,
  LayoutGrid,
  Store,
  ShoppingBag,
  BookOpen,
  Search,
  Gift,
} from 'lucide-react'
import Navbar from '../../../src/components/Navbar'
import Footer from '../../../src/components/Footer'

/* ── Custom Line-Art City Landmark SVGs (GrabOn Style) ── */
function GurgaonSkylineIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="104" x2="162" y2="104" />

      <rect x="30" y="54" width="26" height="50" rx="1" />
      <line x1="36" y1="62" x2="36" y2="96" />
      <line x1="43" y1="62" x2="43" y2="96" />
      <line x1="50" y1="62" x2="50" y2="96" />
      <line x1="30" y1="70" x2="56" y2="70" />
      <line x1="30" y1="82" x2="56" y2="82" />

      <path d="M62 104V28L76 20H104L118 28V104" />
      <line x1="90" y1="10" x2="90" y2="20" />
      <line x1="62" y1="36" x2="118" y2="36" />
      <line x1="62" y1="50" x2="118" y2="50" />
      <line x1="62" y1="64" x2="118" y2="64" />
      <line x1="62" y1="78" x2="118" y2="78" />
      <line x1="62" y1="92" x2="118" y2="92" />
      <line x1="76" y1="20" x2="76" y2="104" />
      <line x1="90" y1="20" x2="90" y2="104" />
      <line x1="104" y1="20" x2="104" y2="104" />

      <rect x="124" y="44" width="28" height="60" rx="1" />
      <rect x="130" y="34" width="16" height="10" rx="1" />
      <line x1="124" y1="56" x2="152" y2="56" />
      <line x1="124" y1="68" x2="152" y2="68" />
      <line x1="124" y1="80" x2="152" y2="80" />
      <line x1="124" y1="92" x2="152" y2="92" />
      <line x1="138" y1="44" x2="138" y2="104" />

      <path d="M18 96 Q 90 90 162 96" strokeDasharray="3 3" opacity="0.55" />
    </svg>
  )
}

function FaridabadSkylineIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="104" x2="162" y2="104" />

      <rect x="34" y="56" width="26" height="48" />
      <path d="M32 56H62" />
      <path d="M38 56V48H56V56" />
      <rect x="42" y="66" width="10" height="12" rx="5" />
      <rect x="42" y="84" width="10" height="12" rx="1" />

      <rect x="60" y="38" width="60" height="66" />
      <path d="M56 38H124" />
      <path d="M72 38C72 22 108 22 108 38" />
      <line x1="90" y1="16" x2="90" y2="26" />
      <path d="M74 104V72C74 60 106 60 106 72V104" />
      <path d="M80 104V74C80 67 100 67 100 74V104" />
      <circle cx="72" cy="50" r="3.5" />
      <circle cx="90" cy="50" r="3.5" />
      <circle cx="108" cy="50" r="3.5" />

      <rect x="120" y="56" width="26" height="48" />
      <path d="M118 56H148" />
      <path d="M124 56V48H142V56" />
      <rect x="128" y="66" width="10" height="12" rx="5" />
      <rect x="128" y="84" width="10" height="12" rx="1" />
    </svg>
  )
}

const CITIES = [
  {
    name: 'Gurgaon',
    slug: 'gurgaon-deals',
    tagline: 'Discover the best deals, coupons and offers from top brands in Gurgaon.',
    IconComponent: GurgaonSkylineIcon,
    state: 'Haryana',
  },
  {
    name: 'Faridabad',
    slug: 'faridabad-deals',
    tagline: 'Discover the best deals, coupons and offers from top brands in Faridabad.',
    IconComponent: FaridabadSkylineIcon,
    state: 'Haryana',
  },
]

const SIDEBAR_NAV = [
  { label: 'Categories', href: '/stores/categories', icon: LayoutGrid },
  { label: 'Stores', href: '/stores', icon: Store },
  { label: 'Product Deals', href: '/products', icon: ShoppingBag },
  { label: 'Blog', href: '/blog', icon: BookOpen },
]

export default function CitiesHub() {
  const [search, setSearch] = useState('')

  const filtered = CITIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors">Home</Link>
            <span>›</span>
            <span className="text-[#1A1A2E] font-medium">Cities</span>
          </div>

          {/* Cities pill */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 bg-[#F0EEFF] text-[#5B4FBE] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
              <MapPin size={12} />
              City Deals
            </span>
          </div>

          <div className="flex gap-8">
            {/* ── LEFT SIDEBAR ── */}
            <aside className="hidden lg:flex flex-col gap-5 w-60 shrink-0">
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-4 shadow-sm">
                {SIDEBAR_NAV.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-[#4A4A6A] hover:bg-[#F0EEFF] hover:text-[#5B4FBE] transition-colors"
                  >
                    <Icon size={16} className="text-[#5B4FBE]" />
                    {label}
                  </Link>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 text-center shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-[#F0EEFF] flex items-center justify-center mx-auto mb-3">
                  <Gift size={24} className="text-[#5B4FBE]" />
                </div>
                <p className="text-sm font-black text-[#1A1A2E] mb-1">Never Miss a City Deal!</p>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                  Get the latest offers, deals and updates directly in your inbox.
                </p>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-[#E8E8F0] rounded-xl px-3 py-2 text-xs mb-3 focus:outline-none focus:ring-2 focus:ring-[#5B4FBE] focus:border-transparent"
                />
                <button className="w-full bg-[#5B4FBE] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#4a3fa8] transition-colors">
                  Subscribe →
                </button>
              </div>
            </aside>

            {/* ── MAIN CONTENT ── */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-extrabold text-[#1A1A2E] tracking-tight mb-1">
                City Deals & Offers
              </h1>
              <p className="text-sm text-[#4A4A6A] mb-6">
                Find the best deals, coupons and offers from top brands in your city.
              </p>

              {/* Search bar */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search cities..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-purple-100 rounded-xl text-sm bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B4FBE] focus:border-transparent"
                  />
                </div>
              </div>

              {/* City cards grid */}
              {filtered.length === 0 ? (
                <div className="bg-white rounded-2xl border border-purple-100 py-16 text-center text-sm text-gray-500">
                  No cities found.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map((city) => {
                    const CityIcon = city.IconComponent
                    return (
                      <Link
                        key={city.slug}
                        href={`/cities/${city.slug}`}
                        className="group rounded-2xl overflow-hidden border border-purple-100 hover:border-purple-300 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                      >
                        <div className="bg-white group-hover:bg-[#F8F8FF] transition-colors duration-300 h-44 flex flex-col items-center justify-center relative border-b border-[#E8E8F0] px-6 pt-4">
                          <span className="absolute top-3 right-3 bg-[#F0EEFF] text-[#5B4FBE] text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {city.state}
                          </span>
                          <CityIcon className="w-44 h-28 text-[#1A1A2E] group-hover:text-[#5B4FBE] group-hover:scale-105 transition-all duration-300" />
                        </div>

                        <div className="p-5 flex flex-col flex-1">
                          <h3 className="text-base font-extrabold text-[#1A1A2E] group-hover:text-[#5B4FBE] transition-colors mb-1">
                            {city.name}
                          </h3>
                          <p className="text-xs text-[#4A4A6A] leading-relaxed mb-4 line-clamp-2">
                            {city.tagline}
                          </p>
                          <div className="mt-auto pt-3.5 border-t border-[#E8E8F0]">
                            <span className="text-xs font-bold text-[#5B4FBE] flex items-center gap-1">
                              View Offers
                              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <section className="bg-[#F8F8FF] py-16 px-6 border-t border-[#E8E8F0] font-sans">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-10 gap-10">

    {/* LEFT - MAIN EDITORIAL CONTENT (70%) */}
    <div className="lg:col-span-7 space-y-10">

      {/* INTRO BLOCK */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">City Deals Guide</span>
        </div>
        <h1 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Coupons and offers by city in India
        </h1>
        <div className="mt-4 space-y-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            Some discounts work anywhere in India. Others depend on where you are: a restaurant outlet, a grocery delivery zone, a cab service area or a theatre near you. This page helps you start with your city and check whether an offer applies to your address before you pay.
          </p>
        </div>
      </div>

      {/* HOW TO USE THIS PAGE */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Step-by-Step Guide</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          How to use this page
        </h2>
        <ol className="mt-4 space-y-3 text-sm text-[#4A4A6A] leading-relaxed list-decimal list-inside">
          <li>
            <p className="inline">Choose your city from the list below.</p>
          </li>
          <li>
            <p className="inline">Pick what you want to buy or book, then open the store page.</p>
          </li>
          <li>
            <p className="inline">Read the terms for location, minimum order, user type and payment method.</p>
          </li>
          <li>
            <p className="inline">Enter your address or pincode on the brand&apos;s app or website.</p>
          </li>
          <li>
            <p className="inline">Apply the code and check the final payable amount before paying.</p>
          </li>
        </ol>
      </div>

      {/* BROWSE OFFERS BY CITY */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Regional Directory</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Browse offers by city
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {[
            {
              city: "Ahmedabad",
              desc: "Check fashion and home offers before festive shopping, and confirm delivery to your pincode."
            },
            {
              city: "Bengaluru",
              desc: "Useful for comparing food delivery, cab and electronics offers before a busy work week."
            },
            {
              city: "Bhopal",
              desc: "Confirm that a delivery or dining offer covers your locality before you add items to the cart."
            },
            {
              city: "Chandigarh",
              desc: "Look at dining, fashion and bus travel offers for weekend plans."
            },
            {
              city: "Chennai",
              desc: "Compare grocery, food delivery and electronics offers, then check the delivery slot for your area."
            },
            {
              city: "Coimbatore",
              desc: "Check serviceability first for quick delivery, and look at online fashion and education offers."
            },
            {
              city: "Delhi",
              desc: "Compare food, grocery and fashion offers, and check delivery coverage for your part of the city."
            },
            {
              city: "Goa",
              desc: "Read blackout dates and minimum stay rules on travel and hotel offers, especially in peak season."
            },
            {
              city: "Gurugram",
              desc: "Compare cab, food and grocery offers, which can differ between nearby sectors."
            },
            {
              city: "Guwahati",
              desc: "Check delivery timelines and pincode coverage on larger online orders."
            },
            {
              city: "Hyderabad",
              desc: "Look through dining, grocery, movie and electronics offers and match the code to your platform."
            },
            {
              city: "Kolkata",
              desc: "Plan festive fashion and gift orders early, and check the return window on sale items."
            },
            {
              city: "Lucknow",
              desc: "Check dining and fashion offers, and confirm whether a code is meant for online or in-store use."
            },
            {
              city: "Madurai",
              desc: "Online travel, recharge and shopping offers are worth checking alongside local delivery availability."
            },
            {
              city: "Mumbai",
              desc: "Compare food, cab and entertainment offers, and check which theatres or outlets take part."
            },
            {
              city: "Mysuru",
              desc: "Useful for travel bookings, online shopping and dining offers around holidays."
            },
            {
              city: "Pondicherry",
              desc: "Check stay, bus and dining offers, and read weekend restrictions before booking."
            },
            {
              city: "Pune",
              desc: "Students and working people can compare education, food and ride offers before paying."
            },
            {
              city: "Rajkot",
              desc: "Start with online fashion, home and electronics offers that deliver to your pincode."
            },
            {
              city: "Thiruvananthapuram",
              desc: "Check festive, travel and online shopping offers, including delivery timelines."
            },
            {
              city: "Visakhapatnam",
              desc: "Compare travel, grocery and shopping offers and confirm local service coverage."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
              <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
                {item.city}
              </h3>
              <p className="text-xs text-[#4A4A6A] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT TO CHECK IN YOUR CITY */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#22C55E] rounded-full block"></span>
          <span className="text-xs font-black text-[#22C55E] uppercase tracking-widest">Category Checklist</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          What to check in your city
        </h2>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E8E8F0] font-black text-[#1A1A2E] uppercase bg-[#F8F8FF]">
                <th className="py-3 px-4 rounded-tl-xl">What you need</th>
                <th className="py-3 px-4">Where to look</th>
                <th className="py-3 px-4 rounded-tr-xl">Check before paying</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E8F0] text-[#4A4A6A]">
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Food delivery and dining</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/dominos-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Domino’s</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/pizzahut-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Pizza Hut</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/magicpin-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Magicpin</Link>
                </td>
                <td className="py-3 px-4">Participating outlet and order type</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Groceries and daily needs</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/blinkit-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Blinkit</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/zepto-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Zepto</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/jiomart-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">JioMart</Link>
                </td>
                <td className="py-3 px-4">Pincode coverage, delivery and handling fees</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Local rides</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/uber-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Uber</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/ola-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Ola</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/rapido-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Rapido</Link>
                </td>
                <td className="py-3 px-4">Ride type, service area and rider eligibility</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Intercity travel and stays</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/red-bus-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">redBus</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/indigo-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">IndiGo</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/cleartrip-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Cleartrip</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/booking-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Booking.com</Link>
                </td>
                <td className="py-3 px-4">Route, travel dates and cancellation rules</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Movies and events</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/bookmyshow-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">BookMyShow</Link>
                </td>
                <td className="py-3 px-4">Participating venue, show and payment method</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Fashion and beauty</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/myntra-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Myntra</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/ajio-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">AJIO</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/nykaa-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Nykaa</Link>
                </td>
                <td className="py-3 px-4">Excluded brands and return policy</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Electronics and home</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/amazon-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Amazon</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/flipkart-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Flipkart</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/croma-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Croma</Link>,{" "}
                  <Link href="https://www.couponscrew.com/stores/pepperfry-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">Pepperfry</Link>
                </td>
                <td className="py-3 px-4">Seller, delivery, installation and warranty</td>
              </tr>
              <tr className="hover:bg-[#F8F8FF]">
                <td className="py-3 px-4 font-bold text-[#1A1A2E]">Broadband</td>
                <td className="py-3 px-4">
                  <Link href="https://www.couponscrew.com/stores/act-fibernet-coupon-code" className="text-[#5B4FBE] font-bold hover:underline">ACT Fibernet</Link>
                </td>
                <td className="py-3 px-4">Whether your building is serviceable</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            You can also browse by category:{" "}
            <Link href="https://www.couponscrew.com/stores/categories/food-and-grocery" className="text-[#5B4FBE] font-bold hover:underline">food and grocery</Link>,{" "}
            <Link href="https://www.couponscrew.com/stores/categories/travel" className="text-[#5B4FBE] font-bold hover:underline">travel</Link>,{" "}
            <Link href="https://www.couponscrew.com/stores/categories/fashion" className="text-[#5B4FBE] font-bold hover:underline">fashion</Link>,{" "}
            <Link href="https://www.couponscrew.com/stores/categories/electronics" className="text-[#5B4FBE] font-bold hover:underline">electronics</Link>,{" "}
            <Link href="https://www.couponscrew.com/stores/categories/home-and-kitchen" className="text-[#5B4FBE] font-bold hover:underline">home and kitchen</Link> and{" "}
            <Link href="https://www.couponscrew.com/stores/categories/entertainment" className="text-[#5B4FBE] font-bold hover:underline">entertainment</Link>. For seasonal shopping, see{" "}
            <Link href="https://www.couponscrew.com/festival-offers" className="text-[#5B4FBE] font-bold hover:underline">festival offers</Link>.
          </p>
        </div>
      </div>

      {/* CITY OFFERS AND INDIA-WIDE CODES */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Coverage Rules</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          City offers and India-wide codes
        </h2>
        <div className="mt-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            An India-wide code can still fail for your order because of a product exclusion or a minimum cart value. A city offer is narrower: it may cover only certain outlets, routes, pincodes or venues. A city name on this page does not mean every listed brand serves every locality in it. The brand&apos;s checkout is the final word on availability, price and discount.
          </p>
        </div>
      </div>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#FF5722] rounded-full block"></span>
          <span className="text-xs font-black text-[#FF5722] uppercase tracking-widest">Help &amp; Support</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          Frequently asked questions
        </h2>

        <div className="space-y-4 mt-6">
          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              Are the coupons on CouponsCrew different for every city?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Not always. Many online codes work across India. City limits usually apply to food, grocery, rides, broadband, dining and movie bookings, where the service depends on your location. The offer terms tell you where it is valid.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              How do I know if an offer works in my city?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Set your delivery address or pickup point on the brand&apos;s app or website, then apply the code at checkout. If the platform rejects it, read the terms for location, minimum order and user eligibility.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              Why is my promo code not working?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Common reasons are an expired offer, a cart below the minimum value, a new-user-only condition, an unsupported payment method, excluded products or an area the offer does not cover.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              Does CouponsCrew charge for using coupons?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Browsing offers on CouponsCrew is free. You pay the brand or seller for what you buy, at the price shown on their checkout page.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              Can I use two coupons on the same order?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Most checkouts accept one promo code per order. A bank or wallet offer may sometimes apply along with a code, if the terms of both allow it.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              My city is not listed. Can I still use the offers?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Yes, for online offers that deliver to or serve your address. Open the store page, check the terms and confirm your pincode on the brand&apos;s platform.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              Can I use a city offer while travelling?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Location-based offers usually follow the address or booking city you select. Change the location on the app and check whether the same offer still appears.
            </p>
          </div>

          <div className="p-5 bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0]">
            <h3 className="text-sm font-extrabold text-[#1A1A2E] mb-2">
              How can I report an expired or incorrect offer?
            </h3>
            <p className="text-xs text-[#4A4A6A] leading-relaxed">
              Use the{" "}
              <Link href="https://www.couponscrew.com/feedback" className="text-[#5B4FBE] font-bold hover:underline">
                feedback page
              </Link>{" "}
              and mention the store, the code, your city and the message you saw at checkout.
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT THIS PAGE */}
      <div className="bg-white rounded-3xl border border-[#E8E8F0] p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1 h-6 bg-[#5B4FBE] rounded-full block"></span>
          <span className="text-xs font-black text-[#5B4FBE] uppercase tracking-widest">Disclosure</span>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] leading-tight">
          About this page
        </h2>
        <div className="mt-4 text-sm text-[#4A4A6A] leading-relaxed">
          <p>
            CouponsCrew is a coupons and deals website for shoppers in India. Offers change often and are set by brands, so read the current terms before you order. CouponsCrew may earn a commission when you buy through some links. Read more{" "}
            <Link href="https://www.couponscrew.com/about-us" className="text-[#5B4FBE] font-bold hover:underline">
              about us
            </Link>{" "}
            or{" "}
            <Link href="https://www.couponscrew.com/contact" className="text-[#5B4FBE] font-bold hover:underline">
              contact us
            </Link>
            .
          </p>
        </div>
      </div>

    </div>

    {/* RIGHT - SIDEBAR CARDS (30%) */}
    <div className="lg:col-span-3 space-y-5 lg:sticky lg:top-8 self-start">

      {/* SIDEBAR CARD 1 - Tips to save more without overspending */}
      <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-[#22C55E]"></span>
          <h2 className="font-extrabold text-[#1A1A2E] text-sm">
            Tips to save more without overspending
          </h2>
        </div>
        <ul className="space-y-3 text-xs text-[#4A4A6A] leading-relaxed list-disc pl-4">
          <li>
            <p>Compare the total bill, including delivery, platform and handling fees. A bigger discount can still cost more.</p>
          </li>
          <li>
            <p>Skip extra items added only to reach a minimum order, unless you need them.</p>
          </li>
          <li>
            <p>Check whether the benefit is an instant discount or cashback credited later.</p>
          </li>
          <li>
            <p>Read the cashback expiry and where it can be spent.</p>
          </li>
          <li>
            <p>Keep a screenshot of the offer terms for high-value bookings.</p>
          </li>
        </ul>
      </div>

      {/* SIDEBAR CARD 2 - Stay safe while using offers */}
      <div className="bg-[#FFF8E7] rounded-2xl border border-[#FF9900]/20 p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#FF9900]"></span>
          <h2 className="font-extrabold text-[#1A1A2E] text-sm">
            Stay safe while using offers
          </h2>
        </div>
        <p className="text-xs text-[#4A4A6A] leading-relaxed">
          A coupon never needs your OTP, UPI PIN or card CVV on a call, chat or message. Enter payment details only on the brand&apos;s or payment provider&apos;s own page. Be careful with links that promise a very large discount and ask you to pay first.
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