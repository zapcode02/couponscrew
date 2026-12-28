'use client'

import { useState } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
import {
  ChevronDown,
  ChevronRight,
  Calendar,
  Clock,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Link2,
  Check,
  ArrowRight,
} from 'lucide-react'
import Navbar from '../../../../src/components/Navbar'
import Footer from '../../../../src/components/Footer'

const PAGE_URL = 'https://www.couponscrew.com/blog/new-year-party-at-home-2027-food-grocery-offers'
const PAGE_TITLE = 'New Year Party at Home 2027: Themes, Food & Savings'

const RELATED_POSTS = [
  {
    slug: 'how-to-save-money-shopping-online-india',
    title: 'How to Save Money Shopping Online in India',
    category: 'Shopping Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1783240314/how-to-save-money-shopping-online-india_hdltd5.webp',
    date: 'Jun 22, 2026',
    readTime: '9 min read',
    excerpt: 'Practical, no-fluff ways to save money shopping online in India — coupon stacking, bank offers, cashback layers.',
  },
  {
    slug: 'diwali-2026-last-minute-deals-gifts-offers',
    title: 'Diwali 2026 Last-Minute Deals, Gifts & Offers',
    category: 'Festive Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1793116890/underrated_club_logo_r9juzr.webp',
    date: 'Oct 20, 2026',
    readTime: '7 min read',
    excerpt: 'Last-minute Diwali shopping? Here are the best deals on gifts, sweets, decor and more.',
  },
]

const faqs = [
  {
    q: "Who is hosting New Year's Eve 2027?",
    a: "Ryan Seacrest and Rita Ora host ABC's Rockin' Eve from Times Square, while Anderson Cooper and Andy Cohen host CNN's broadcast.",
  },
  {
    q: 'How do I arrange a New Year party at home?',
    a: 'Confirm your guests, set a budget, choose one theme and a short menu, then buy dry items on 30 December and fresh items on 31 December.',
  },
  {
    q: 'Where should I spend New Year 2027?',
    a: 'Goa suits beach parties, Manali and Gulmarg suit snow, Udaipur suits a calmer heritage stay, and home is the easiest choice on a small budget.',
  },
  {
    q: "What are some creative New Year's Eve party theme ideas for 2027?",
    a: 'Try an Around the World potluck, a 2026 Rewind night, a pyjama countdown, a board game marathon or a wish jar party.',
  },
  {
    q: 'When should I order party food on 31 December?',
    a: "Order dinner well before 8 pm, since Swiggy's biryani orders peaked just before that time last year.",
  },
]

