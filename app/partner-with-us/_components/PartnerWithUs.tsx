'use client';

import Link from 'next/link';
import Navbar from '../../../src/components/Navbar';
import Footer from '../../../src/components/Footer';
import {
  ArrowRight, Mail, Handshake,ShoppingBag, Store, ShieldCheck, LayoutGrid, SearchCheck,
TicketPercent, Sparkles, CalendarHeart, Megaphone, PenTool,
ShoppingCart, PackageCheck, Plane, Laptop, Tv, Network,ChevronDown,
Send, MessageSquare, FileCheck2, Rocket, ClipboardList, CheckCircle2,

} from 'lucide-react';

const benefits = [
  {
    icon: '👥',
    bg: '#EEF0FF',
    title: 'Reach Millions',
    desc: 'Connect with a large community of shoppers.',
  },
  {
    icon: '📈',
    bg: '#FFF6E8',
    title: 'Boost Your Growth',
    desc: 'Grow your brand and business effortlessly.',
  },
  {
    icon: '🤝',
    bg: '#E8F9F0',
    title: 'Trusted Platform',
    desc: 'Partner with a reliable and transparent platform.',
  },
  {
    icon: '🎁',
    bg: '#F3EEFF',
    title: 'Exclusive Benefits',
    desc: 'Get special opportunities and rewards.',
  },
];

const opportunities = [
  {
    icon: '🏪',
    bg: '#FFF6E8',
    title: 'Brands & Merchants',
    desc: 'Showcase your products and offers to a wider audience.',
    cta: 'Partner with Us',
    href: '/contact',
  },
  {
    icon: '📣',
    bg: '#F3EEFF',
    title: 'Affiliates',
    desc: 'Earn commissions by promoting our deals.',
    cta: 'Join as Affiliate',
    href: '/contact',
  },
  {
    icon: '🤲',
    bg: '#E8F9F0',
    title: 'Business Partners',
    desc: 'Collaborate with us for mutual growth and success.',
    cta: 'Get in Touch',
    href: '/contact',
  },
];

