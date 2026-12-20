import type { Metadata } from 'next'
import { Suspense } from 'react'
import BeardoStore from './_components/BeardoStore'
import { BEARDO_COUPONS } from './_components/beardoCoupons'

const TITLE = 'Beardo Coupon Code: Save 66% on Perfume Combos | Dec 2026'
const DESCRIPTION = "Use the latest Beardo coupon code and Beardo discount code to save 66% on selected perfume combos in Dec 2026. Verified, working offers on grooming essentials."

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/beardo-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/beardo-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Beardo Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const beardoOffers = BEARDO_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Beardo ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/beardo-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/beardo-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/beardo-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'Beardo Coupon Code', item: 'https://www.couponscrew.com/stores/beardo-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/beardo-coupon-code#brand',
      name: 'Beardo',
      url: 'https://www.beardo.in/',
      sameAs: ['https://www.beardo.in/'],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/beardo-coupon-code#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'Is there a working Beardo promo code today?', acceptedAnswer: { '@type': 'Answer', text: 'Offers expire quickly, so check the dates on each card on this page, then test the code in your cart. If the total does not change, the terms are not being met.' } },
        { '@type': 'Question', name: 'Where do I enter a Beardo discount code?', acceptedAnswer: { '@type': 'Answer', text: 'Enter it in the coupon box at the cart or checkout page, then apply it and check the total.' } },
        { '@type': 'Question', name: 'Which Beardo product is best for a beginner?', acceptedAnswer: { '@type': 'Answer', text: 'A face wash, a beard oil and one styling product cover most routines. Pick the face wash by skin type, and the oil by beard length.' } },
        { '@type': 'Question', name: 'Is the Beardo Mafia a perfume or a deo?', acceptedAnswer: { '@type': 'Answer', text: 'Beardo Mafia is sold as a perfume body spray and as a deo spray. Check the product title for the exact format and the bottle size before you order.' } },
        { '@type': 'Question', name: 'What is the difference between a body spray and an eau de parfum?', acceptedAnswer: { '@type': 'Answer', text: 'A body spray is lighter and cheaper for daily wear, and an eau de parfum is stronger, with a higher fragrance concentration, so it usually lasts longer.' } },
        { '@type': 'Question', name: 'Does a code work with combos?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the offer. Read the terms on the code, since many codes exclude combos or discounted items.' } },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/beardo-coupon-code#offerlist',
      name: 'Beardo Coupon Codes & Offers',
      numberOfItems: beardoOffers.length,
      itemListElement: beardoOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })),
    },
    ...beardoOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><BeardoStore /></Suspense>
    </>
  )
}