export default function NewYearParty() {
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(PAGE_URL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col font-sans antialiased text-[#4A4A6A]">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-6 flex-wrap">
            <Link href="/" className="hover:text-[#5B4FBE] transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog" className="hover:text-[#5B4FBE] transition-colors">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-[#1A1A2E] font-medium truncate">New Year Party at Home 2027</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* ── MAIN ARTICLE ── */}
            <article className="lg:col-span-8">
              <span className="inline-block bg-[#F0EEFF] text-[#5B4FBE] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                Food and Grocery
              </span>

              <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mt-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Clock size={13} />
                  <span>8 min read</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} />
                  <span>Dec 28, 2026</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>By CouponsCrew</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mt-4 leading-tight">
                New Year Party at Home 2027: Save on Food, Snacks and Groceries
              </h1>

              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                To arrange a New Year party at home, fix your guest count and budget first, pick one theme, order dry snacks and drinks a day early, and keep only fresh food and ice for 31 December. That leaves less to buy during the evening rush and gives you time to compare offers.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">
                New Year&apos;s Eve falls on a Thursday this time, and 1 January 2027 is a Friday.
              </p>

              {/* Hero Image */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-[#E8E8F0]">
                <NextImage
                  src="https://res.cloudinary.com/dqjlffxja/image/upload/v1798478299/new-year-party-at-home-2027-food-grocery-offers_opcohy.webp"
                  alt="New Year Party at Home 2027 — Food, Themes & Grocery Offers"
                  width={800}
                  height={420}
                  className="w-full object-cover"
                  priority
                />
              </div>


              {/* ── Section: What last year's order data tells hosts ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-4">What last year&apos;s order data tells hosts</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Delivery platforms published their own figures for 31 December 2025. They show what people ran short of and when demand built up.
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">What was reported</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Source</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">What it means for you</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Zomato and Blinkit together delivered over 75 lakh orders</td>
                      <td className="px-4 py-3 text-xs"><a href="https://www.freepressjournal.in/business/swiggy-zomato-magicpin-report-record-new-years-eve-orders-despite-gig-workers-strike" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Free Press Journal</a></td>
                      <td className="px-4 py-3 text-xs text-gray-700">Expect a busy evening. Order early.</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Swiggy reported a peak of 1,336 biryani orders a minute just before 8 pm</td>
                      <td className="px-4 py-3 text-xs"><a href="https://www.deccanherald.com/business/new-years-eve-from-iphones-gold-coins-to-grapes-sales-surge-on-quick-commerce-platforms-3848558" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Deccan Herald</a></td>
                      <td className="px-4 py-3 text-xs text-gray-700">Place dinner orders well before 8 pm.</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Instamart saw orders jump for ice, snacks, mixers and beverages</td>
                      <td className="px-4 py-3 text-xs"><a href="https://www.bwmarketingworld.com/article/instamart-sees-spike-in-last-minute-nye-orders-across-india-585776" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">BW Marketing World</a></td>
                      <td className="px-4 py-3 text-xs text-gray-700">Buy these first.</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Instamart recorded 235,000 searches for grapes in the first half of the day</td>
                      <td className="px-4 py-3 text-xs"><a href="https://www.bwmarketingworld.com/article/instamart-sees-spike-in-last-minute-nye-orders-across-india-585776" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">BW Marketing World</a></td>
                      <td className="px-4 py-3 text-xs text-gray-700">If you want 12 grapes at midnight, buy them in the morning.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-400 mt-2 italic">These are platform-reported numbers from last year, not a forecast for this year.</p>

              {/* ── Section: How to arrange ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">How to arrange a New Year party at home</h2>
              <p className="text-sm text-gray-700 font-semibold mb-3">Start with the headcount, then set a budget, then build the menu.</p>
              <ol className="space-y-3 text-sm text-gray-600 list-none">
                {[
                  ['Confirm guests.', 'Ask for a yes or no by 30 December.'],
                  ['Split the budget.', 'A simple starting point is half on food, a fifth on drinks, and the rest on decor, games and a backup amount. Change it to suit your group.'],
                  ['Choose the menu.', 'One main dish, two or three snacks and one dessert is enough for most home parties.'],
                  ['Shop in two rounds.', 'Dry items on 30 December, fresh items on 31 December.'],
                  ['Set up by early evening.', 'Music, seating, plates, bins and chargers.'],
                ].map(([label, text], i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-[#5B4FBE] text-white text-xs font-black flex items-center justify-center shrink-0">{i + 1}</span>
                    <p><strong className="text-[#1A1A2E]">{label}</strong> {text}</p>
                  </li>
                ))}
              </ol>

              <h3 className="text-lg font-black text-[#1A1A2E] mt-8 mb-3">Food and grocery checklist</h3>
              <div className="bg-[#F8F8FF] rounded-2xl border border-[#E8E8F0] p-5 space-y-2 text-sm text-gray-600">
                <p><strong className="text-[#1A1A2E]">Buy a day early:</strong> chips, namkeen, cold drinks, juice, disposable plates, napkins, candles</p>
                <p><strong className="text-[#1A1A2E]">Buy on the day:</strong> paneer, bread, fruit, cream, ice</p>
                <p><strong className="text-[#1A1A2E]">Order hot:</strong> pizza, burgers or biryani</p>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                For groceries, compare the same basket on{' '}
                <Link href="/stores/blinkit-coupon-code" className="text-[#5B4FBE] hover:underline">Blinkit</Link>,{' '}
                <Link href="/stores/zepto-coupon-code" className="text-[#5B4FBE] hover:underline">Zepto</Link> and{' '}
                <Link href="/stores/jiomart-coupon-code" className="text-[#5B4FBE] hover:underline">JioMart</Link>. Look at the final payable amount, including delivery and handling fees, because a bigger discount can still cost more at checkout.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                For the main meal, check offers on{' '}
                <Link href="/stores/dominos-coupon-code" className="text-[#5B4FBE] hover:underline">Domino&apos;s</Link>,{' '}
                <Link href="/stores/pizzahut-coupon-code" className="text-[#5B4FBE] hover:underline">Pizza Hut</Link> or{' '}
                <Link href="/stores/burgerking-coupon-code" className="text-[#5B4FBE] hover:underline">Burger King</Link>. More options are listed in our{' '}
                <Link href="/stores/categories/food-and-grocery" className="text-[#5B4FBE] hover:underline">food and grocery offers</Link>.
              </p>

              <h3 className="text-lg font-black text-[#1A1A2E] mt-8 mb-3">Keep the food safe</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                FSSAI advises{' '}
                <a href="https://fssai.gov.in/upload/media/FSSAI_News_EatRight_Financial_18_02_2020.pdf" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">not leaving leftovers at room temperature for more than two hours</a>. Its guidance is to refrigerate cooked food below 5°C or keep it hot above 65°C. A party that runs past midnight makes this easy to forget, so put away the dinner spread once everyone has eaten.
              </p>

              {/* ── Section: Party themes ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Creative New Year&apos;s Eve party theme ideas for 2027</h2>
              <p className="text-sm text-gray-700 font-semibold mb-4">Pick a theme that needs things you already own. It saves money and guests can join without shopping.</p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Theme</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">What you need</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Good for</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    {[
                      ['Around the World potluck', 'Each guest brings a dish from one country', 'Friends, societies'],
                      ['2026 Rewind', 'Old photos, a playlist of the year\'s songs, a quiz', 'Families'],
                      ['Pyjama countdown', 'Cushions, hot chocolate, a movie list', 'Kids, small groups'],
                      ['Black and gold night', 'Clothes in two colours, fairy lights', 'Photos, adult parties'],
                      ['Board game marathon', 'Cards, carrom, ludo, a score sheet', 'Mixed ages'],
                      ['Wish jar party', 'A jar, paper slips, pens', 'Couples, families'],
                      ['Terrace chaat counter', 'Puris, chutneys, curd, toppings', 'Low budget hosting'],
                    ].map(([theme, needs, goodFor]) => (
                      <tr key={theme} className="bg-white hover:bg-[#F8F8FF]">
                        <td className="px-4 py-3 text-xs font-semibold text-[#1A1A2E]">{theme}</td>
                        <td className="px-4 py-3 text-xs text-gray-600">{needs}</td>
                        <td className="px-4 py-3 text-xs text-gray-600">{goodFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                For a movie or show night, check plans on{' '}
                <Link href="/stores/netflix-promo-code" className="text-[#5B4FBE] hover:underline">Netflix</Link>,{' '}
                <Link href="/stores/sonyliv-coupon-code" className="text-[#5B4FBE] hover:underline">SonyLIV</Link> or{' '}
                <Link href="/stores/zee5-coupon-code" className="text-[#5B4FBE] hover:underline">ZEE5</Link>.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                Carrying a gift for the host?{' '}
                <Link href="/stores/fnp-coupon-code" className="text-[#5B4FBE] hover:underline">FNP</Link> and{' '}
                <Link href="/stores/igp-coupon-code" className="text-[#5B4FBE] hover:underline">IGP</Link> cover cakes and hampers. Our{' '}
                <Link href="/blog/secret-santa-gift-ideas-under-budget" className="text-[#5B4FBE] hover:underline">budget Secret Santa gift ideas</Link> also work for a New Year gift exchange.
              </p>

              {/* ── Section: Who is hosting ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Who is hosting New Year&apos;s Eve 2027?</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                <strong className="text-[#1A1A2E]">On US television, <a href="https://www.hollywoodreporter.com/tv/tv-news/lainey-wilson-dick-clarks-new-years-rockin-eve-2027-1236765723/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Ryan Seacrest and Rita Ora host from Times Square</a> on ABC, and <a href="https://variety.com/2026/tv/news/andy-cohen-anderson-cooper-new-years-eve-cnn-special-1236974103/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Anderson Cooper and Andy Cohen host CNN&apos;s special</a>.</strong>
              </p>
              <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside">
                <li><strong className="text-[#1A1A2E]">Dick Clark&apos;s New Year&apos;s Rockin&apos; Eve:</strong> Lainey Wilson headlines in Times Square. The show also airs on Disney+ this year.</li>
                <li><strong className="text-[#1A1A2E]">CNN New Year&apos;s Eve Live:</strong> This is the tenth year Cooper and Cohen have hosted it together.</li>
              </ul>
              <div className="mt-4 bg-[#F0EEFF] border border-[#5B4FBE]/20 rounded-xl p-4 text-sm text-gray-700">
                <strong className="text-[#5B4FBE]">Timing in India:</strong> both begin at 8 pm US Eastern on 31 December, which is <strong>6:30 am IST on 1 January 2027</strong>. The New York midnight moment is <strong>10:30 am IST</strong>. Check whether the channel or app is available to you in India before planning around it.
              </div>

              {/* ── Section: Where to spend ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Where to spend New Year 2027</h2>
              <p className="text-sm text-gray-700 font-semibold mb-4">Stay home for a low-cost night, or pick a destination based on the kind of evening you want.</p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">You want</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Consider</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    {[
                      ['Beach parties', 'Goa: Baga, Anjuna or Calangute'],
                      ['A quieter beach stay', 'South Goa: Palolem or Agonda'],
                      ['City nightlife', 'Mumbai, Bengaluru or Delhi'],
                      ['Snow and hills', 'Manali or Gulmarg'],
                      ['A heritage setting', 'Udaipur or Jaipur'],
                    ].map(([want, consider]) => (
                      <tr key={want} className="bg-white hover:bg-[#F8F8FF]">
                        <td className="px-4 py-3 text-xs text-gray-700">{want}</td>
                        <td className="px-4 py-3 text-xs text-gray-700">{consider}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                With three days until New Year&apos;s Eve, fares and rooms may be limited. Check the total price and cancellation terms on{' '}
                <Link href="/stores/red-bus-coupon-code" className="text-[#5B4FBE] hover:underline">redBus</Link>,{' '}
                <Link href="/stores/indigo-coupon-code" className="text-[#5B4FBE] hover:underline">IndiGo</Link>,{' '}
                <Link href="/stores/cleartrip-coupon-code" className="text-[#5B4FBE] hover:underline">Cleartrip</Link>,{' '}
                <Link href="/stores/booking-coupon-code" className="text-[#5B4FBE] hover:underline">Booking.com</Link> or{' '}
                <Link href="/stores/airbnb-coupon-code" className="text-[#5B4FBE] hover:underline">Airbnb</Link> before you pay. For events in your own city, look at{' '}
                <Link href="/stores/bookmyshow-coupon-code" className="text-[#5B4FBE] hover:underline">BookMyShow</Link>.
              </p>

              {/* ── Section: Pay less ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">How to pay less for your party</h2>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  'Apply one coupon at a time and compare the final bill.',
                  'Read the minimum order value. Adding items just to unlock a code can raise your spend.',
                  'Check bank or UPI offers at checkout.',
                  'Put grocery items in one order to avoid repeat delivery fees.',
                  'Keep a second app ready in case an item is out of stock.',
                ].map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#5B4FBE] mt-0.5">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                See our{' '}
                <Link href="/festival-offers/new-year-offers" className="text-[#5B4FBE] hover:underline">New Year offers</Link> page before you order, and read{' '}
                <Link href="/blog/how-to-save-money-shopping-online-india" className="text-[#5B4FBE] hover:underline">how to save money shopping online in India</Link> for habits that help all year.
              </p>

              {/* ── FAQ Accordion ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-4">FAQs</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="rounded-xl border border-[#E8E8F0] bg-white overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#1A1A2E] pr-4">{faq.q}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-[#5B4FBE] transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-[#E8E8F0] pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-500 italic mt-8 border-t border-[#E8E8F0] pt-6">
                Whatever you plan, finish the shopping early and leave the last hour for your guests.
              </p>

              {/* Share this Blog */}
              <div className="bg-[#F0EEFF] rounded-2xl p-6 border border-[#5B4FBE]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#5B4FBE] shrink-0">
                    <Share2 size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1A1A2E]">Share this Blog</p>
                    <p className="text-xs text-[#4A4A6A] mt-0.5">Found this helpful? Share it with your friends and family!</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PAGE_URL)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="flex flex-col items-center gap-1.5 group">
                    <span className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center group-hover:opacity-90 transition-opacity">
                      <Facebook size={19} fill="currentColor" />
                    </span>
                    <span className="text-[10px] font-semibold text-[#4A4A6A]">Facebook</span>
                  </a>
                  <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(PAGE_URL)}&text=${encodeURIComponent(PAGE_TITLE)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" className="flex flex-col items-center gap-1.5 group">
                    <span className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center group-hover:opacity-90 transition-opacity">
                      <Twitter size={18} fill="currentColor" />
                    </span>
                    <span className="text-[10px] font-semibold text-[#4A4A6A]">Twitter</span>
                  </a>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`${PAGE_TITLE} ${PAGE_URL}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" className="flex flex-col items-center gap-1.5 group">
                    <span className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center group-hover:opacity-90 transition-opacity">
                      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12.001 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.763.462 3.486 1.34 5.003L2 22l5.114-1.341a9.958 9.958 0 0 0 4.887 1.245h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.67-1.04-5.18-2.929-7.07a9.935 9.935 0 0 0-7.072-2.834zm5.879 15.87a8.293 8.293 0 0 1-5.883 2.437h-.003a8.284 8.284 0 0 1-4.223-1.156l-.303-.18-3.135.822.837-3.055-.198-.313a8.28 8.28 0 0 1-1.269-4.428c0-4.583 3.73-8.312 8.316-8.312a8.256 8.256 0 0 1 5.879 2.437 8.256 8.256 0 0 1 2.435 5.881 8.294 8.294 0 0 1-2.453 5.867z" />
                      </svg>
                    </span>
                    <span className="text-[10px] font-semibold text-[#4A4A6A]">WhatsApp</span>
                  </a>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(PAGE_URL)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="flex flex-col items-center gap-1.5 group">
                    <span className="w-11 h-11 rounded-full bg-[#0A66C2] text-white flex items-center justify-center group-hover:opacity-90 transition-opacity">
                      <Linkedin size={18} fill="currentColor" />
                    </span>
                    <span className="text-[10px] font-semibold text-[#4A4A6A]">LinkedIn</span>
                  </a>
                  <button onClick={handleCopyLink} aria-label="Copy link" className="flex flex-col items-center gap-1.5 group cursor-pointer">
                    <span className={`w-11 h-11 rounded-full text-white flex items-center justify-center transition-colors ${copied ? 'bg-emerald-500' : 'bg-[#5B4FBE] group-hover:opacity-90'}`}>
                      {copied ? <Check size={18} /> : <Link2 size={18} />}
                    </span>
                    <span className="text-[10px] font-semibold text-[#4A4A6A]">{copied ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>

              {/* Read More Blogs */}
              <div className="pt-4 mt-8">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-[#5B4FBE] text-xs font-bold uppercase tracking-widest">MORE READING</span>
                  <span className="flex-1 h-px bg-[#E8E8F0]" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E]">Read More Blogs</h2>
                <p className="text-[#4A4A6A] text-sm mt-2 mb-6">More guides on gifts, deals and saving money in India.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {RELATED_POSTS.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-white rounded-2xl border border-[#E8E8F0] shadow-xs overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                      <div className="relative w-full h-44">
                        <NextImage src={post.image} alt={post.title} fill className="object-cover" />
                      </div>
                      <div className="p-5 flex flex-col gap-3 flex-1">
                        <span className="inline-block w-fit bg-[#F0EEFF] text-[#5B4FBE] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                          {post.category}
                        </span>
                        <h3 className="text-base font-bold text-[#1A1A2E] leading-snug">{post.title}</h3>
                        <p className="text-xs text-[#4A4A6A] leading-relaxed line-clamp-3">{post.excerpt}</p>
                        <div className="flex items-center justify-between pt-2 mt-auto border-t border-[#E8E8F0] text-[11px] text-gray-500 font-medium">
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1"><Calendar size={12} />{post.date}</span>
                            <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                          </div>
                          <span className="text-[#5B4FBE] font-bold flex items-center gap-1">Read More <ArrowRight size={12} /></span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </article>

            {/* ── SIDEBAR ── */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Quick links */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5">
                <h3 className="text-sm font-black text-[#1A1A2E] uppercase tracking-wide mb-4">Save on New Year</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    ['New Year Offers', '/festival-offers/new-year-offers'],
                    ['Blinkit Coupons', '/stores/blinkit-coupon-code'],
                    ['Zepto Coupons', '/stores/zepto-coupon-code'],
                    ['JioMart Coupons', '/stores/jiomart-coupon-code'],
                    ["Domino's Coupons", '/stores/dominos-coupon-code'],
                    ['Pizza Hut Coupons', '/stores/pizzahut-coupon-code'],
                    ['Burger King Coupons', '/stores/burgerking-coupon-code'],
                    ['BookMyShow Coupons', '/stores/bookmyshow-coupon-code'],
                  ].map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="flex items-center gap-2 text-gray-500 hover:text-[#5B4FBE] transition-colors">
                        <ChevronRight size={13} className="shrink-0 text-[#5B4FBE]" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related posts */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5">
                <h3 className="text-sm font-black text-[#1A1A2E] uppercase tracking-wide mb-4">Related Posts</h3>
                <div className="space-y-4">
                  {RELATED_POSTS.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="flex gap-3 group">
                      <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0 border border-[#E8E8F0]">
                        <NextImage
                          src={post.image}
                          alt={post.title}
                          width={80}
                          height={64}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-[#5B4FBE] uppercase">{post.category}</span>
                        <p className="text-xs font-semibold text-[#1A1A2E] leading-snug mt-0.5 group-hover:text-[#5B4FBE] transition-colors line-clamp-2">{post.title}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{post.date} · {post.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA card */}
              <div className="bg-gradient-to-br from-[#5B4FBE] to-[#7C3AED] rounded-2xl p-5 text-white">
                <p className="text-base font-black mb-1">🎉 New Year Offers Live!</p>
                <p className="text-xs text-purple-200 mb-4">Verified coupons for food, travel & entertainment updated daily.</p>
                <Link
                  href="/festival-offers/new-year-offers"
                  className="inline-flex items-center gap-1.5 bg-white text-[#5B4FBE] text-xs font-black px-4 py-2 rounded-xl hover:bg-purple-50 transition-colors"
                >
                  See All New Year Deals →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
