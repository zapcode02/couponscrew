import type { Metadata } from 'next'
import { Suspense } from 'react'
import IqooStore from './_components/IqooStore'
import { IQOO_COUPONS } from './_components/iqooCoupons'

const TITLE = 'iQOO Coupon Code: 41% Off Z11 Lite 5G + 34% Off Z10 Lite | Dec 2026'
const DESCRIPTION = 'Save with an iQOO Coupon Code and iQOO Discount Code. Get 41% off Z11 Lite 44W 5G and 34% off Z10 Lite 5G. Verified Dec 2026 offers.'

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
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'iQOO Coupon Code — CouponsCrew' }],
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

const iqooOffers = IQOO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `iQOO ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/iqoo-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/iqoo-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'iQOO Coupon Code', item: 'https://www.couponscrew.com/stores/iqoo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code#brand',
      name: 'iQOO',
      url: 'https://www.iqoo.com/in/',
      sameAs: ['https://www.iqoo.com/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there a working iQOO coupon code for every phone?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. iQOO coupons are tied to a model, a sale or a programme such as the student offer, so treat any "universal" iQOO promo code with suspicion.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I type a coupon code on Amazon for iQOO?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Usually not. On Amazon you claim the coupon on the product page, and the discount shows in your cart.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is iQOO the same as vivo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'iQOO is a vivo-owned brand. It has its own e-store, its own models and its own offers, so check the iQOO offer page and not the vivo one before you rely on a coupon.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I stack a coupon, a bank offer and an exchange?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On Amazon and the iQOO e-store these have been combined in the sales listed above. Check the checkout summary to see which ones apply to your cart.',
          },
        },
        {
          '@type': 'Question',
          name: 'When is the cheapest time to buy an iQOO phone?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The deepest cuts in 2026 came during the Amazon festival sale in October, the Diwali offers and Flagship Days. Prices move, so check the live listing.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/iqoo-coupon-code#offerlist',
      name: 'iQOO Coupon Codes & Offers',
      numberOfItems: iqooOffers.length,
      itemListElement: iqooOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...iqooOffers,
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
        <IqooStore />
      </Suspense>
    </>
  )
}
