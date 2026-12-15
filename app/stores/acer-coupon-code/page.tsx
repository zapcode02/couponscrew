import type { Metadata } from 'next'
import { Suspense } from 'react'
import AcerStore from './_components/AcerStore'
import { ACER_COUPONS } from './_components/acerCoupons'

const TITLE = 'Acer Coupon Code: Up to 77% Off Accessories | Dec 2026'
const DESCRIPTION = 'Grab the latest Acer Coupon Code and Discount Code with up to 77% off accessories, 48% off trolley bags, and 46% off laptops. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/acer-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/acer-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Acer Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const acerOffers = ACER_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Acer ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/acer-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/acer-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/acer-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Acer Coupon Code', item: 'https://www.couponscrew.com/stores/acer-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/acer-coupon-code#brand', name: 'Acer', url: 'https://www.acer.com/en-in/', sameAs: ['https://www.acer.com/en-in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/acer-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Acer coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'The student code is the only one we could verify. Register on the Acer India store and verify your status. Codes on coupon sites such as ACERKBDMON are unconfirmed.' } },
      { '@type': 'Question', name: 'How much is the Acer student discount?', acceptedAnswer: { '@type': 'Answer', text: "Acer's store says 7% on select laptops above ₹40,000 and 10% on Predator laptops. It cannot be combined with other offers." } },
      { '@type': 'Question', name: "Can I stack coupons on Acer's store?", acceptedAnswer: { '@type': 'Answer', text: "Acer's product pages say only one of the offers is applicable, and the student page says it cannot be combined." } },
      { '@type': 'Question', name: 'Is the Predator Helios 300 still sold?', acceptedAnswer: { '@type': 'Answer', text: 'We could not confirm it. The store homepage we fetched showed the Helios Neo 16. Check stock first.' } },
      { '@type': 'Question', name: 'Which Acer Chromebook 315 should I buy?', acceptedAnswer: { '@type': 'Answer', text: 'Choose by model code and check the chip, RAM and storage. The CB315 name covers a wide price spread in our research, from a last-known ₹16,490 (CB315-4H, out of stock) to ₹60,284 on one tracker for the older CB315-2H.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/acer-coupon-code#offerlist', name: 'Acer Coupon Codes & Offers', numberOfItems: acerOffers.length, itemListElement: acerOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...acerOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><AcerStore /></Suspense>
    </>
  )
}
