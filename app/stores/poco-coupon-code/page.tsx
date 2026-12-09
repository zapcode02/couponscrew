import type { Metadata } from 'next'
import { Suspense } from 'react'
import PocoStore from './_components/PocoStore'
import { POCO_COUPONS } from './_components/pocoCoupons'

const TITLE = 'POCO Coupon Code: Up to ₹4,000 Off 5G Phones & Tablets | Dec 2026'
const DESCRIPTION = 'Use a POCO coupon code to save up to ₹4,000 on POCO F6, POCO X6 Pro, POCO M6, and POCO Pad. Find verified POCO bank discounts and exchange offers in Dec 2026.'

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
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/poco-logo_kp1r6i.webp', width: 1200, height: 630, alt: 'POCO Coupon Code — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/poco-logo_kp1r6i.webp'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((word) => (word === '&' ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(' ')

const pocoOffers = POCO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `POCO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
  url: 'https://www.couponscrew.com/stores/poco-coupon-code',
}))

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code#webpage',
      url: 'https://www.couponscrew.com/stores/poco-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', url: 'https://www.couponscrew.com', name: 'CouponsCrew' },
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
      '@type': 'Store',
      '@id': 'https://www.couponscrew.com/stores/poco-coupon-code#store',
      name: 'POCO',
      url: 'https://www.couponscrew.com/stores/poco-coupon-code',
      logo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796564639/poco-logo_kp1r6i.webp',
      description: DESCRIPTION,
      makesOffer: pocoOffers,
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Suspense fallback={null}>
        <PocoStore />
      </Suspense>
    </>
  )
}
