import type { Metadata } from 'next'
import { Suspense } from 'react'
import NoiseStore from './_components/NoiseStore'
import { NOISE_COUPONS } from './_components/noiseCoupons'

const TITLE = 'Noise Coupon Code: Up to 40% Off Smartwatches & Earbuds | Dec 2026'
const DESCRIPTION = 'Use a Noise coupon code to save up to 40% on ColorFit Pro 5 smartwatches and 35% on Buds VS402 earbuds. Verified Noise discount codes & deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/noise-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/noise-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Noise Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const noiseOffers = NOISE_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Noise ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/noise-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/noise-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/noise-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Noise Coupon Code', item: 'https://www.couponscrew.com/stores/noise-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/noise-coupon-code#brand', name: 'Noise', url: 'https://www.gonoise.com/', sameAs: ['https://www.gonoise.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/noise-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'What is the best Noise coupon code today?', acceptedAnswer: { '@type': 'Answer', text: 'No single code wins every day. The best one is the code whose conditions match your cart, so check the product limit and minimum value, then compare the final total after it is applied.' } },
      { '@type': 'Question', name: 'Can I use a Noise promo code in the app?', acceptedAnswer: { '@type': 'Answer', text: 'Some offers work on both the website and the app, and others on only one. The offer details state which.' } },
      { '@type': 'Question', name: 'Can I use two Noise codes on one order?', acceptedAnswer: { '@type': 'Answer', text: 'Most carts accept one code per order. If you enter a second code, watch whether the total changes or the first code is replaced.' } },
      { '@type': 'Question', name: 'Do Noise ANC earbuds remove all background noise?', acceptedAnswer: { '@type': 'Answer', text: 'No. ANC lowers steady, low-pitched sound well and sudden sounds less well. A snug ear tip fit improves the result.' } },
      { '@type': 'Question', name: 'What noise level is safe when using earbuds?', acceptedAnswer: { '@type': 'Answer', text: 'NIOSH recommends 85 dBA or less over an 8-hour day. Louder listening shortens the safe time quickly.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/noise-coupon-code#offerlist', name: 'Noise Coupon Codes & Offers', numberOfItems: noiseOffers.length, itemListElement: noiseOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...noiseOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><NoiseStore /></Suspense>
    </>
  )
}
