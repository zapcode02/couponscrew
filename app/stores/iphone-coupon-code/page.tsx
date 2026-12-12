import type { Metadata } from 'next'
import { Suspense } from 'react'
import IphoneStore from './_components/IphoneStore'
import { IPHONE_COUPONS } from './_components/iphoneCoupons'

const TITLE = 'iPhone Coupon Code: iPhone Duo From ₹2,99,900 | Dec 2026'
const DESCRIPTION = 'Explore the latest iPhone Coupon Code offers with iPhone Duo from ₹2,99,900 and iPhone 18 Pro from ₹1,64,900. Find verified iPhone Discount Code deals in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/iphone-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/iphone-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'iPhone Coupon Code — CouponsCrew' }],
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

const iphoneOffers = IPHONE_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `iPhone ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/iphone-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/iphone-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/iphone-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'iPhone Coupon Code', item: 'https://www.couponscrew.com/stores/iphone-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/iphone-coupon-code#brand',
      name: 'Apple',
      url: 'https://www.apple.com/in/',
      sameAs: ['https://www.apple.com/in/'],
    },
    
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/iphone-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Does Apple give coupon codes for iPhone directly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Apple maintains a stable pricing approach, and large-scale discounts or general markdown coupon codes are not usually offered on Apple.com. Real iPhone promo codes come from authorized retailers — Flipkart, Amazon, Croma, and eBay — not from Apple's own site.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can I stack an iPhone coupon code with a bank offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, on most Indian platforms you can. Croma, Flipkart, and Amazon all allow a site coupon discount plus an eligible bank card instant discount in the same transaction. Exchange value is added on top of that — giving you three layers of saving at checkout.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are refurbished iPhone promo codes safe to use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, if you are buying from certified sources. eBay Refurbished (US) includes a one-year Allstate warranty and 30-day free returns on certified iPhone listings. In India, Cashify and Apple-certified refurbishers offer similar buyer protection.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why is iPhone cheaper in the US than in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "India's 18% GST and approximately 20% import duty push Apple prices 25–40% above US MSRP. Even after using the best Indian coupon codes, a US purchase (with applicable state tax) is often still cheaper — though international warranty coverage has restrictions.",
          },
        },
        {
          '@type': 'Question',
          name: 'What should I check before applying an iPhone promo code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Check: minimum cart value, eligible models (not all codes work on the latest Pro models), expiry date, and whether your bank card qualifies for the instant discount on the same order.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/iphone-coupon-code#offerlist',
      name: 'iPhone Coupon Codes & Offers',
      numberOfItems: iphoneOffers.length,
      itemListElement: iphoneOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...iphoneOffers,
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
        <IphoneStore />
      </Suspense>
    </>
  )
}
