import type { Metadata } from 'next'
import { Suspense } from 'react'
import IqooStore from './_components/IqooStore'
import { IQOO_COUPONS } from './_components/iqooCoupons'

const TITLE = 'iQOO Coupon Code: Up to ?4,000 Off 5G Gaming Phones | Dec 2026'
const DESCRIPTION = 'Use an iQOO coupon code to save up to ?4,000 on iQOO 13, Neo 9 Pro, and Z9s Pro. Find verified iQOO India bank offers and deals in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/iQOO-logo_nd9fk8.webp', width: 1200, height: 630, alt: 'iQOO Coupon Code — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/iQOO-logo_nd9fk8.webp'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((word) => (word === '&' ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(' ')

const storeOffers = IQOO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `iQOO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
  url: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
}))

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code#webpage',
      url: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', url: 'https://www.couponscrew.com', name: 'CouponsCrew' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'iQOO Coupon Code', item: 'https://www.couponscrew.com/stores/iqoo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Store',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code#store',
      name: 'iQOO',
      url: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
      logo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/iQOO-logo_nd9fk8.webp',
      description: DESCRIPTION,
      makesOffer: storeOffers,
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Suspense fallback={null}>
        <IqooStore />
      </Suspense>
    </>
  )
}
