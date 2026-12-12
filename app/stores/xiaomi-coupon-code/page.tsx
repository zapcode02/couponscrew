import type { Metadata } from 'next'
import { Suspense } from 'react'
import XiaomiStore from './_components/XiaomiStore'
import { XIAOMI_COUPONS } from './_components/xiaomiCoupons'

const TITLE = 'Xiaomi Coupon Code: Up to 45% Off Grooming Kit | Dec 2026'
const DESCRIPTION = 'Save with a Xiaomi Coupon Code on the Grooming Kit at 45% off or the Smart TV F 32 from ₹14,499. Explore verified Xiaomi Discount Code deals in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/xiaomi-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/xiaomi-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Xiaomi Coupon Code — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://www.couponscrew.com/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) =>
  s.toLowerCase().split(' ').map((word) => (word === '&' ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(' ')

const xiaomiOffers = XIAOMI_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Xiaomi ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/xiaomi-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/xiaomi-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/xiaomi-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://www.couponscrew.com/#website',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'Xiaomi Coupon Code', item: 'https://www.couponscrew.com/stores/xiaomi-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/xiaomi-coupon-code#brand',
      name: 'Xiaomi',
      url: 'https://www.mi.com/in/',
      sameAs: ['https://www.mi.com/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/xiaomi-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do Xiaomi coupon codes work on all products?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Coupon code offers are applicable on select products only, available in limited quantities on a first-come-first-served basis. Always check the eligible product list before trying to apply a code.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I combine a Xiaomi coupon with a bank card offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On mi.com, one coupon per order is the rule — but a bank card EMI discount is separate and can be applied alongside a product coupon. On Flipkart and Amazon, exchange bonuses and bank discounts stack with existing sale prices.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the Mi Store app coupon and how do I get one?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Xiaomi Super Saver and similar in-app programs issue coupon codes after completing a game or activity within the Mi Store app. Download the app, watch for game notifications during festive periods, and claim your code immediately — quantities are limited.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are Xiaomi promo codes available for the US market?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Xiaomi USA (us.mi.com) accepts promo codes at checkout. Codes circulate on coupon communities and are updated frequently — the best ones typically appear around product launches and holiday sales.',
          },
        },
        {
          '@type': 'Question',
          name: "What if my Xiaomi coupon code doesn't work?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Check three things: whether the product is in the eligible list, whether the code has expired, and whether you have already used it on a previous order. Codes are case-sensitive, so use the exact format provided.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/xiaomi-coupon-code#offerlist',
      name: 'Xiaomi Coupon Codes & Offers',
      numberOfItems: xiaomiOffers.length,
      itemListElement: xiaomiOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...xiaomiOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Suspense fallback={null}>
        <XiaomiStore />
      </Suspense>
    </>
  )
}
