import type { Metadata } from 'next'
import { Suspense } from 'react'
import PurplleStore from './_components/PurplleStore'
import { PURPLLE_COUPONS } from './_components/purplleCoupons'

const TITLE = 'Purplle Coupon Code: Up to 70% OFF Beauty Sale | Dec 2026'
const DESCRIPTION = 'Grab the latest Purplle coupon code and discount code offers with up to 70% OFF, 65% OFF Bath & Body, and 50% OFF Korean Beauty. Verified Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/purplle-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/purplle-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Purplle Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const purplleOffers = PURPLLE_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Purplle ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/purplle-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/purplle-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/purplle-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Purplle Coupon Code', item: 'https://www.couponscrew.com/stores/purplle-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/purplle-coupon-code#brand', name: 'Purplle', url: 'https://www.purplle.com/', sameAs: ['https://www.purplle.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/purplle-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Does Purplle offer a first-order coupon code?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, new Purplle users typically receive a first-order discount of 40–50% that is auto-applied or shown at checkout. No separate code is needed in most cases.' } },
      { '@type': 'Question', name: 'Can I use multiple Purplle coupon codes on one order?', acceptedAnswer: { '@type': 'Answer', text: 'Purplle typically allows only one coupon code per order. Brand-specific page discounts can stack with a sitewide coupon in some cases.' } },
      { '@type': 'Question', name: 'Is Purplle good for skincare brands like Minimalist?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, Purplle stocks the full Minimalist range and regularly offers 20–30% discounts. During sale events, discounts can go up to 40%.' } },
      { '@type': 'Question', name: 'What is the Purplle SuperValue Store?', acceptedAnswer: { '@type': 'Answer', text: "The SuperValue Store is Purplle's budget beauty section where daily-use products are priced at deep discounts of up to 45%." } },
      { '@type': 'Question', name: 'How fast does Purplle deliver?', acceptedAnswer: { '@type': 'Answer', text: 'Purplle delivers within 3–7 business days across India. Metro cities typically receive orders in 2–4 days.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/purplle-coupon-code#offerlist', name: 'Purplle Coupon Codes & Beauty Deals', numberOfItems: purplleOffers.length, itemListElement: purplleOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...purplleOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><PurplleStore /></Suspense>
    </>
  )
}
