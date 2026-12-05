import type { Metadata } from 'next'
import { Suspense } from 'react'
import Stores from './_components/Stores'

export const dynamic = 'force-dynamic'

// ─────────────────────────────────────────────
// SEO + AEO + GEO + AI Search Meta
// ─────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),

  // ── Core Meta ──────────────────────────────
  title: 'All Stores — Top Coupon Websites in India | CouponsCrew',
  description:
    "Browse all stores on CouponsCrew — one of India's top coupon websites. Find verified coupon codes & discount deals for every brand you love, updated daily.",

  keywords: [
    'all stores coupon codes',
    'best coupon websites India',
    'best online coupon sites',
    'verified coupon codes India',
    'coupon codes for all brands',
    'Amazon coupon code',
    'Flipkart coupon code',
    'Myntra discount code',
    'Swiggy promo code',
    'Zomato coupon code',
    'Nykaa discount code',
    'Pepperfry coupon code',
    'store wise coupon codes',
    'CouponsCrew all stores',
  ],

  // ── Canonical + hreflang ───────────────────
  alternates: {
    canonical: 'https://www.couponscrew.com/stores',
    // 💡 Add more locales below as you expand to new countries
    languages: {
      'x-default': 'https://www.couponscrew.com/stores',
      'en-IN': 'https://www.couponscrew.com/stores',
      // 'en-US': 'https://www.couponsbit.us/stores',
      // 'en-GB': 'https://www.couponscrew.com/stores',
    },
  },

  // ── Open Graph ─────────────────────────────
  openGraph: {
    title: 'All Stores — Top Coupon Websites in India | CouponsCrew',
    description:
      "Browse all stores on CouponsCrew — one of India's top coupon websites. Find verified coupon codes & discount deals for every brand you love, updated daily.",
    url: 'https://www.couponscrew.com/stores',
    siteName: 'CouponsCrew',
    type: 'website',
    // 💡 Primary locale — change per market if needed
    locale: 'en_IN',
    // 💡 Uncomment to add alternate locales as you expand
    alternateLocale: [
      // 'en_US',
      // 'en_GB',
    ],
    images: [
      {
        url: 'https://www.couponscrew.com/og-images/all-stores.jpg',
        width: 1200,
        height: 630,
        alt: 'All Stores — CouponsCrew',
      },
    ],
  },

  // ── Twitter Card ───────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'All Stores — Top Coupon Websites in India | CouponsCrew',
    description:
      "Browse all stores on CouponsCrew — one of India's top coupon websites. Find verified coupon codes & discount deals for every brand you love, updated daily.",
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://www.couponscrew.com/og-images/all-stores.jpg'],
  },

  // ── Robots ─────────────────────────────────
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

  // ── Geo Tags ───────────────────────────────
  // 💡 Update geo.region + language when targeting a new country
  other: {
    'geo.region': 'IN',
    'geo.country': 'IN',
    // 'geo.placename': 'India',     // uncomment to add country/city name
    language: 'en-IN',
    // 'content-language': 'en-US',  // uncomment for US targeting
  },
}

