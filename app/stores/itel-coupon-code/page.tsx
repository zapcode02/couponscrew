import type { Metadata } from 'next'
import { Suspense } from 'react'
import ItelStore from './_components/ItelStore'
import { ITEL_COUPONS } from './_components/itelCoupons'

const TITLE = 'Itel Coupon Code: City 300 From ₹14,999 | Dec 2026'
const DESCRIPTION = 'Find the latest Itel coupon code and Itel discount code for the City 300 from ₹14,999 or Zeno 100 Lite from ₹7,999. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/itel-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/itel-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'itel Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const itelOffers = ITEL_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `itel ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/itel-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/itel-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/itel-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'itel Coupon Code', item: 'https://www.couponscrew.com/stores/itel-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/itel-coupon-code#brand', name: 'itel', url: 'https://www.itel-mobile.in/', sameAs: ['https://www.itel-mobile.in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/itel-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working itel coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'We could not verify one. Past codes such as DIWALI300 were tied to specific sales and ended. Check the coupon tick-box on the live listing.' } },
      { '@type': 'Question', name: 'Is the itel A70 really 12GB RAM?', acceptedAnswer: { '@type': 'Answer', text: 'Not physically. It has 4GB RAM plus up to 8GB of virtual RAM, which itel counts as 12GB.' } },
      { '@type': 'Question', name: 'Is the itel A50 the same as the A50C?', acceptedAnswer: { '@type': 'Answer', text: 'No. The A50C has 2GB+32GB and a 4,000 mAh battery. The A50 has more RAM, 64GB storage and a 5,000 mAh battery.' } },
      { '@type': 'Question', name: 'What is the itel Magic 2 4G?', acceptedAnswer: { '@type': 'Answer', text: 'It is a feature phone launched in June 2021 at ₹2,349, with a 2.4" screen, 1,900 mAh battery and dual 4G VoLTE. It is not a smartphone.' } },
      { '@type': 'Question', name: 'Is the Samsung A26 an itel phone?', acceptedAnswer: { '@type': 'Answer', text: "No. It is a Samsung Galaxy A26 5G, launched at ₹24,999, in a much higher price tier than itel's A-series." } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/itel-coupon-code#offerlist', name: 'itel Coupon Codes & Offers', numberOfItems: itelOffers.length, itemListElement: itelOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...itelOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><ItelStore /></Suspense>
    </>
  )
}
