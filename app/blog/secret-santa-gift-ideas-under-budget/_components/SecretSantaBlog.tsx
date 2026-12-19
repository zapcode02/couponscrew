'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import NextImage from 'next/image'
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
} from 'lucide-react'
import Navbar from '../../../../src/components/Navbar'
import Footer from '../../../../src/components/Footer'

const PAGE_URL = 'https://www.couponscrew.com/blog/secret-santa-gift-ideas-under-budget'
const PAGE_TITLE = 'Secret Santa Gift Ideas Under Budget in 2026'

const RELATED_POSTS = [
  {
    slug: 'christmas-gift-ideas-india-2026-streetwear-fitness',
    title: 'Christmas Gift Ideas India 2026: Streetwear & Fitness Gifts Under ₹1,999',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797080104/Christmas_Gift_Ideas_India_2026_kptq0y.webp',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    excerpt: 'Christmas gift ideas under ₹1,999: Underrated Club hoodies with CREW10 and QNT gym gifts with CREW7. Order early for delivery before Dec 25.',
  },
  {
    slug: 'black-friday-india-2026',
    title: 'Black Friday India 2026: Best Deals & Coupon Codes',
    category: 'Shopping Guide',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1795889933/indian-streetwear-cyber-monday-december-deals-2026_pzrrb9.webp',
    date: 'Nov 25, 2026',
    readTime: '6 min read',
    excerpt: 'Best Black Friday deals in India 2026 — top discounts across fashion, electronics and home with working coupon codes.',
  },
  {
    slug: 'bhai-dooj-2026-best-gift-ideas',
    title: 'Bhai Dooj 2026: Best Gift Ideas for Brothers & Sisters — Watches, Perfumes & More',
    category: 'Festival Offers',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1794196720/Bhai_Dooj_2026_Festive_Celebration_ss93tl.webp',
    date: 'Nov 9, 2026',
    readTime: '5 min read',
    excerpt: 'Thoughtful Bhai Dooj gift ideas for brothers and sisters at every budget, with the best coupon codes to save more.',
  },
]

const FAQS = [
  {
    q: 'What is a good budget for a Secret Santa gift in India?',
    a: 'There is no fixed amount. The organiser or group sets it, so ask before you shop and count delivery and wrapping inside it. Everyone usually follows the same limit, which keeps the exchange fair.',
  },
  {
    q: 'What is a safe Secret Santa gift for someone you do not know?',
    a: 'A mug, a notebook, a snack box, a small desk plant or a mildly scented candle. These suit almost anyone and rarely cause awkward moments.',
  },
  {
    q: 'What are some funny Secret Santa gifts?',
    a: 'Quirky stationery, a funny mug, a card game or a stress ball. Keep the humour about shared situations, like Monday meetings or exam week, not about the person.',
  },
  {
    q: 'Can I use coupons to buy Secret Santa gifts?',
    a: 'Yes. Check the store\'s coupon page before checkout, such as Amazon or Flipkart, and confirm the final price at the payment step, since offers can change or carry conditions.',
  },
  {
    q: 'When is Secret Santa usually held?',
    a: 'Around Christmas, often in the last working days before it. Christmas falls on a Friday in 2026, so check with your organiser whether the exchange is earlier in the week.',
  },
]

