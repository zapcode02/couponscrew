import type { Metadata } from 'next'
import { Suspense } from 'react'
import QntSportStore from './_components/QntSportStore'
import { QNT_SPORT_COUPONS } from './_components/qntSportCoupons'

const TITLE = 'QNT Sport Coupon Code: Get 29.08% Off + Extra 7% Off | Dec 2026'
const DESCRIPTION = 'Save 29.08% with a QNT Sport Coupon Code on Nitrapure Whey Protein, then use Crew7 for an extra 7% off. Verified QNT Sport Discount Code | Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/qntsport-coupon-code',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.couponscrew.com/stores/qntsport-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'QNT Sport Coupon Code — CouponsCrew' }],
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

const qntSportOffers = QNT_SPORT_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `QNT Sport ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/qntsport-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/qntsport-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/qntsport-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'QNT Sport Coupon Code', item: 'https://www.couponscrew.com/stores/qntsport-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/qntsport-coupon-code#brand',
      name: 'QNT Sport',
      url: 'https://www.qntsport.in/',
      sameAs: ['https://www.qntsport.in/'],
    },
    {
  "@type": "FAQPage",
  "@id": "https://www.couponscrew.com/stores/qntsport-coupon-code#faqpage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the QNT Sport coupon code on this page?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is Crew7, which gives 7% off every product on QNT's online store through CouponsCrew."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use Crew7 on Flipkart or HealthKart?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Crew7 is for QNT's own checkout. Marketplaces have their own prices and offers, so compare the final price there."
      }
    },
    {
      "@type": "Question",
      "name": "Does QNT sell in India officially?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. HealthKart lists QNT Sport India Private Limited as the seller, and QNT also has its own India store."
      }
    },
    {
      "@type": "Question",
      "name": "Why does a QNT code from another site fail?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Codes are often tied to a specific store, a creator or a time window. The Belgian and India stores appear as separate listings on coupon trackers, so a code from one list may not work on the other."
      }
    },
    {
      "@type": "Question",
      "name": "Can I return QNT products?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on where you buy. The HealthKart listings I checked show a 7-day return policy, while the Flipkart and Apollo listings show no returns."
      }
    }
  ]
},
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/qntsport-coupon-code#offerlist',
      name: 'QNT Sport Coupon Codes & Offers',
      numberOfItems: qntSportOffers.length,
      itemListElement: qntSportOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })),
    },
    ...qntSportOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}>
        <QntSportStore />
      </Suspense>
    </>
  )
}
