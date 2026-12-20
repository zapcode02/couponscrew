import type { Metadata } from 'next'
import { Suspense } from 'react'
import HolguardStore from './_components/HolguardStore'
import { HOLGUARD_COUPONS } from './_components/holguardCoupons'

const TITLE = 'Hol Guard Promo Code: Plans from $4.99/Month | Dec 2026'
const DESCRIPTION = 'Use the latest Hol Guard promo code and Hol Guard discount code to start with the free plan or subscribe from $4.99/month. Verified offers for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/holguard-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/holguard-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'HOlguard Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const holguardOffers = HOLGUARD_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `HOlguard ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/holguard-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/holguard-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/holguard-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'HOlguard Coupon Code', item: 'https://www.couponscrew.com/stores/holguard-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/holguard-coupon-code#brand', name: 'HOlguard', url: 'https://www.holguard.com/', sameAs: ['https://www.holguard.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/holguard-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working code today?', acceptedAnswer: { '@type': 'Answer', text: 'No official one is listed. HOL\'s pricing page has no coupon field, and the only advertised saving is the annual billing label. Check the plan page again before you pay, since offers can change.' } },
      { '@type': 'Question', name: 'Is HOL Guard free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, the base plan is free forever on one machine, with no account or card. Paid plans add Guard Cloud.' } },
      { '@type': 'Question', name: 'Where do I enter a code?', acceptedAnswer: { '@type': 'Answer', text: 'The pricing page does not show a code field. If one appears at checkout, enter the code there and check that the total changes.' } },
      { '@type': 'Question', name: 'How much is HOL Guard Pro?', acceptedAnswer: { '@type': 'Answer', text: 'The pricing page lists Pro at $15 a month, and the page also shows a free trial button.' } },
      { '@type': 'Question', name: 'Is HOL the same as Hashgraph Online?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. HOL is the common name for Hashgraph Online.' } },
      { '@type': 'Question', name: 'Can my team get a bulk price?', acceptedAnswer: { '@type': 'Answer', text: 'HOL lists Enterprise as volume pricing by quote, so ask HOL directly.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/holguard-coupon-code#offerlist', name: 'HOlguard Coupon Codes & Offers', numberOfItems: holguardOffers.length, itemListElement: holguardOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...holguardOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><HolguardStore /></Suspense>
    </>
  )
}