export default function SecretSantaBlog() {
  const [copied, setCopied] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(PAGE_URL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#F8F8FF] flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-[#6B6B8D] mb-8">
          <Link href="/" className="hover:text-[#5B4FBE] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/blog" className="hover:text-[#5B4FBE] transition-colors">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2D2D4E] font-medium truncate max-w-[200px] sm:max-w-xs">{PAGE_TITLE}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Article */}
          <article className="lg:col-span-8">
            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-semibold uppercase tracking-wide">
                  <Tag className="w-3 h-3" />
                  Shopping Guide
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-500 rounded-full text-xs font-semibold">
                  <Gift className="w-3 h-3" />
                  Christmas 2026
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2D2D4E] leading-tight mb-5">
                {PAGE_TITLE}
              </h1>
              <div className="flex items-center gap-4 text-sm text-[#6B6B8D] flex-wrap">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />Dec 19, 2026</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />5 min read</span>
                <span className="flex items-center gap-1.5">By <strong className="text-[#2D2D4E]">CouponsCrew Editorial</strong></span>
              </div>
            </header>

            {/* Hero Image */}
            <div className="rounded-3xl overflow-hidden mb-8 shadow-md">
              <NextImage
                src="https://res.cloudinary.com/dqjlffxja/image/upload/v1797698586/Secret_Santa_Gifts_Under_Budget_ahphky.webp"
                alt="Small wrapped Secret Santa gifts with a handwritten note on a table"
                width={1200}
                height={630}
                className="w-full h-auto"
                priority
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Intro box */}
            <div className="bg-gradient-to-r from-[#FFF8F6] to-[#FFF3F0] border-l-4 border-l-[#FF5722] rounded-2xl p-6 mb-10">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#FF5722] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[#4A4A6A] leading-relaxed mb-3">
                    The best budget Secret Santa gifts are small, useful things most people will actually use, like a good mug, a mild scented candle, a desk plant, a notebook or a box of snacks. Pick something that suits your giftee's daily routine, stay within the limit your group agreed on, and add a handwritten note. The note costs nothing and makes any gift feel chosen.
                  </p>
                  <p className="text-[#4A4A6A] leading-relaxed mb-3">
                    Christmas falls on a Friday this year, so many offices and college groups will hold their exchange in the days just before it. If yours is only a few days away, this guide covers what to buy at each budget level, what to avoid, and where to shop online with coupons.
                  </p>
                  <p className="text-xs text-[#6B6B8D] italic">
                    Some links on CouponsCrew lead to partner stores, and we may earn a commission when you shop through them. It does not change the price you pay.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1: How to pick */}
            <section id="pick-gift" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">How do you pick a Secret Santa gift when you barely know the person?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Choose something useful, neutral and easy to like, then add one small personal touch based on whatever you do know about them.
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0]">
                <ul className="space-y-2">
                  {[
                    'Ask the organiser for the budget limit and any group rules before you shop. Some offices ban alcohol or prank gifts.',
                    "Think about the person's day. Do they drink tea, sit at a desk, commute long distances, study late?",
                    'Pick neutral over personal. Skip anything that depends on size, skin type or strong taste.',
                    'Wrap it neatly and write one line on a card. A simple "Merry Christmas from your Secret Santa" is enough.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <ArrowRight className="w-4 h-4 text-[#5B4FBE] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 2: Lowest budget */}
            <section id="lowest-budget" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">What are the best Secret Santa gifts at the lowest budget level?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                At the lowest budget level, small consumables and simple desk items work best, because they feel like a treat and not like a leftover.
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0] mb-4">
                <ul className="space-y-2">
                  {[
                    'A small box of chocolates or a mixed snack pack',
                    'Tea bags or coffee sachets in a nice pack',
                    'A seed packet or a mini planter',
                    'A pocket notebook with a good pen',
                    'A mild lip balm',
                    'Sticky notes and coloured pens',
                    'A keychain or a bookmark',
                    'A handwritten card with one small treat tucked inside',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <ArrowRight className="w-4 h-4 text-[#5B4FBE] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[#4A4A6A] leading-relaxed">
                A gift that looks considered beats a bigger one that looks rushed. Plain paper wrapping and a short, warm note can lift even the cheapest item.
              </p>
            </section>

            {/* Section 3: Office colleagues */}
            <section id="office-colleagues" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">Which Secret Santa gifts work best for office colleagues?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Mugs, desk organisers, small plants and snack boxes are the safest picks for colleagues, because they suit almost any role and carry no awkward personal meaning.
              </p>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Tea and coffee are part of most Indian office routines, so a mug with a few sachets inside is hard to get wrong. Other reliable options:
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0] mb-4">
                <ul className="space-y-2">
                  {[
                    'A pen stand or desk organiser',
                    'A small desk plant that needs little light',
                    'A phone stand',
                    'A mouse pad',
                    'A cable organiser',
                    'A planner or diary for the new year',
                    'A stress ball or small desk toy',
                    'A steel water bottle',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <ArrowRight className="w-4 h-4 text-[#5B4FBE] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[#4A4A6A] leading-relaxed">
                If your Secret Santa is your manager or someone senior, keep it plain and professional. Leave the jokes for friends.
              </p>
            </section>

            {/* Section 4: Friends and college groups */}
            <section id="friends-college" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">What are fun Secret Santa gifts for friends and college groups?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Friends can handle humour, so lean on games, snacks and small decor, and keep any joke about shared experiences, not about the person.
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0] mb-4">
                <ul className="space-y-2">
                  {[
                    'A card game or a small board game for the next hostel or flat night',
                    'A string of fairy lights',
                    'A few printed photos with a small frame',
                    'A funny mug or a sticker pack',
                    'A snack box with chips, chocolates and instant noodles',
                    'A crystal moon night light — check the current price against your group\'s limit first.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <ArrowRight className="w-4 h-4 text-[#5B4FBE] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[#4A4A6A] leading-relaxed mb-3">
                Funny Secret Santa gifts land well when everyone is in on the joke. A gift that mocks someone's looks, habits or marks rarely does.
              </p>
              <p className="text-[#4A4A6A] leading-relaxed">
                If you also need gifts for siblings or cousins, our{' '}
                <Link href="/blog/raksha-bandhan-gift-ideas" className="text-[#5B4FBE] hover:underline font-medium">Raksha Bandhan gift ideas</Link>
                {' '}guide has ideas that carry over to Christmas.
              </p>
            </section>

            {/* Section 5: Him and her */}
            <section id="him-her" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">What are good budget Secret Santa gifts for him and for her?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Pick by interest first, but if you are stuck, these are reliable starting points.
              </p>
              <div className="bg-white rounded-2xl p-6 border border-[#E8E8F0] shadow-sm mb-4 space-y-4">
                <p className="text-[#4A4A6A] leading-relaxed">
                  <strong className="text-[#2D2D4E]">For him:</strong> a simple wallet or card holder if the budget allows, grooming basics, a cap, sports socks, a car or room freshener, a headphone case.
                </p>
                <p className="text-[#4A4A6A] leading-relaxed">
                  <strong className="text-[#2D2D4E]">For her:</strong> hair accessories, a small tote bag or pouch, a mild candle, a bath or hand-care set, a lip balm, simple earrings.
                </p>
              </div>
              <p className="text-[#4A4A6A] leading-relaxed">
                For beauty, candles and self-care items, check the{' '}
                <Link href="/stores/nykaa-coupon-code" className="text-[#5B4FBE] hover:underline font-medium">Nykaa coupon codes</Link>
                {' '}page or browse our{' '}
                <Link href="/stores/categories/beauty" className="text-[#5B4FBE] hover:underline font-medium">beauty store category</Link>.
                {' '}For socks, caps, bags and accessories,{' '}
                <Link href="/stores/myntra-coupon-code" className="text-[#5B4FBE] hover:underline font-medium">Myntra coupon codes</Link>
                {' '}and the{' '}
                <Link href="/stores/categories/fashion" className="text-[#5B4FBE] hover:underline font-medium">fashion category</Link>
                {' '}are a good place to start.
              </p>
            </section>

            {/* Section 6: What to avoid */}
            <section id="what-to-avoid" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">What should you avoid giving as a Secret Santa gift?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-4">
                Avoid anything that depends on size, skin type, health, diet or belief, and anything that could embarrass the person in front of others.
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0]">
                <ul className="space-y-2">
                  {[
                    'Clothes in a guessed size',
                    'Strong perfume',
                    'Skincare for a specific skin concern, or any health product',
                    'Alcohol, especially in an office exchange',
                    "Prank gifts that target someone's looks or habits",
                    'Food, unless you can quietly find out if the person is vegetarian or has allergies',
                    'Anything with the price tag still on it',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Section 7: Where to buy */}
            <section id="where-to-buy" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-4">Where can you buy Secret Santa gifts online and save money?</h2>
              <p className="text-[#4A4A6A] leading-relaxed mb-5">
                Big marketplaces and fashion and beauty stores cover most budget gifts, and a working coupon can free up room inside your limit.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-[#E8E8F0] mb-5 shadow-sm">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#5B4FBE] text-white">
                      <th className="text-left px-4 py-3 font-semibold">Store</th>
                      <th className="text-left px-4 py-3 font-semibold">Good for</th>
                      <th className="text-left px-4 py-3 font-semibold">Coupons</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    {[
                      { store: 'Amazon', good: 'Mugs, desk items, games, snacks, planters', slug: 'amazon-coupon-code', label: 'Amazon coupon codes' },
                      { store: 'Flipkart', good: 'Accessories, desk items, small gadgets', slug: 'flipkart-coupon-code', label: 'Flipkart coupon codes' },
                      { store: 'Myntra', good: 'Socks, caps, bags, scarves', slug: 'myntra-coupon-code', label: 'Myntra coupon codes' },
                      { store: 'Nykaa', good: 'Candles, lip care, bath sets, grooming', slug: 'nykaa-coupon-code', label: 'Nykaa coupon codes' },
                      { store: 'Blinkit', good: 'Last-minute snacks, chocolates, small items', slug: 'blinkit-coupon-code', label: 'Blinkit coupon codes' },
                      { store: 'Zepto', good: 'Last-minute snacks, chocolates, small items', slug: 'zepto-coupon-code', label: 'Zepto coupon codes' },
                    ].map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFE]'}>
                        <td className="px-4 py-3 font-medium text-[#2D2D4E]">{row.store}</td>
                        <td className="px-4 py-3 text-[#4A4A6A]">{row.good}</td>
                        <td className="px-4 py-3">
                          <Link href={`/stores/${row.slug}`} className="text-[#5B4FBE] hover:underline font-medium">{row.label}</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#4A4A6A] leading-relaxed mb-3">
                Our{' '}
                <Link href="/festival-offers/christmas-offers" className="text-[#5B4FBE] hover:underline font-medium">Christmas offers</Link>
                {' '}page collects festive deals in one place, and{' '}
                <Link href="/deals-of-the-day" className="text-[#5B4FBE] hover:underline font-medium">deals of the day</Link>
                {' '}shows what is live right now. Coupons change and some come with conditions, so always check the final price at checkout before you pay. For a general method, see our guide on{' '}
                <Link href="/blog/how-to-save-money-shopping-online-india" className="text-[#5B4FBE] hover:underline font-medium">how to save money shopping online in India</Link>.
              </p>

              <h3 className="text-xl font-bold text-[#2D2D4E] mt-6 mb-3">How do you keep the whole gift under budget?</h3>
              <p className="text-[#4A4A6A] leading-relaxed mb-3">
                Count the full cost, not just the product price. That means delivery, wrapping and any card you add.
              </p>
              <div className="bg-[#F8F8FF] rounded-2xl p-5 border border-[#E8E8F0] mb-5">
                <ul className="space-y-2">
                  {[
                    'Add the delivery fee before you decide, since it can push a cheap item over the limit.',
                    'Wrap at home with plain paper and a ribbon instead of buying a gift bag.',
                    'Compare the same item on two stores before you order.',
                    'Apply a valid coupon at checkout, and keep the order summary until the exchange is done.',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#4A4A6A]">
                      <ArrowRight className="w-4 h-4 text-[#5B4FBE] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-xl font-bold text-[#2D2D4E] mt-6 mb-3">What if you have left it late?</h3>
              <p className="text-[#4A4A6A] leading-relaxed">
                If the exchange is a day or two away, use quick delivery apps or a local shop, and skip anything that needs a long delivery window.{' '}
                <Link href="/stores/blinkit-coupon-code" className="text-[#5B4FBE] hover:underline font-medium">Blinkit</Link>
                {' '}and{' '}
                <Link href="/stores/zepto-coupon-code" className="text-[#5B4FBE] hover:underline font-medium">Zepto</Link>
                {' '}can cover snacks, chocolates and small items, depending on what is available in your area. Check the delivery estimate before you pay. If neither works, a local stationery shop is enough: a notebook, a good pen, a chocolate and a handwritten card make a complete gift.
              </p>
            </section>

            {/* Section 8: FAQs */}
            <section id="faqs" className="mb-10 scroll-mt-20">
              <h2 className="text-2xl font-bold text-[#2D2D4E] mb-6">FAQs</h2>
              <div className="space-y-3">
                {FAQS.map((faq, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-[#E8E8F0] shadow-sm overflow-hidden">
                    <button
                      onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-semibold text-[#2D2D4E]">{faq.q}</span>
                      {openFaqIndex === i
                        ? <ChevronUp className="w-5 h-5 text-[#5B4FBE] flex-shrink-0" />
                        : <ChevronDown className="w-5 h-5 text-[#6B6B8D] flex-shrink-0" />}
                    </button>
                    {openFaqIndex === i && (
                      <div className="px-5 pb-4 text-[#4A4A6A] leading-relaxed border-t border-[#E8E8F0] pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Closing */}
            <div className="bg-[#F0EEFF] rounded-2xl p-6 mb-8 border border-[#D8D4F5]">
              <p className="text-[#4A4A6A] leading-relaxed">
                Whatever you pick, spend the last few minutes on the wrapping and the note. People tend to remember that someone thought about them more than what the gift cost. If you want to keep spending low into the new year, our{' '}
                <Link href="/festival-offers/new-year-offers" className="text-[#5B4FBE] hover:underline font-medium">New Year offers</Link>
                {' '}page picks up from here.
              </p>
            </div>

            {/* Share */}
            <div className="border-t border-[#E8E8F0] pt-6">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-[#2D2D4E]">
                  <Share2 className="w-4 h-4" /> Share:
                </span>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(PAGE_URL)}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(PAGE_URL)}&text=${encodeURIComponent(PAGE_TITLE)}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-500 text-white rounded-lg text-sm hover:bg-sky-600 transition-colors">
                  <Twitter className="w-4 h-4" /> Twitter
                </a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(PAGE_URL)}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 text-white rounded-lg text-sm hover:bg-blue-800 transition-colors">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <button onClick={handleCopyLink}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F0EEFF] text-[#5B4FBE] rounded-lg text-sm hover:bg-[#E8E4FF] transition-colors border border-[#D8D4F5]">
                  {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 self-start lg:sticky lg:top-8 space-y-6">
            {/* TOC */}
            <div className="bg-white rounded-2xl border border-[#E8E8F0] shadow-sm p-5">
              <h3 className="font-bold text-[#2D2D4E] mb-4 text-sm uppercase tracking-wide">In This Article</h3>
              <ul className="space-y-2">
                {[
                  { href: '#pick-gift', label: 'How to pick a gift for someone you barely know' },
                  { href: '#lowest-budget', label: 'Best gifts at the lowest budget' },
                  { href: '#office-colleagues', label: 'Secret Santa gifts for office colleagues' },
                  { href: '#friends-college', label: 'Fun gifts for friends & college groups' },
                  { href: '#him-her', label: 'Gift ideas for him and for her' },
                  { href: '#what-to-avoid', label: 'What to avoid as a Secret Santa gift' },
                  { href: '#where-to-buy', label: 'Where to buy online & save money' },
                  { href: '#faqs', label: 'FAQs' },
                ].map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="flex items-center gap-2 text-sm text-[#4A4A6A] hover:text-[#5B4FBE] transition-colors group">
                      <ChevronRight className="w-3.5 h-3.5 text-[#5B4FBE] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coupon codes */}
            <div className="bg-gradient-to-br from-[#5B4FBE] to-[#4A3FAD] rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-4 text-sm uppercase tracking-wide opacity-90">Coupon Codes</h3>
              <div className="space-y-3">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">Amazon India</span>
                    <Link href="/stores/amazon-coupon-code" className="text-xs bg-white text-[#5B4FBE] px-2 py-0.5 rounded-full font-semibold hover:bg-opacity-90 transition-colors">
                      Get Deal
                    </Link>
                  </div>
                  <p className="text-xs opacity-80">Latest Amazon coupons for Secret Santa gifts</p>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">Flipkart</span>
                    <Link href="/stores/flipkart-coupon-code" className="text-xs bg-white text-[#5B4FBE] px-2 py-0.5 rounded-full font-semibold hover:bg-opacity-90 transition-colors">
                      Get Deal
                    </Link>
                  </div>
                  <p className="text-xs opacity-80">Latest Flipkart coupons & offers</p>
                </div>
              </div>
            </div>

            {/* Related Guides */}
            <div className="bg-white rounded-2xl border border-[#E8E8F0] shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-[#2D2D4E] text-sm uppercase tracking-wide">Related Guides</h3>
                <Link href="/blog" className="text-xs text-[#5B4FBE] hover:underline font-medium">View All</Link>
              </div>
              <ul className="space-y-4">
                {RELATED_POSTS.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="flex items-start gap-3 group">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0EEFF]">
                        <NextImage
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="64px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs text-[#5B4FBE] font-medium">{post.category}</span>
                        <p className="text-sm font-semibold text-[#2D2D4E] leading-snug line-clamp-2 group-hover:text-[#5B4FBE] transition-colors">{post.title}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Read More Blogs */}
        <div className="mt-14 pt-10 border-t border-[#E8E8F0]">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#5B4FBE]">More Reading</span>
            <h2 className="text-2xl font-bold text-[#2D2D4E] mt-1 mb-2">Read More Blogs</h2>
            <p className="text-[#6B6B8D]">More guides on gifts, deals and saving money in India.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {RELATED_POSTS.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="bg-white rounded-2xl border border-[#E8E8F0] shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
                <div className="overflow-hidden">
                  <NextImage
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={350}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#5B4FBE] uppercase tracking-wide">{post.category}</span>
                  <h4 className="font-bold text-[#2D2D4E] mt-1 mb-2 leading-snug line-clamp-2 group-hover:text-[#5B4FBE] transition-colors">{post.title}</h4>
                  <p className="text-sm text-[#6B6B8D] line-clamp-3 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-[#6B6B8D]">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1 text-[#5B4FBE] font-semibold">Read More <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-[#5B4FBE] text-white rounded-full font-semibold hover:bg-[#4A3FAD] transition-colors shadow-md">
              View All Blogs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