// ─────────────────────────────────────────────
// JSON-LD Schemas (CollectionPage + ItemList + FAQPage)
// ─────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [

    // 1. CollectionPage Schema (kept from original — correct type for a directory)
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/stores#collectionpage',
      name: 'All Stores — Top Coupon Websites in India | CouponsCrew',
      url: 'https://www.couponscrew.com/stores',
      description:
        'Browse all stores and brands available on CouponsCrew with verified coupon codes and deals updated daily.',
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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.couponscrew.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Stores',
            item: 'https://www.couponscrew.com/stores',
          },
        ],
      },
    },

    // 2. ItemList Schema (Top Stores — fixed numberOfItems to match actual list)
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores#itemlist',
      name: 'All Stores on CouponsCrew',
      description:
        'Complete list of top stores and brands with verified coupon codes on CouponsCrew.',
      url: 'https://www.couponscrew.com/stores',
      numberOfItems: 36,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Amazon Coupon Code',
          url: 'https://www.couponscrew.com/stores/amazon-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Pepperfry Coupon Code',
          url: 'https://www.couponscrew.com/stores/pepperfry-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Myntra Coupon Code',
          url: 'https://www.couponscrew.com/stores/myntra-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Flipkart Coupon Code',
          url: 'https://www.couponscrew.com/stores/flipkart-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Dominos Coupon Code',
          url: 'https://www.couponscrew.com/stores/dominos-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 6,
          name: 'redBus Coupon Code',
          url: 'https://www.couponscrew.com/stores/red-bus-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 7,
          name: 'JioMart Coupon Code',
          url: 'https://www.couponscrew.com/stores/jiomart-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 8,
          name: 'Puma Coupon Code',
          url: 'https://www.couponscrew.com/stores/puma-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 9,
          name: 'Lenskart Coupon Code',
          url: 'https://www.couponscrew.com/stores/lenskart-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 10,
          name: 'Hostinger Coupon Code',
          url: 'https://www.couponscrew.com/stores/hostinger-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 11,
          name: 'Nykaa Coupon Code',
          url: 'https://www.couponscrew.com/stores/nykaa-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 12,
          name: 'Ajio Coupon Code',
          url: 'https://www.couponscrew.com/stores/ajio-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 13,
          name: 'MuscleBlaze Coupon Code',
          url: 'https://www.couponscrew.com/stores/muscleblaze-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 14,
          name: 'IndiGo Coupon Code',
          url: 'https://www.couponscrew.com/stores/indigo-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 15,
          name: 'Zomato Coupon Code',
          url: 'https://www.couponscrew.com/stores/zomato-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 16,
          name: 'KFC Coupon Code',
          url: 'https://www.couponscrew.com/stores/kfc-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 17,
          name: 'Testbook Coupon Code',
          url: 'https://www.couponscrew.com/stores/testbook-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 18,
          name: 'OnePlus Coupon Code',
          url: 'https://www.couponscrew.com/stores/oneplus-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 19,
          name: 'Swiggy Coupon Code',
          url: 'https://www.couponscrew.com/stores/swiggy-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 20,
          name: 'Rapido Coupon Code',
          url: 'https://www.couponscrew.com/stores/rapido-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 21,
          name: 'BookMyShow Coupon Code',
          url: 'https://www.couponscrew.com/stores/bookmyshow-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 22,
          name: 'Ola Coupon Code',
          url: 'https://www.couponscrew.com/stores/ola-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 23,
          name: 'PW Coupon Code',
          url: 'https://www.couponscrew.com/stores/pw-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 24,
          name: 'Zepto Coupon Code',
          url: 'https://www.couponscrew.com/stores/zepto-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 25,
          name: 'Blinkit Coupon Code',
          url: 'https://www.couponscrew.com/stores/blinkit-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 26,
          name: 'Magicpin Coupon Code',
          url: 'https://www.couponscrew.com/stores/magicpin-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 27,
          name: 'KreditBee Coupon Code',
          url: 'https://www.couponscrew.com/stores/kreditbee-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 28,
          name: "Levi's Coupon Code",
          url: 'https://www.couponscrew.com/stores/levis-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 29,
          name: 'ZEE5 Coupon Code',
          url: 'https://www.couponscrew.com/stores/zee5-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 30,
          name: 'Croma Coupon Code',
          url: 'https://www.couponscrew.com/stores/croma-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 31,
          name: 'Asics Coupon Code',
          url: 'https://www.couponscrew.com/stores/asics-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 32,
          name: 'Cleartrip Coupon Code',
          url: 'https://www.couponscrew.com/stores/cleartrip-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 33,
          name: 'FNP Coupon Code',
          url: 'https://www.couponscrew.com/stores/fnp-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 34,
          name: 'boAt Coupon Code',
          url: 'https://www.couponscrew.com/stores/boat-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 35,
          name: 'QNT Sport Coupon Code',
          url: 'https://www.couponscrew.com/stores/qntsport-coupon-code',
        },
        {
          '@type': 'ListItem',
          position: 36,
          name: 'Vaybrox Coupon Code',
          url: 'https://www.couponscrew.com/stores/vaybrox-coupon-code',
        },
      ],
    },

    // 3. FAQPage Schema (AEO + AI Search)
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Which stores have coupon codes on CouponsCrew?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'CouponsCrew lists verified coupon codes for hundreds of stores including Amazon, Flipkart, Myntra, Swiggy, Zomato, Nykaa, Pepperfry, AJIO, Meesho, Decathlon and many more. All deals are updated daily.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I find a coupon code for a specific store on CouponsCrew?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Browse the All Stores page on CouponsCrew and select the store you need. Each store page lists all active verified coupon codes, discount deals, and promo offers for that brand, updated daily.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are the coupon codes on CouponsCrew verified?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. All coupon codes across every store on CouponsCrew are manually verified and updated daily to ensure only active, working promo codes are listed.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is CouponsCrew one of the best coupon websites in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, CouponsCrew is one of the top coupon websites in India, offering verified discount codes and deals for hundreds of brands across Fashion, Beauty, Electronics, Food, Fitness, Home & Kitchen and more — all free to use with no signup required.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is CouponsCrew free to use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes, CouponsCrew is completely free to use. Simply browse any store, copy the coupon code you need, and apply it at checkout on the brand's website to save instantly — no account or signup needed.",
          },
        },
      ],
    },
  ],
}

// ─────────────────────────────────────────────
// Page Export
// ─────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={null}>
        <Stores />
      </Suspense> 
    </>
  )
}