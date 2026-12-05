import type { Metadata } from 'next'
import { Suspense } from 'react'
import VaybroxStore from './_components/VaybroxStore'
import { VAYBROX_COUPONS } from './_components/vaybroxCoupons'

const TITLE = 'Vaybrox Coupon Code | Up to 10% OFF + Best Deals on Refurbished Phones'
const DESCRIPTION = 'Save up to 10% with the latest Vaybrox coupon code. Get the best deals on refurbished phones and electronics with verified Vaybrox promo codes.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/vaybrox-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/vaybrox-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Vaybrox Coupon Code — CouponsCrew' }],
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
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((word) => (word === '&' ? word : word.charAt(0).toUpperCase() + word.slice(1))).join(' ')

const vaybroxOffers = VAYBROX_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Vaybrox ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/vaybrox-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/vaybrox-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/vaybrox-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'Vaybrox Coupon Code', item: 'https://www.couponscrew.com/stores/vaybrox-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/vaybrox-coupon-code#brand',
      name: 'Vaybrox',
      url: 'https://www.couponscrew.com/stores/vaybrox-coupon-code',
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.couponscrew.com/stores/vaybrox-coupon-code#faqpage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the best Vaybrox coupon code right now?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As of December 2026, SAVE10 gives 10% off sitewide — that's the best available code right now. Check this page regularly as we update Vaybrox promo codes whenever new offers go live."
          }
        },
        {
          "@type": "Question",
          "name": "How do I apply a Vaybrox coupon code?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Add your chosen products to the cart on the Vaybrox website, proceed to checkout, and enter the coupon code in the promo/discount code field before completing payment. The discount will be applied to your order total."
          }
        },
        {
          "@type": "Question",
          "name": "Does Vaybrox offer free shipping?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Shipping policy details may vary. Check the Vaybrox website for the latest information on delivery charges and free shipping thresholds."
          }
        }
      ]
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/vaybrox-coupon-code#offerlist',
      name: 'Vaybrox Coupon Codes & Offers',
      numberOfItems: vaybroxOffers.length,
      itemListElement: vaybroxOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })),
    },
    ...vaybroxOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}>
        <VaybroxStore />
      </Suspense>
    </>
  )
}
