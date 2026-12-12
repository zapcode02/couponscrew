import type { Metadata } from 'next'
import { Suspense } from 'react'
import VivoStore from './_components/VivoStore'
import { VIVO_COUPONS } from './_components/vivoCoupons'

const TITLE = 'vivo Coupon Code: Save Up to 90% on Select Deals | Dec 2026'
const DESCRIPTION = 'Get a vivo Coupon Code to save up to 90% on select deals and 54% on the vivo WATCH GT 2. Discover the latest vivo Discount Code offers in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/vivo-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/vivo-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Vivo Coupon Code — CouponsCrew' }],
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

const vivoOffers = VIVO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Vivo ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/vivo-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/vivo-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/vivo-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'Vivo Coupon Code', item: 'https://www.couponscrew.com/stores/vivo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/vivo-coupon-code#brand',
      name: 'Vivo',
      url: 'https://www.vivo.com/in/',
      sameAs: ['https://www.vivo.com/in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/vivo-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there one working vivo coupon code for all phones?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Vivo coupons are tied to a model, a sale or a program such as the student offer, so any "universal" code on a coupon page should be treated with suspicion.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use a vivo promo code on Flipkart or Amazon?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Vivo's own coupons are for the Vivo India E-Store. Flipkart and Amazon give discounts through sale prices, claimable coupons and bank offers.",
          },
        },
        {
          '@type': 'Question',
          name: 'What happens if the price drops after I buy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On the Vivo E-Store you get the difference back as a coupon if the drop happens within 15 days. The coupon is valid for 3 months on your next purchase.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get a vivo student discount?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Verify your student status through Rocket ID on the E-Store, claim the coupon and apply it at checkout. Check that your model is included in the current offer.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the exchange bonus show in the quote?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "No. Vivo's exchange terms say the extra bonus is not included in the final quote shown on the widget.",
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/vivo-coupon-code#offerlist',
      name: 'Vivo Coupon Codes & Offers',
      numberOfItems: vivoOffers.length,
      itemListElement: vivoOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...vivoOffers,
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
        <VivoStore />
      </Suspense>
    </>
  )
}
