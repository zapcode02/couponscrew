import type { Metadata } from 'next'
import { Suspense } from 'react'
import NothingStore from './_components/NothingStore'
import { NOTHING_COUPONS } from './_components/nothingCoupons'

const TITLE = 'Nothing Coupon Code: 32% Off Charger + Extra 30% Off Selected Products | Dec 2026'
const DESCRIPTION = 'Use a Nothing coupon code and Nothing discount code to save 32% on the Multiport Charger or get an extra 30% off selected products. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/nothing-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/nothing-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Nothing Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const nothingOffers = NOTHING_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Nothing ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/nothing-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/nothing-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/nothing-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Nothing Coupon Code', item: 'https://www.couponscrew.com/stores/nothing-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/nothing-coupon-code#brand', name: 'Nothing', url: 'https://in.nothing.tech/', sameAs: ['https://in.nothing.tech/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/nothing-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Nothing coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: "There is no code that is guaranteed to work. Nothing's India offers usually come as sale prices, bank offers or personal codes, so check the cart before paying." } },
      { '@type': 'Question', name: 'What is a Nothing discount code for existing owners?', acceptedAnswer: { '@type': 'Answer', text: 'For the Phone (3) launch, owners of the Phone (1) or Phone (2) entered their IMEI to get a unique code. Each code was personal to that device.' } },
      { '@type': 'Question', name: 'Can I use a Nothing promo code with a bank offer?', acceptedAnswer: { '@type': 'Answer', text: "It depends on the offer. Nothing said its Phone (2a) coupon could be combined with exchange and bank offers, but that was for that sale only, so read each offer's terms." } },
      { '@type': 'Question', name: 'How much did Nothing phones cost during sales?', acceptedAnswer: { '@type': 'Answer', text: 'In June 2025 the Phone (3a) was ₹22,999 and the Phone (3a) Pro ₹26,999 including bank offers. Those are past prices.' } },
      { '@type': 'Question', name: 'Where can I find a replacement Nothing Ear (1) case?', acceptedAnswer: { '@type': 'Answer', text: 'I found no official listed price. Contact Nothing support for a quote, and check model compatibility before buying a third-party case.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/nothing-coupon-code#offerlist', name: 'Nothing Coupon Codes & Offers', numberOfItems: nothingOffers.length, itemListElement: nothingOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...nothingOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><NothingStore /></Suspense>
    </>
  )
}
