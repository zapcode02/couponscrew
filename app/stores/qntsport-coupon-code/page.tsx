import type { Metadata } from 'next'
import { Suspense } from 'react'
import QntSportStore from './_components/QntSportStore'
import { QNT_SPORT_COUPONS } from './_components/qntSportCoupons'

const TITLE = 'QNT Sport Coupon Code: Up to 55% Off Supplements | Dec 2026'
const DESCRIPTION = 'QNT Sport Coupon Code saves 55% on selected supplements and 24% off Iso Ripped Whey Kulfi. Use a verified QNT Sport Discount Code in Dec 2026.'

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
      "name": "What is the best QNT Sport coupon code right now?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "As of December 2026, SAVE10 gives 10% off sitewide — that's the best available code right now. Check this page regularly as we update QNT Sport promo codes whenever new offers go live."
      }
    },
    {
      "@type": "Question",
      "name": "How do I apply a QNT Sport coupon code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Add your chosen products to the cart on qntsport.in, proceed to checkout, and enter the coupon code in the promo/discount code field before completing payment. The discount will be applied to your order total."
      }
    },
    {
      "@type": "Question",
      "name": "Does QNT Sport offer free shipping?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shipping policy details may vary. Check qntsport.in for the latest information on delivery charges and free shipping thresholds."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a QNT Sport promo code right now?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No public code was showing on qntsport.in when we checked on 5 December 2026. The site was offering product markdowns and Q coins instead. Check this page for new codes."
      }
    },
    {
      "@type": "Question",
      "name": "Is qntsport.in the official QNT website in India?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. qntsport.in describes itself as the official Indian portal for QNT and is run by QNT Sport India, based in Gurugram."
      }
    },
    {
      "@type": "Question",
      "name": "What's the difference between QNT Prime Whey and ISO Ripped?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prime Whey is a blend of whey concentrate, isolate and hydrolysate with 25g protein per serving. ISO Ripped is 100% whey isolate with 32g protein per 40g serving."
      }
    },
    {
      "@type": "Question",
      "name": "Is QNT cheaper on Flipkart or the official site?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on the product and day. Compare cost per serving, not the discount percentage, and include any multi-buy offer or Q coins."
      }
    },
    {
      "@type": "Question",
      "name": "Can I return QNT protein?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It depends on where you buy. Some QNT Flipkart listings don't allow returns, while a HealthKart QNT combo showed a 7-day return policy. Check the policy on your listing before ordering."
      }
    },
    {
      "@type": "Question",
      "name": "How do I know if QNT whey is original?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Check that the FSSAI number 10017011004512 is printed on the pack, buy from QNT's own store or listings, and inspect the seal and batch details."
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
