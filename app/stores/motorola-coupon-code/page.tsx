import type { Metadata } from 'next'
import { Suspense } from 'react'
import MotorolaStore from './_components/MotorolaStore'
import { MOTOROLA_COUPONS } from './_components/motorolaCoupons'

const TITLE = 'Motorola Coupon Code: Up to 70% OFF Sitewide | Dec 2026'
const DESCRIPTION = 'Get the latest Motorola Coupon Code and Discount Code to save up to 70% sitewide. Use DESI7 for an extra 7% off. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/motorola-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/motorola-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Motorola Coupon Code — CouponsCrew' }],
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

const motorolaOffers = MOTOROLA_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Motorola ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/motorola-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/motorola-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/motorola-coupon-code',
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
          { '@type': 'ListItem', position: 3, name: 'Motorola Coupon Code', item: 'https://www.couponscrew.com/stores/motorola-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/motorola-coupon-code#brand',
      name: 'Motorola',
      url: 'https://www.motorola.in/',
      sameAs: ['https://www.motorola.in/'],
    },
   {
  "@type": "FAQPage",
  "@id": "https://www.couponscrew.com/stores/motorola-coupon-code#faqpage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there one working Motorola coupon code for every phone?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Motorola coupons are tied to a model, a time window and a redemption route such as support or a partner store, so any \"universal\" Motorola promo code deserves suspicion."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use an exchange bonus and a bank offer together on motorola.in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Motorola's terms on its own site say you can use either the exchange offer or the bank offer, not both. Check Flipkart's checkout separately."
      }
    },
    {
      "@type": "Question",
      "name": "Do I get a coupon from Motorola support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sometimes. In early 2026 the Signature phone's Moto Watch coupon was issued only after a WhatsApp request with the invoice and IMEI."
      }
    },
    {
      "@type": "Question",
      "name": "When are Motorola phones cheapest?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Flipkart's Republic Day, Freedom Sale and Big Billion Days have carried the deepest Motorola cuts in the data above. Prices move, so check the live listing."
      }
    },
    {
      "@type": "Question",
      "name": "Does Jio give Motorola buyers coupons?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For some models yes. The terms of the Moto g67 offer say the phone must be bought on or after November 6, 2025 and activated on Jio."
      }
    }
  ]
},
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/motorola-coupon-code#offerlist',
      name: 'Motorola Coupon Codes & Offers',
      numberOfItems: motorolaOffers.length,
      itemListElement: motorolaOffers.map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
      })),
    },
    ...motorolaOffers,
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
        <MotorolaStore />
      </Suspense>
    </>
  )
}
