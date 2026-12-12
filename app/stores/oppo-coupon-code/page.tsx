import type { Metadata } from 'next'
import { Suspense } from 'react'
import OppoStore from './_components/OppoStore'
import { OPPO_COUPONS } from './_components/oppoCoupons'

const TITLE = 'OPPO Coupon Code: 45% Off Audio + 16% Off Find X10 Pro Max | Dec 2026'
const DESCRIPTION = 'Save more with an OPPO Coupon Code and OPPO Discount Code. Get up to 45% off audio products and 16% off Find X10 Pro Max. Verified Dec 2026 deals.'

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
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'OPPO Coupon Code — CouponsCrew' }],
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

const oppoOffers = OPPO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `OPPO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/oppo-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/oppo-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'OPPO Coupon Code', item: 'https://www.couponscrew.com/stores/oppo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code#brand',
      name: 'OPPO',
      url: 'https://www.oppo.com/in/',
      sameAs: ['https://www.oppo.com/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there one working OPPO coupon code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. OPPO issues coupons per campaign, model series and validity window, so treat any "permanent" OPPO promo code with suspicion.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I stack an OPPO coupon with a bank offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Sometimes. OPPO's terms for points-redeemed coupons say they cannot be combined with other store coupons or promotions unless stated, so check the campaign terms before paying.",
          },
        },
        {
          '@type': 'Question',
          name: 'Do OPPO store coupons work on Flipkart or Amazon?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'They are issued to OPPO Store accounts, so they apply on the OPPO India Store. Flipkart and Amazon run their own bank offers and sale prices on OPPO phones.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does OPPO have a student discount?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. The F33 Series 5G student offer gave ₹1,000 off after student email verification, one coupon per account. Check the offer page for your model.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where do I see my OPPO coupons?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In the Coupons section of your OPPO Store account, on the website or in the app.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/oppo-coupon-code#offerlist',
      name: 'OPPO Coupon Codes & Offers',
      numberOfItems: oppoOffers.length,
      itemListElement: oppoOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...oppoOffers,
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
        <OppoStore />
      </Suspense>
    </>
  )
}
