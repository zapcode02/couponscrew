import type { Metadata } from 'next'
import { Suspense } from 'react'
import PocoStore from './_components/PocoStore'
import { POCO_COUPONS } from './_components/pocoCoupons'

const TITLE = 'POCO Coupon Code: Save Up to 90% on Select Deals | Dec 2026'
const DESCRIPTION = 'Save with a POCO Coupon Code and get up to 90% off select deals or smartphones from ₹12,999. Find the latest POCO Discount Code offers in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/poco-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/poco-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'POCO Coupon Code — CouponsCrew' }],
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

const pocoOffers = POCO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `POCO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/poco-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/poco-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'POCO Coupon Code', item: 'https://www.couponscrew.com/stores/poco-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code#brand',
      name: 'POCO',
      url: 'https://www.poco.net/in/',
      sameAs: ['https://www.poco.net/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there a POCO coupon code I can type at checkout?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Not on Flipkart. POCO's India discounts are applied as Flipkart claimable coupons (a button on the product page) or as automatic bank card discounts at payment. There is no text field to enter a brand-issued promo code on Flipkart.",
          },
        },
        {
          '@type': 'Question',
          name: 'Do POCO phones sell on Amazon India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most POCO models are Flipkart-exclusive in India. A small number of older or accessory-tier models appear on Amazon, but the flagship X and F series launch and sell primarily on Flipkart. Check Flipkart first for any active POCO deal.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I stack a bank offer and an exchange offer on the same POCO purchase?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. On Flipkart, you can combine the sale price, a claimable coupon card, a bank card instant discount, and an exchange bonus in a single order. These are four separate discount layers that all apply before final payment.',
          },
        },
        {
          '@type': 'Question',
          name: 'When does POCO offer the biggest discount on the X series?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The deepest X-series discounts appear during Big Billion Days (September–October) and Republic Day sales (January). Within a sale event, the discount is highest in the first 48 hours before stock in popular variants runs down.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does POCO run any bank-specific offers outside of Flipkart sale events?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Launch-day offers on new POCO models typically include an instant ₹2,000 discount for ICICI, SBI, or HDFC cardholders — available from day one, not just during sales. Check the product listing on Flipkart at launch to confirm which banks are participating.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code#offerlist',
      name: 'POCO Coupon Codes & Offers',
      numberOfItems: pocoOffers.length,
      itemListElement: pocoOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...pocoOffers,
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
        <PocoStore />
      </Suspense>
    </>
  )
}
