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

const PAGE_URL = 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide'
const PAGE_TITLE = 'Fitness Resolution 2027: Gym Budget Guide for Beginners'

const RELATED_POSTS = [
  {
    slug: 'new-year-party-at-home-2027-food-grocery-offers',
    title: 'New Year Party at Home 2027: Themes, Food & Savings',
    category: 'Food and Grocery',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1798478299/new-year-party-at-home-2027-food-grocery-offers_opcohy.webp',
    date: 'Dec 28, 2026',
    readTime: '8 min read',
    excerpt: 'Plan a New Year party at home in 2027 with theme ideas, a food checklist, grocery saving tips and places to celebrate.',
  },
  {
    slug: 'how-to-save-money-shopping-online-india',
    title: 'How to Save Money Shopping Online in India',
    category: 'Shopping Guides',
    image: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1783240314/how-to-save-money-shopping-online-india_hdltd5.webp',
    date: 'Jun 22, 2026',
    readTime: '9 min read',
    excerpt: 'Practical, no-fluff ways to save money shopping online in India — coupon stacking, bank offers, cashback layers.',
  },
]

const faqs = [
  {
    q: 'How can I start the gym on a low budget?',
    a: 'Take a trial, pick a nearby budget gym with a short plan, and buy only shoes and basic clothes at first.',
  },
  {
    q: 'How many days a week should a beginner go to the gym?',
    a: 'Two or three strength days with rest between them is a good start, with walking or other activity on other days.',
  },
  {
    q: 'How much is a gym membership in India per month?',
    a: 'Budget neighbourhood gyms were listed at about ₹999 to ₹2,000 a month in a December 2026 survey, and chain plans cost more.',
  },
  {
    q: 'Is home workout as good as the gym?',
    a: 'Home workouts can help you meet weekly activity goals. A gym makes it easier to add weight as you get stronger.',
  },
  {
    q: 'Do beginners need protein powder?',
    a: 'Most healthy beginners do not. ICMR-NIN advises getting protein from food.',
  },
]

