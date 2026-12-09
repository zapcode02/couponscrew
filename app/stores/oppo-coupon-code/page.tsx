import type { Metadata } from 'next'
import { Suspense } from 'react'
import OppoStore from './_components/OppoStore'
import { OPPO_COUPONS } from './_components/oppoCoupons'

const TITLE = 'OPPO Coupon Code: Up to ?5,000 Off Reno & Enco Deals | Dec 2026'
const DESCRIPTION = 'Use an OPPO coupon code to save up to ?5,000 on OPPO Reno, F series phones, and Enco Buds. Find verified OPPO India offers in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/oppo-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/oppo-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/OPPO-logo_fz2s0q.webp', width: 1200, height: 630, alt: 'OPPO Coupon Code — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/OPPO-logo_fz2s0q.webp'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((word) => (word === '&' ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(' ')

const storeOffers = OPPO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `OPPO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
  url: 'https://www.couponscrew.com/stores/oppo-coupon-code',
}))

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code#webpage',
      url: 'https://www.couponscrew.com/stores/oppo-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', url: 'https://www.couponscrew.com', name: 'CouponsCrew' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'OPPO Coupon Code', item: 'https://www.couponscrew.com/stores/oppo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Store',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code#store',
      name: 'OPPO',
      url: 'https://www.couponscrew.com/stores/oppo-coupon-code',
      logo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1796747979/OPPO-logo_fz2s0q.webp',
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
        <OppoStore />
      </Suspense>
    </>
  )
}
