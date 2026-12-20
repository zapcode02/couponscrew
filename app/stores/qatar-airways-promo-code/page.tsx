import type { Metadata } from 'next'
import { Suspense } from 'react'
import QatarAirwaysStore from './_components/QatarAirwaysStore'
import { QATAR_AIRWAYS_COUPONS } from './_components/qatarAirwaysCoupons'

const TITLE = 'Qatar Airways Promo Code: Up to 50% Off Cash + Avios | Dec 2026'
const DESCRIPTION = 'Save with the latest Qatar Airways promo code and discount code. Get up to 50% off with Cash + Avios or 40% off Doha Holidays. Verified Dec 2026 deals.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/qatar-airways-promo-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/qatar-airways-promo-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Qatar Airways Promo Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const qatarOffers = QATAR_AIRWAYS_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Qatar Airways ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/qatar-airways-promo-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/qatar-airways-promo-code/#webpage', url: 'https://www.couponscrew.com/stores/qatar-airways-promo-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Qatar Airways Promo Code', item: 'https://www.couponscrew.com/stores/qatar-airways-promo-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/qatar-airways-promo-code#brand', name: 'Qatar Airways', url: 'https://www.qatarairways.com/en-in/', sameAs: ['https://www.qatarairways.com/en-in/'] },
    
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/qatar-airways-promo-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Does Qatar Airways have a coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'Qatar Airways regularly publishes promo codes on its offers page, mostly for Privilege Club members. Which ones are active depends on your country, route and travel dates, so check the offer details here against the Qatar Airways India offers page before you book.' } },
      { '@type': 'Question', name: 'Why did my Qatar Airways promo code not work?', acceptedAnswer: { '@type': 'Answer', text: 'The common reasons are entering the code after starting the flight search, picking a fare type the offer excludes, booking outside the offer period, or choosing a codeshare flight. Start the search again with the code entered first.' } },
      { '@type': 'Question', name: 'Can I use a promo code and Avios together?', acceptedAnswer: { '@type': 'Answer', text: 'Often yes, because Cash + Avios is a payment method and the promo code lowers the fare. The terms of each offer decide, and the payment summary shows the final result.' } },
      { '@type': 'Question', name: 'Is the discount applied to the full ticket price?', acceptedAnswer: { '@type': 'Answer', text: 'No. The saving applies to the base fare only, so taxes, fees and airport charges are not discounted.' } },
      { '@type': 'Question', name: 'What is the cheapest way to book a Qatar Airways ticket?', acceptedAnswer: { '@type': 'Answer', text: 'There is no single cheapest way. Compare fare families on your dates, check whether an early-booking or member promo code applies, and see whether part-paying with Avios helps. Fares are refreshed daily, so compare on the day you plan to buy.' } },
      { '@type': 'Question', name: 'Does Qatar Airways have a hotel and flight package?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Qatar Airways Holidays sells Doha stopover packages from USD 14 per person for a one-night shared-room stay, with the price depending on hotel and length of stay.' } },
    ] },

    { '@type': 'ItemList',  '@id': 'https://www.couponscrew.com/stores/qatar-airways-promo-code#offerlist', name: 'Qatar Airways Promo Codes & Offers', numberOfItems: qatarOffers.length, itemListElement: qatarOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...qatarOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><QatarAirwaysStore /></Suspense>
    </>
  )
}