export default function PartnerWithUs() {
  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-br from-[#1A1A2E] via-[#2D2570] to-[#5B4FBE] min-h-[460px] flex items-center justify-center relative overflow-hidden py-16 md:py-24">
  {/* Decorative Elements */}
  <div className="absolute -top-24 -right-24 w-72 h-72 md:w-96 md:h-96 rounded-full bg-white opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-24 -left-24 w-64 h-64 md:w-80 md:h-80 rounded-full bg-[#FF5722] opacity-15 pointer-events-none"></div>

  {/* Dot Grid (top-right like reference) */}
  <div className="hidden sm:grid absolute top-10 right-[22%] grid-cols-5 gap-2.5 pointer-events-none">
    {Array.from({ length: 25 }).map((_, idx) => (
      <div key={idx} className="w-1 h-1 bg-white opacity-20 rounded-full"></div>
    ))}
  </div>

  {/* Subtle Floating Accent Dot */}
  <div className="absolute top-1/4 left-[25%] w-4 h-4 rounded-full bg-[#FF5722] opacity-25 pointer-events-none"></div>
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

  <div className="max-w-4xl mx-auto px-5 sm:px-6 w-full text-center relative z-10 space-y-6">
    {/* Centered Heading */}
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white">
      Partner with{" "}
      <span className="text-[#FF5722]">CouponsCrew</span>
    </h1>

    {/* Centered Subtitle */}
    <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
      Put your offers where shoppers look before they pay. CouponsCrew helps people in India find coupons and deals, and we work with brands that want to reach them.
    </p>

    {/* Centered CTA Button */}
    <div className="flex justify-center pt-3">
      <Link
        href="/contact"
        className="bg-[#FF5722] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-orange-500 transition inline-flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 w-full sm:w-auto"
      >
        <span>Become a partner</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </Link>
    </div>
  </div>
</section>

      <section className="bg-[#F6F5FB] py-16 md:py-24 relative overflow-hidden">
  {/* Subtle Background Accents */}
  <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5B4FBE] opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#FF5722] opacity-5 pointer-events-none"></div>

  <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
    {/* Section Heading */}
    <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A2E] leading-tight">
        Why partner with us
      </h2>
      <div className="w-20 h-1.5 bg-gradient-to-r from-[#FF5722] to-[#FFD700] rounded-full mx-auto mt-4"></div>
    </div>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {[
        {
          icon: ShoppingBag,
          title: "Reach shoppers who are ready to buy",
          description:
            "People visit coupon pages when they are close to placing an order. A listing on CouponsCrew puts your brand in front of them at that point.",
          accent: "from-[#FF5722] to-[#FF8A65]",
        },
        {
          icon: Store,
          title: "A dedicated page for your brand",
          description:
            "Your store page brings together your coupons, deals, usage steps and common questions, so shoppers can understand an offer before they use it.",
          accent: "from-[#5B4FBE] to-[#2D2570]",
        },
        {
          icon: ShieldCheck,
          title: "Clear and honest offer listings",
          description:
            "We show the conditions attached to an offer along with the discount. This helps set the right expectation before a shopper reaches your checkout.",
          accent: "from-[#22C55E] to-[#16A34A]",
        },
        {
          icon: LayoutGrid,
          title: "Visibility across the site",
          description:
            "Depending on the campaign, your offers can appear on category pages, festival sale pages and blog content.",
          accent: "from-[#FFD700] to-[#FF5722]",
        },
        {
          icon: SearchCheck,
          title: "Search-friendly content",
          description:
            "We write store and category content for people first, structured so that search engines and AI answer tools can read it easily.",
          accent: "from-[#2D2570] to-[#5B4FBE]",
        },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className={`group bg-white rounded-3xl p-7 md:p-8 border border-[#2D2570]/10 shadow-sm hover:shadow-xl hover:border-[#5B4FBE]/30 transition-all duration-300 flex flex-col ${
              idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div
              className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center shadow-md mb-6 group-hover:scale-105 transition-transform duration-300`}
            >
              <Icon className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-snug">
              {item.title}
            </h3>

            <p className="text-[#1A1A2E]/70 text-sm sm:text-base leading-relaxed">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>

<section className="bg-white py-16 md:py-24 relative overflow-hidden">
  {/* Subtle Decorative Dots */}
  <div className="hidden md:grid absolute top-12 right-12 grid-cols-5 gap-3 pointer-events-none">
    {Array.from({ length: 20 }).map((_, idx) => (
      <div key={idx} className="w-1.5 h-1.5 bg-[#5B4FBE] opacity-15 rounded-full"></div>
    ))}
  </div>

  <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
    {/* Section Heading */}
    <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A2E] leading-tight">
        Ways to work together
      </h2>
      <div className="w-20 h-1.5 bg-gradient-to-r from-[#5B4FBE] to-[#FF5722] rounded-full mx-auto mt-4"></div>
    </div>

    {/* 6-Card Grid (3x2 on desktop, 2x3 on tablet, 1x6 on mobile) */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {[
        {
          icon: TicketPercent,
          title: "Coupon and deal listings",
          description:
            "Share your running coupons and offers, and we list them on your store page with their terms.",
          iconBg: "bg-[#5B4FBE]/10 text-[#5B4FBE] border-[#5B4FBE]/20",
        },
        {
          icon: Handshake,
          title: "Affiliate partnership",
          description:
            "Work with us on a performance-based model, directly or through your affiliate network.",
          iconBg: "bg-[#FF5722]/10 text-[#FF5722] border-[#FF5722]/20",
        },
        {
          icon: Sparkles,
          title: "Exclusive codes",
          description:
            "Offer a code made for CouponsCrew shoppers and give them a reason to choose your brand.",
          iconBg: "bg-[#FFD700]/15 text-[#D97706] border-[#FFD700]/30",
        },
        {
          icon: CalendarHeart,
          title: "Festive and sale campaigns",
          description:
            "Plan offers around sale events and festive seasons, with placement on the related pages.",
          iconBg: "bg-[#2D2570]/10 text-[#2D2570] border-[#2D2570]/20",
        },
        {
          icon: Megaphone,
          title: "Sponsored placements and advertising",
          description:
            "Feature your brand in selected spots on the site. Paid placements are marked so that shoppers can tell them apart.",
          iconBg: "bg-[#FF5722]/10 text-[#FF5722] border-[#FF5722]/20",
        },
        {
          icon: PenTool,
          title: "Content collaborations",
          description:
            "Work with us on buying guides, gift ideas or launch stories that are useful to readers.",
          iconBg: "bg-[#22C55E]/10 text-[#16A34A] border-[#22C55E]/20",
        },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="group bg-[#F6F5FB]/60 hover:bg-white rounded-3xl p-7 md:p-8 border border-[#2D2570]/10 hover:border-[#5B4FBE]/35 hover:shadow-xl transition-all duration-300 flex flex-col relative overflow-hidden"
          >
            {/* Top hover accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2D2570] via-[#5B4FBE] to-[#FF5722] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="flex items-center justify-between mb-6">
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.iconBg} group-hover:scale-105 transition-transform duration-300`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-3xl font-bold text-[#2D2570]/10 group-hover:text-[#FF5722]/20 transition-colors select-none">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-snug">
              {item.title}
            </h3>

            <p className="text-[#1A1A2E]/70 text-sm sm:text-base leading-relaxed">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>

<section className="bg-[#F6F5FB] py-16 md:py-24 relative overflow-hidden">
  {/* Subtle Background Accents */}
  <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#2D2570] opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FF5722] opacity-5 pointer-events-none"></div>

  <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Column: Heading + List + Closing Note */}
      <div className="lg:col-span-7 space-y-6">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A2E] leading-tight">
            Who can partner with us
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#FF5722] to-[#FFD700] rounded-full mt-4"></div>
        </div>

        <p className="text-[#1A1A2E]/80 text-base sm:text-lg font-medium">
          We welcome enquiries from:
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            { icon: ShoppingCart, text: "Online stores and marketplaces" },
            { icon: PackageCheck, text: "Direct-to-consumer brands" },
            { icon: Plane, text: "Food, grocery and travel platforms" },
            { icon: Laptop, text: "Education, software and web hosting services" },
            { icon: Tv, text: "Entertainment and subscription services" },
            { icon: Network, text: "Affiliate networks and marketing agencies" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <li
                key={idx}
                className="bg-white rounded-2xl p-4 border border-[#2D2570]/10 shadow-xs flex items-start gap-3.5 hover:border-[#5B4FBE]/35 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-[#5B4FBE]/10 border border-[#5B4FBE]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4.5 h-4.5 text-[#2D2570]" />
                </div>
                <span className="text-[#1A1A2E] text-sm sm:text-base font-medium leading-snug">
                  {item.text}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="bg-white/90 rounded-2xl p-5 border-l-4 border-[#FF5722] shadow-xs">
          <p className="text-[#1A1A2E]/80 text-sm sm:text-base leading-relaxed">
            Do you run a different kind of business? Write to us and tell us what you have in mind.
          </p>
        </div>
      </div>

      {/* Right Column: Image */}
      <div className="lg:col-span-5">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1A1A2E] via-[#2D2570] to-[#5B4FBE] p-3 sm:p-4 shadow-2xl border border-[#2D2570]/15">
          <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[4/5] w-full rounded-2xl overflow-hidden bg-white/10">
            <img
              src="/partner-with-us.webp"
              alt="Brand collaboration and marketing team meeting in office"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/50 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Decorative corner glow */}
          <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-[#FF5722]/30 blur-xl pointer-events-none"></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="bg-white py-16 md:py-24 relative overflow-hidden">
  {/* Subtle Background Accents */}
  <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#5B4FBE] opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#FF5722] opacity-5 pointer-events-none"></div>

  <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
    {/* Part 1: How it works */}
    <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A2E] leading-tight">
        How it works
      </h2>
      <div className="w-20 h-1.5 bg-gradient-to-r from-[#FF5722] to-[#FFD700] rounded-full mx-auto mt-4"></div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7 relative">
      {/* Connector line for desktop */}
      <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#2D2570]/15 via-[#5B4FBE]/30 to-[#FF5722]/30 pointer-events-none"></div>

      {[
        {
          step: "01",
          icon: Send,
          title: "Send your enquiry",
          description:
            'Fill in the contact form and choose "Brand Partnership" or "Advertise With Us".',
          color: "from-[#2D2570] to-[#5B4FBE]",
        },
        {
          step: "02",
          icon: MessageSquare,
          title: "Discuss your goals",
          description:
            "Our team gets in touch to understand your brand, your offers and the kind of campaign you want.",
          color: "from-[#5B4FBE] to-[#7C6FE0]",
        },
        {
          step: "03",
          icon: FileCheck2,
          title: "Agree on the details",
          description:
            "We decide the placement, commercial model, terms and timelines together.",
          color: "from-[#FF5722] to-[#FF8A65]",
        },
        {
          step: "04",
          icon: Rocket,
          title: "Go live",
          description:
            "Your offers are published on CouponsCrew. Tell us whenever something changes or expires, so the listing stays accurate.",
          color: "from-[#22C55E] to-[#16A34A]",
        },
      ].map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="group bg-[#F6F5FB]/70 hover:bg-white rounded-3xl p-6 sm:p-7 border border-[#2D2570]/10 hover:border-[#5B4FBE]/35 hover:shadow-xl transition-all duration-300 relative z-10 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}
              >
                <Icon className="w-5.5 h-5.5 text-white" />
              </div>
              <span className="text-sm font-bold tracking-wider text-[#2D2570]/40 bg-white px-3 py-1 rounded-full border border-[#2D2570]/10">
                {item.step}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[#1A1A2E] mb-2.5 leading-snug">
              {item.title}
            </h3>

            <p className="text-[#1A1A2E]/70 text-sm sm:text-base leading-relaxed">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>

    {/* Part 2: What we need from you */}
    <div className="mt-16 md:mt-20 bg-gradient-to-br from-[#1A1A2E] via-[#2D2570] to-[#5B4FBE] rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5 pointer-events-none"></div>
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#FF5722] opacity-15 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        <div className="lg:col-span-5 text-center lg:text-left">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto lg:mx-0 mb-5">
            <ClipboardList className="w-6 h-6 text-[#FFD700]" />
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
            What we need from you
          </h3>
          <div className="w-16 h-1.5 bg-gradient-to-r from-[#FFD700] to-[#FF5722] rounded-full mt-4 mx-auto lg:mx-0"></div>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[
              "Brand name and website",
              "Contact person and work email",
              "Current coupons or offers, with their terms and validity",
              "Logo and brand guidelines",
              "Affiliate network details, if you use one",
            ].map((point, idx) => (
              <li
                key={idx}
                className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 flex items-start gap-3 ${
                  idx === 4 ? "sm:col-span-2" : ""
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                <span className="text-white/90 text-sm sm:text-base leading-snug">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="bg-[#F6F5FB] py-16 md:py-24 relative overflow-hidden">
  {/* Subtle Background Accents */}
  <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#5B4FBE] opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#FF5722] opacity-5 pointer-events-none"></div>

  <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10">
    {/* Section Heading */}
    <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A2E] leading-tight">
        Frequently asked questions
      </h2>
      <div className="w-20 h-1.5 bg-gradient-to-r from-[#FF5722] to-[#FFD700] rounded-full mx-auto mt-4"></div>
    </div>

    {/* Accordion List */}
    <div className="space-y-4">
      {[
        {
          question: "How can my brand partner with CouponsCrew?",
          answer:
            'Send us an enquiry through the contact form with "Brand Partnership" selected, or email couponscrew@gmail.com with your brand details.',
        },
        {
          question: "What kind of partnerships do you offer?",
          answer:
            "We discuss coupon listings, affiliate tie-ups, exclusive codes, sale campaigns, sponsored placements and content collaborations.",
        },
        {
          question: "Is there a fee to list our brand?",
          answer:
            "It depends on the type of partnership. Our team explains the commercial terms before anything goes live.",
        },
        {
          question: "Can we share an exclusive coupon code?",
          answer:
            "Yes. Send us the code with its conditions and validity, and we will discuss how to feature it.",
        },
        {
          question: "Do you work with affiliate networks?",
          answer:
            "Yes. Tell us which network you use when you write to us.",
        },
        {
          question: "How do we update or remove an offer?",
          answer:
            "Email our team with the offer details and the change you need.",
        },
        {
          question: "Can a small or new brand apply?",
          answer:
            "Yes. Brands of any size can send an enquiry. We review each one based on how relevant the offers are to our shoppers.",
        },
        {
          question: "Who do we contact for press or brand asset requests?",
          answer:
            "Write to couponscrew@gmail.com. Logos and brand guidelines are also available on our branding page.",
        },
      ].map((faq, idx) => (
        <details
          key={idx}
          open={idx === 0}
          className="group bg-white rounded-2xl border border-[#2D2570]/10 open:border-[#5B4FBE]/35 shadow-xs open:shadow-lg transition-all duration-300 overflow-hidden"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-7 py-5 text-left select-none [&::-webkit-details-marker]:hidden">
            <span className="text-base sm:text-lg font-bold text-[#1A1A2E] group-open:text-[#2D2570] transition-colors leading-snug">
              {faq.question}
            </span>
            <span className="w-8 h-8 rounded-full bg-[#5B4FBE]/10 group-open:bg-[#FF5722] text-[#2D2570] group-open:text-white flex items-center justify-center shrink-0 transition-all duration-300">
              <ChevronDown className="w-4.5 h-4.5 transition-transform duration-300 group-open:rotate-180" />
            </span>
          </summary>

          <div className="px-5 sm:px-7 pb-5 pt-1 text-[#1A1A2E]/75 text-sm sm:text-base leading-relaxed border-t border-[#2D2570]/5">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  </div>
</section>

<section className="bg-gradient-to-br from-[#1A1A2E] via-[#2D2570] to-[#5B4FBE] py-16 md:py-24 relative overflow-hidden">
  {/* Decorative Elements */}
  <div className="absolute -top-24 -right-24 w-72 h-72 md:w-96 md:h-96 rounded-full bg-white opacity-5 pointer-events-none"></div>
  <div className="absolute -bottom-20 -left-20 w-64 h-64 md:w-80 md:h-80 rounded-full bg-[#FF5722] opacity-15 pointer-events-none"></div>

  <div className="hidden sm:grid absolute bottom-10 right-12 grid-cols-5 gap-3 pointer-events-none">
    {Array.from({ length: 15 }).map((_, idx) => (
      <div key={idx} className="w-1 h-1 bg-white opacity-20 rounded-full"></div>
    ))}
  </div>

  <div className="absolute top-1/3 left-1/4 w-3 h-3 rounded-full bg-[#FFD700] animate-pulse opacity-60 pointer-events-none"></div>
  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

  <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10 text-center">
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 sm:p-12 md:p-14 shadow-2xl space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto">
        <Handshake className="w-7 h-7 text-[#FFD700]" />
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
        Let&apos;s work{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FF5722]">
          together
        </span>
      </h2>

      <p className="text-white/75 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
        Tell us about your brand and the offers you want shoppers to see.
      </p>

      <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-center pt-3">
        <Link
          href="/contact"
          className="bg-[#FF5722] text-white px-7 py-3.5 rounded-full font-semibold hover:bg-orange-500 transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 w-full sm:w-auto"
        >
          <span>Send a partnership enquiry</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>

        <a
          href="mailto:couponscrew@gmail.com"
          className="bg-white/10 backdrop-blur-sm border border-white/25 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-white/20 transition flex items-center justify-center gap-2 w-full sm:w-auto break-all sm:break-normal"
        >
          <Mail className="w-4 h-4 text-amber-400 shrink-0" />
          <span>couponscrew@gmail.com</span>
        </a>
      </div>
    </div>
  </div>
</section>


      <Footer />
    </>
  );
}
