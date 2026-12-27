import type { Metadata } from 'next'
import { Suspense } from 'react'
import MeeshoStore from './_components/MeeshoStore'
import { MEESHO_COUPONS } from './_components/meeshoCoupons'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: 'Meesho Coupon Code: 82% Off BRIT ACCENT Perfume Combo | Dec 2026',
  description: 'Use the latest Meesho coupon code to save 82% on the BRIT ACCENT Perfume Combo and up to 35% off your first order. Verified deals for Dec 2026.',
  alternates: {
    canonical: 'https://www.couponscrew.com/stores/meesho-coupon-code',
  },
  openGraph: {
    title: 'Meesho Coupon Code: 82% Off BRIT ACCENT Perfume Combo | Dec 2026',
    description: 'Use the latest Meesho coupon code to save 82% on the BRIT ACCENT Perfume Combo and up to 35% off your first order. Verified deals for Dec 2026.',
    url: 'https://www.couponscrew.com/stores/meesho-coupon-code',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Meesho Coupon Code — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meesho Coupon Code: 82% Off BRIT ACCENT Perfume Combo | Dec 2026',
    description: 'Use the latest Meesho coupon code to save 82% on the BRIT ACCENT Perfume Combo and up to 35% off your first order. Verified deals for Dec 2026.',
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

const meeshoOffers = MEESHO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Meesho ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/meesho-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/meesho-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/meesho-coupon-code',
      name: 'Meesho Coupon Code: 82% Off BRIT ACCENT Perfume Combo | Dec 2026',
      description: 'Use the latest Meesho coupon code to save 82% on the BRIT ACCENT Perfume Combo and up to 35% off your first order. Verified deals for Dec 2026.',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'Meesho Coupon Code', item: 'https://www.couponscrew.com/stores/meesho-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/meesho-coupon-code#brand',
      name: 'Meesho',
      url: 'https://www.meesho.com',
      sameAs: ['https://en.wikipedia.org/wiki/Meesho'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/meesho-coupon-code#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is there a working code today?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Offers change often and some apply only to new accounts, so check the dates on the offer cards on this page and then test the code at checkout. If the total does not change, the terms are not being met.'
          }
        },
        {
          '@type': 'Question',
          name: 'Where do I enter a code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Enter it in the offers or coupon section at checkout, then apply it and check that the total drops.'
          }
        },
        {
          '@type': 'Question',
          name: 'Does Meesho have a first-order discount?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Meesho's app listing mentions an extra discount on the first order, only on the app. The amount and terms can change, so check the offer on your own screen."
          }
        },
        {
          '@type': 'Question',
          name: 'Can I return a Meesho order?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Meesho describes a return and exchange policy with a 7-day window from delivery, for products that are unused. Read the return line on the product page, since rules can differ.'
          }
        },
        {
          '@type': 'Question',
          name: 'Is Meesho jewellery real gold or silver?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most Meesho jewellery is fashion jewellery. Read the description for the metal and plating before you buy.'
          }
        },
        {
          '@type': 'Question',
          name: 'Is it safe to buy a smart watch on Meesho?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It can be, if you check the seller rating, the warranty and recent reviews. A very low price on a branded watch is a reason to look closer.'
          }
        }
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/meesho-coupon-code#offerlist',
      name: 'Meesho Coupon Codes & Offers',
      numberOfItems: meeshoOffers.length,
      itemListElement: meeshoOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })),
    },
    ...meeshoOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}>
        <MeeshoStore />
      </Suspense>
    </>
  )
}
