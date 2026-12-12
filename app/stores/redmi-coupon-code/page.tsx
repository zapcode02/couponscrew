import type { Metadata } from 'next'
import { Suspense } from 'react'
import RedmiStore from './_components/RedmiStore'
import { REDMI_COUPONS } from './_components/redmiCoupons'

const TITLE = 'Redmi Coupon Code: Up to 47% Off Smart Devices | Dec 2026'
const DESCRIPTION = 'Grab a Redmi Coupon Code to save up to 47% on Redmi Watch 5 Lite and 43% on Redmi Watch Move. Find the latest Redmi Discount Code deals in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/redmi-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/redmi-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Redmi Coupon Code — CouponsCrew' }],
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

const redmiOffers = REDMI_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Redmi ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/redmi-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/redmi-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/redmi-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'Redmi Coupon Code', item: 'https://www.couponscrew.com/stores/redmi-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/redmi-coupon-code#brand',
      name: 'Redmi',
      url: 'https://www.mi.com/in/redmi',
      sameAs: ['https://www.mi.com/in/redmi'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/redmi-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do Redmi coupon codes work on Flipkart or Amazon?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most Redmi codes issued through mi.com are exclusive to mi.com and the Mi Store app. Flipkart and Amazon run their own pre-applied discounts on Redmi products — no separate code is needed there, but the savings are already built into the sale price.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use more than one Redmi coupon code on a single order?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Only one coupon can be applied per order on mi.com. If you have multiple coupons, use each one on a separate order.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get a Redmi coupon code from the Mi Store app?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Watch for in-app game notifications during Redmi phone launches and festive periods. Games like "Note Mode On" (for the Redmi Note 15 launch) and "Scratch & Win" issue real codes valid for 7–30 days after the event.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are Redmi coupon codes case-sensitive?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Enter codes exactly as listed — uppercase letters, no spaces. A single character wrong and the code will not apply.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the minimum order value for Redmi coupon codes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It varies by code. Entry-level codes like SALE100 require a minimum cart of ₹1,499, while higher-value codes like SHOP2500 require a minimum of ₹49,999.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/redmi-coupon-code#offerlist',
      name: 'Redmi Coupon Codes & Offers',
      numberOfItems: redmiOffers.length,
      itemListElement: redmiOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...redmiOffers,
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
        <RedmiStore />
      </Suspense>
    </>
  )
}
