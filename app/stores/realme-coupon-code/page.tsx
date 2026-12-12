import type { Metadata } from 'next'
import { Suspense } from 'react'
import RealmeStore from './_components/RealmeStore'
import { REALME_COUPONS } from './_components/realmeCoupons'

const TITLE = 'realme Coupon Code: Save Up to ₹20,000 on Smartphones | Dec 2026'
const DESCRIPTION = 'Unlock a realme Coupon Code to save up to ₹20,000 on select smartphones, plus extra bank offers. Find the latest realme Discount Code deals in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/realme-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/realme-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Realme Coupon Code — CouponsCrew' }],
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

const realmeOffers = REALME_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Realme ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/realme-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/realme-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/realme-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'Realme Coupon Code', item: 'https://www.couponscrew.com/stores/realme-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/realme-coupon-code#brand',
      name: 'Realme',
      url: 'https://www.realme.com/in/',
      sameAs: ['https://www.realme.com/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/realme-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there a single working Realme coupon code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Realme issues codes per campaign with expiry dates and minimum order values, so any "permanent" code on a coupon page should make you suspicious. Check realme.com\'s offers pages before you buy.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do Realme coupon codes work on Flipkart and Amazon?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Codes redeemed through "My Coupons" are for realme.com. Flipkart and Amazon run their own coupon buttons, bank offers and sale prices on Realme phones.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use a coupon with a bank offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Often yes on realme.com and the marketplaces, but a few bank terms (ICICI's promo code, for example) forbid combining. The offer terms on each page decide.",
          },
        },
        {
          '@type': 'Question',
          name: 'Does Realme have a student discount in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes. Realme's Student Discount Program needs identity verification in the Realme app, and some launches add benefits such as a year of screen damage protection for verified students.",
          },
        },
        {
          '@type': 'Question',
          name: 'Why did my bank offer not apply?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The usual causes are cash on delivery, the wrong card type, a card that already used the offer, or a model that is not on the eligible list.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/realme-coupon-code#offerlist',
      name: 'Realme Coupon Codes & Offers',
      numberOfItems: realmeOffers.length,
      itemListElement: realmeOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...realmeOffers,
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
        <RealmeStore />
      </Suspense>
    </>
  )
}
