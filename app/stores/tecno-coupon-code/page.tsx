import type { Metadata } from 'next'
import { Suspense } from 'react'
import TecnoStore from './_components/TecnoStore'
import { TECNO_COUPONS } from './_components/tecnoCoupons'

const TITLE = 'Tecno Coupon Code: 47% Off POP X 5G | Dec 2026'
const DESCRIPTION = 'Use a Tecno coupon code and Tecno discount code to save 47% on the POP X 5G or up to 35% on selected smartphones. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/tecno-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/tecno-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'TECNO Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const tecnoOffers = TECNO_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `TECNO ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/tecno-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/tecno-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/tecno-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'TECNO Coupon Code', item: 'https://www.couponscrew.com/stores/tecno-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/tecno-coupon-code#brand', name: 'TECNO', url: 'https://www.tecno-mobile.com/in/', sameAs: ['https://www.tecno-mobile.com/in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/tecno-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Tecno coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'We could not verify one. Past codes such as POVA7 and DIWALI300 were tied to specific sales and have ended. Check the coupon card on the live listing instead.' } },
      { '@type': 'Question', name: 'Where can I buy Tecno phones in India?', acceptedAnswer: { '@type': 'Answer', text: "Pova 8 sales ran through Tecno's official channels, Amazon, Flipkart and retail stores, according to a launch report. Pop 9 5G was reported on Amazon and Flipkart. The Tecno India homepage we checked showed no direct buy links." } },
      { '@type': 'Question', name: 'How much cheaper was Pova 8 Pro with the bank offer?', acceptedAnswer: { '@type': 'Answer', text: 'At launch, a flat ₹3,000 bank discount took the ₹49,999 and ₹54,999 variants to ₹46,999 and ₹51,999. Bank offers change, so confirm on the listing.' } },
      { '@type': 'Question', name: 'Is the Pop 9 5G ₹8,499 or ₹9,499?', acceptedAnswer: { '@type': 'Answer', text: 'Launch reports differ. A ₹9,499 list price with a ₹1,000 bank offer explains the ₹8,499 effective price, but check the listing you are buying from.' } },
      { '@type': 'Question', name: 'Is the Phantom X2 Pro still sold?', acceptedAnswer: { '@type': 'Answer', text: 'One tracker lists it as permanently discontinued. Others still show prices, which may be stale or from marketplace sellers. Check stock and seller before paying.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/tecno-coupon-code#offerlist', name: 'TECNO Coupon Codes & Offers', numberOfItems: tecnoOffers.length, itemListElement: tecnoOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...tecnoOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><TecnoStore /></Suspense>
    </>
  )
}
