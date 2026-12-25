import type { Metadata } from 'next'
import LaborDayOffers from './_components/LaborDayOffers'

// ─────────────────────────────────────────────
// SEO + AEO + GEO Metadata for Labor Day Offers
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),

  title: 'Labor Day Offers 2026 — Up to 80% OFF Coupons, Bank Deals & Festive Discounts | CouponsCrew',
  description:
    'Save big this Labor Day 2026 with verified coupon codes, bank discount offers, and festive sales from Amazon, Flipkart, Myntra, Puma, Adidas, and 500+ top brands on CouponsCrew.',

  keywords: [
    'Labor Day offers 2026',
    'Labor Day discount coupons',
    'Labor Day sale deals',
    'Amazon Labor Day sale coupons',
    'Flipkart Labor Day sale',
    'Labor Day shopping deals India',
    'CouponsCrew Labor Day deals',
    'Labor Day promo codes 2026',
    'best Labor Day sales 2026',
  ],

  alternates: {
    canonical: 'https://www.couponscrew.com/festival-offers/laborday-offers',
    languages: {
      'x-default': 'https://www.couponscrew.com/festival-offers/laborday-offers',
      'en-IN': 'https://www.couponscrew.com/festival-offers/laborday-offers',
    },
  },

  openGraph: {
    title: 'Labor Day Offers 2026 — Up to 80% OFF Coupons, Bank Deals & Festive Discounts | CouponsCrew',
    description:
      'Save big this Labor Day 2026 with verified coupon codes, bank discount offers, and festive sales from Amazon, Flipkart, Myntra, Puma, Adidas, and 500+ top brands on CouponsCrew.',
    url: 'https://www.couponscrew.com/festival-offers/laborday-offers',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://www.couponscrew.com/og-images/laborday-offers.jpg',
        width: 1200,
        height: 630,
        alt: 'Labor Day Offers & Deals 2026 — CouponsCrew',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Labor Day Offers 2026 — Up to 80% OFF Coupons & Bank Deals | CouponsCrew',
    description: 'Save big this Labor Day 2026 with verified coupon codes, bank discount offers, and festive sales on CouponsCrew.',
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://www.couponscrew.com/og-images/laborday-offers.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },

  other: {
    'geo.region': 'IN',
    'geo.country': 'IN',
    language: 'en-IN',
  },
}

// ─────────────────────────────────────────────
// JSON-LD Schemas (WebPage + CollectionPage + BreadcrumbList + FAQPage)
// ─────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // 1. WebPage Schema
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/laborday-offers/#webpage',
      'url': 'https://www.couponscrew.com/festival-offers/laborday-offers/',
      'name': 'Labor Day Offers 2026 — Up to 80% OFF Coupons, Bank Deals & Festive Discounts | CouponsCrew',
      'description': 'Save big this Labor Day 2026 with verified coupon codes, bank discount offers, and festive sales from Amazon, Flipkart, Myntra, Puma, Adidas, and 500+ top brands on CouponsCrew.',
      'inLanguage': 'en-IN',
      'isPartOf': {
        '@type': 'WebSite',
        '@id': 'https://www.couponscrew.com/#website',
        'name': 'CouponsCrew',
        'url': 'https://www.couponscrew.com'
      },
      'datePublished': '2026-09-07',
      'dateModified': '2026-09-07'
    },

    // 2. CollectionPage Schema
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/laborday-offers/',
      'url': 'https://www.couponscrew.com/festival-offers/laborday-offers/',
      'name': 'Labor Day Offers 2026 — Up to 80% OFF Coupons, Bank Deals & Festive Discounts | CouponsCrew',
      'description': 'Save big this Labor Day 2026 with verified coupon codes, bank discount offers, and festive sales from Amazon, Flipkart, Myntra, Puma, Adidas, and 500+ top brands on CouponsCrew.',
      'inLanguage': 'en-IN',
      'datePublished': '2026-09-07',
      'dateModified': '2026-09-07',
      'publisher': {
        '@type': 'Organization',
        'name': 'CouponsCrew',
        'url': 'https://www.couponscrew.com'
      }
    },

    // 3. BreadcrumbList Schema
    {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://www.couponscrew.com/' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Festival Offers', 'item': 'https://www.couponscrew.com/festival-offers/' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Labor Day Offers', 'item': 'https://www.couponscrew.com/festival-offers/laborday-offers/' }
      ]
    },

    // 4. FAQPage Schema
    {
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'When is Labour Day 2027?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'International Workers\' Day, observed in India and most countries, is on Saturday, May 1, 2027. In the US and Canada, Labor Day is on Monday, September 6, 2027.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Why does Labor Day fall on a different date in the US?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'The US and Canada hold Labor Day on the first Monday of September rather than May 1. The September date was chosen as a national holiday in the late 19th century and has stayed there since.'
          }
        },
        {
          '@type': 'Question',
          'name': 'When do Labor Day 2027 sales start?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Most Labor Day sales open from the last days of August, with the heaviest promotions running from Thursday, September 2 through Monday, September 6, 2027.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Which categories have the best Labour Day deals?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Mattresses, furniture, and home appliances carry the strongest Labor Day offers. Fashion clearance, electronics, outdoor gear, and travel also see promotions.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Is Labour Day a public holiday?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Labor Day is a federal holiday in the US and a statutory holiday in Canada. May 1 is observed as a holiday in many Indian states, including Maharashtra, and in many countries around the world. In the UK, the early May bank holiday falls on Monday, May 3, 2027.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Are Labour Day coupon codes valid for the full weekend?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Most Labor Day codes cover the whole long weekend, and some run longer. Others are limited to a single day. Check the validity dates shown with each code before checkout.'
          }
        },
        {
          '@type': 'Question',
          'name': 'How do I know if a Labour Day coupon code on CouponsCrew is still valid?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.'
          }
        }
      ]
    },
  ]
}

export default function LaborDayOffersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LaborDayOffers />
    </>
  )
}