export default function FitnessResolution() {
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
            <span className="text-[#1A1A2E] font-medium truncate">Fitness Resolution 2027</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* ── MAIN ARTICLE ── */}
            <article className="lg:col-span-8">
              <span className="inline-block bg-[#F0EEFF] text-[#5B4FBE] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                Exercise and Fitness
              </span>

              <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mt-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <Clock size={13} />
                  <span>7 min read</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} />
                  <span>Dec 31, 2026</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>By CouponsCrew</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mt-4 leading-tight">
                Fitness Resolution 2027: A Budget Guide to Starting the Gym
              </h1>

              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                To start the gym on a budget, try it for a few weeks before buying a long plan, spend first on comfortable shoes and basic clothes, and skip extras until your routine is steady. A local gym or a home workout is enough for most beginners.
              </p>
              <p className="text-gray-500 text-sm leading-relaxed mt-2 italic">
                This article is general information, not medical advice. If you have a heart condition, diabetes, high blood pressure, joint pain, an injury or are pregnant, speak to a doctor before you begin.
              </p>

              {/* Hero Image */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-[#E8E8F0]">
                <NextImage
                  src="/blog/fitness-resolution-2027-gym-budget-guide.webp"
                  alt="Fitness Resolution 2027: Gym Budget Guide for Beginners — CouponsCrew"
                  width={800}
                  height={420}
                  className="w-full object-cover"
                  priority
                />
              </div>

              {/* ── Why start now ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Why start now</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                A{' '}
                <a href="https://www.deccanherald.com/health/50-adults-in-india-insufficiently-physically-active-finds-lancet-study-3081535" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Lancet Global Health study reported in 2024</a>
                {' '}found that almost half of Indian adults were not active enough in 2022. The gap was wider for women (57%) than men (42%).
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                The{' '}
                <a href="https://www.who.int/News-Room/Fact-Sheets/Detail/Physical-Activity" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">World Health Organization advises adults</a>
                {' '}to get at least 150 minutes of moderate activity a week, and to do muscle-strengthening work on two or more days. Walking, cycling and sport all count. You do not need a gym to meet this.
              </p>

              {/* ── Gym cost ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">How much does a gym cost in India?</h2>
              <p className="text-sm text-gray-700 font-semibold mb-4">
                It depends on the city and the gym. A neighbourhood budget gym can cost about ₹999 to ₹2,000 a month, while chain memberships cost more.
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Option</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Published price</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Source and date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Neighbourhood budget gym</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹999 to ₹2,000 a month</td>
                      <td className="px-4 py-3 text-xs"><a href="https://www.moonproduct.tech/insights/gym-fees-india-2026/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">Moon Product survey</a>, Dec 2026</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">cultpass PRO</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹4,590 for 1 month, ₹10,790 for 12 months</td>
                      <td className="px-4 py-3 text-xs text-gray-500">Same, checked on cult.fit 3 Dec 2026</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">cultpass ELITE</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹7,344 for 1 month, ₹16,950 for 12 months</td>
                      <td className="px-4 py-3 text-xs text-gray-500">Same, checked on cult.fit 3 Dec 2026</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs text-gray-700">Gold&apos;s Gym (68 centres)</td>
                      <td className="px-4 py-3 text-xs text-gray-700">Median ₹25,169 a year before GST</td>
                      <td className="px-4 py-3 text-xs"><a href="https://ultrafit360.com/blog/golds-gym-india-membership-cost-2026" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">UltraFit360</a>, Dec 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-400 mt-2 italic">Prices differ by city and change often. Confirm the final amount, joining fee and GST with the gym.</p>

              <h3 className="text-lg font-black text-[#1A1A2E] mt-8 mb-3">Our calculation: monthly or yearly?</h3>
              <p className="text-sm text-gray-500 italic mb-3">We worked these out from the published prices above.</p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Plan</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">12 single months</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">One annual plan</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Annual plan is cheaper once you train for</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs font-semibold text-[#1A1A2E]">cultpass PRO</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹55,080</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹10,790</td>
                      <td className="px-4 py-3 text-xs text-gray-700">3 months or more</td>
                    </tr>
                    <tr className="bg-white hover:bg-[#F8F8FF]">
                      <td className="px-4 py-3 text-xs font-semibold text-[#1A1A2E]">cultpass ELITE</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹88,128</td>
                      <td className="px-4 py-3 text-xs text-gray-700">₹16,950</td>
                      <td className="px-4 py-3 text-xs text-gray-700">3 months or more</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                The annual price looks like the obvious choice, but it only saves money if you keep going. Also compare the 3 and 6 month plans before deciding.
              </p>

              {/* ── Gym or home ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Gym or home workout: which is better for a beginner?</h2>
              <p className="text-sm text-gray-700 font-semibold mb-4">Choose the one you can do every week. A gym gives you equipment and guidance. Home saves the fee and travel time.</p>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide"></th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Gym</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Home</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    {[
                      ['Monthly cost', 'Membership fee', 'Little or none'],
                      ['Equipment', 'Wide range', 'Mat, bands, bodyweight'],
                      ['Guidance', 'Trainer may be available', 'Videos and self-checking'],
                      ['Good for', 'Strength progress, routine', 'Busy schedules, tight budgets'],
                    ].map(([label, gym, home]) => (
                      <tr key={label} className="bg-white hover:bg-[#F8F8FF]">
                        <td className="px-4 py-3 text-xs font-semibold text-[#1A1A2E]">{label}</td>
                        <td className="px-4 py-3 text-xs text-gray-700">{gym}</td>
                        <td className="px-4 py-3 text-xs text-gray-700">{home}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                For home, you can start with squats, wall or knee push-ups, lunges, glute bridges and planks. A simple aid such as this{' '}
                <Link href="/products/pulgos-15-in-1-pushup-board" className="text-[#5B4FBE] hover:underline">15-in-1 push-up board</Link>
                {' '}is optional.
              </p>

              {/* ── First week ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">A simple first week for beginners</h2>
              <div className="overflow-x-auto rounded-xl border border-[#E8E8F0]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F0EEFF] text-[#1A1A2E]">
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Day</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">What to do</th>
                      <th className="text-left px-4 py-3 font-black text-xs uppercase tracking-wide">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8F0]">
                    {[
                      ['Monday', 'Full-body strength, light', '30 min'],
                      ['Tuesday', 'Brisk walk', '30 min'],
                      ['Wednesday', 'Rest', '-'],
                      ['Thursday', 'Full-body strength, light', '30 min'],
                      ['Friday', 'Brisk walk or cycling', '30 min'],
                      ['Saturday', 'Any sport or long walk', '45 min'],
                      ['Sunday', 'Rest', '-'],
                    ].map(([day, what, time]) => (
                      <tr key={day} className="bg-white hover:bg-[#F8F8FF]">
                        <td className="px-4 py-3 text-xs font-semibold text-[#1A1A2E]">{day}</td>
                        <td className="px-4 py-3 text-xs text-gray-700">{what}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                The walking and sport days add up to 105 minutes. Add three 15 minute walks, for example after dinner, to reach 150. If this feels hard, do less and build up. Stop if you feel chest pain, dizziness or unusual breathlessness, and get medical help.
              </p>

              {/* ── What to buy ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">What should a beginner buy first?</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">Buy in this order and stop when your budget ends.</p>
              <ol className="space-y-3 text-sm text-gray-600 list-none">
                <li className="flex gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#5B4FBE] text-white text-xs font-black flex items-center justify-center shrink-0">1</span>
                  <p>
                    <strong className="text-[#1A1A2E]">Shoes that fit.</strong> Compare{' '}
                    <Link href="/stores/puma-coupon-code" className="text-[#5B4FBE] hover:underline">Puma</Link>,{' '}
                    <Link href="/stores/asics-coupon-code" className="text-[#5B4FBE] hover:underline">ASICS</Link>,{' '}
                    <Link href="/stores/adidas-coupon-code" className="text-[#5B4FBE] hover:underline">Adidas</Link>,{' '}
                    <Link href="/stores/nike-coupon-code" className="text-[#5B4FBE] hover:underline">Nike</Link> and{' '}
                    <Link href="/stores/skechers-coupon-code" className="text-[#5B4FBE] hover:underline">Skechers</Link>.
                  </p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#5B4FBE] text-white text-xs font-black flex items-center justify-center shrink-0">2</span>
                  <p><strong className="text-[#1A1A2E]">Two sets of comfortable clothes.</strong></p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#5B4FBE] text-white text-xs font-black flex items-center justify-center shrink-0">3</span>
                  <p><strong className="text-[#1A1A2E]">A bottle and a small towel.</strong></p>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#5B4FBE] text-white text-xs font-black flex items-center justify-center shrink-0">4</span>
                  <p>
                    <strong className="text-[#1A1A2E]">Later, if useful:</strong> a fitness band or earphones from{' '}
                    <Link href="/stores/boat-coupon-code" className="text-[#5B4FBE] hover:underline">boAt</Link> or{' '}
                    <Link href="/stores/noise-coupon-code" className="text-[#5B4FBE] hover:underline">Noise</Link>.
                  </p>
                </li>
              </ol>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                See more in{' '}
                <Link href="/stores/categories/exercise-and-fitness" className="text-[#5B4FBE] hover:underline">exercise and fitness offers</Link>
                {' '}and{' '}
                <Link href="/stores/categories/sports" className="text-[#5B4FBE] hover:underline">sports offers</Link>.
              </p>

              {/* ── Protein powder ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">Is protein powder necessary for beginners?</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                <strong className="text-[#1A1A2E]">For most healthy beginners, no.</strong> The{' '}
                <a href="https://theprint.in/health/may-cause-bone-mineral-loss-kidney-damage-why-icmr-dietary-guidelines-deter-use-of-protein-powders/2087454" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">2024 Dietary Guidelines for Indians from ICMR-NIN</a>
                {' '}advise against protein supplements and point to food. Combining cereals and pulses, along with milk, curd, eggs or meat if you eat them, is a practical start.
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                If a doctor or registered dietitian suggests a supplement for you, check the label, seal and seller. Stores listed on CouponsCrew include{' '}
                <Link href="/stores/muscleblaze-coupon-code" className="text-[#5B4FBE] hover:underline">MuscleBlaze</Link>,{' '}
                <Link href="/stores/qntsport-coupon-code" className="text-[#5B4FBE] hover:underline">QNT Sport</Link>,{' '}
                <Link href="/stores/myprotein-coupon-code" className="text-[#5B4FBE] hover:underline">MyProtein</Link> and{' '}
                <Link href="/stores/gnc-coupon-code" className="text-[#5B4FBE] hover:underline">GNC</Link>. A discount is not a reason to start one.
              </p>

              {/* ── Keep your resolution ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">How to keep your resolution past January</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                Fitness app Strava has reported that activity tends to drop on the{' '}
                <a href="https://techradar.com/health-fitness/tired-of-your-busy-january-gym-strava-reveals-the-exact-date-itll-be-quiet-again" target="_blank" rel="noopener noreferrer nofollow" className="text-[#5B4FBE] hover:underline">second Tuesday of January</a>
                , often called Quitter&apos;s Day. In 2027 that date is <strong className="text-[#1A1A2E]">12 January</strong>.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  'Fix days and a time, like any appointment.',
                  'Set a small goal, such as three sessions a week.',
                  'Train with a friend.',
                  'Note each session in your phone.',
                  'If you miss a day, continue with the next one.',
                ].map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#5B4FBE] mt-0.5">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 bg-[#F0EEFF] border border-[#5B4FBE]/20 rounded-xl p-4 text-sm text-gray-700">
                <strong className="text-[#5B4FBE]">Money tip:</strong> wait until after 12 January to decide on an annual plan, if your gym allows a short plan first. Ask if the January price will still apply.
              </div>

              {/* ── Save money ── */}
              <h2 className="text-xl font-black text-[#1A1A2E] mt-10 mb-3">How to save money on your fitness start</h2>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  'Ask for a trial session before paying.',
                  'Ask about freeze, transfer and refund rules in writing.',
                  'Check student, corporate and couple rates.',
                ].map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#5B4FBE] mt-0.5">✓</span>
                    <span>{tip}</span>
                  </li>
                ))}
                <li className="flex gap-2">
                  <span className="text-[#5B4FBE] mt-0.5">✓</span>
                  <span>
                    Buy gear during sales, such as our{' '}
                    <Link href="/festival-offers/republicday-sale" className="text-[#5B4FBE] hover:underline">Republic Day sale</Link>
                    {' '}page.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#5B4FBE] mt-0.5">✓</span>
                  <span>Compare the final price after delivery and fees.</span>
                </li>
              </ul>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                Also read{' '}
                <Link href="/blog/how-to-save-money-shopping-online-india" className="text-[#5B4FBE] hover:underline">how to save money shopping online in India</Link>
                {' '}and check current{' '}
                <Link href="/festival-offers/new-year-offers" className="text-[#5B4FBE] hover:underline">New Year offers</Link>.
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
                Pick the plan you can still follow in March, not the one that sounds biggest tonight.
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
                <p className="text-[#4A4A6A] text-sm mt-2 mb-6">More guides on fitness, deals and saving money in India.</p>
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
              {/* Fitness Quick Links */}
              <div className="bg-white rounded-2xl border border-[#E8E8F0] p-5">
                <h3 className="text-sm font-black text-[#1A1A2E] uppercase tracking-wide mb-4">Fitness Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    ['Exercise & Fitness Offers', '/stores/categories/exercise-and-fitness'],
                    ['Puma Coupons', '/stores/puma-coupon-code'],
                    ['ASICS Coupons', '/stores/asics-coupon-code'],
                    ['Adidas Coupons', '/stores/adidas-coupon-code'],
                    ['Nike Coupons', '/stores/nike-coupon-code'],
                    ['Skechers Coupons', '/stores/skechers-coupon-code'],
                    ['MuscleBlaze Coupons', '/stores/muscleblaze-coupon-code'],
                    ['QNT Sport Coupons', '/stores/qntsport-coupon-code'],
                    ['MyProtein Coupons', '/stores/myprotein-coupon-code'],
                    ['GNC Coupons', '/stores/gnc-coupon-code'],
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
                <p className="text-base font-black mb-1">💪 Start Fit, Save Big!</p>
                <p className="text-xs text-purple-200 mb-4">Verified coupons for gyms, gear and supplements updated daily.</p>
                <Link
                  href="/stores/categories/exercise-and-fitness"
                  className="inline-flex items-center gap-1.5 bg-white text-[#5B4FBE] text-xs font-black px-4 py-2 rounded-xl hover:bg-purple-50 transition-colors"
                >
                  See All Fitness Deals →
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
