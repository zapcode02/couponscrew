import type { Metadata } from 'next'
import { Suspense } from 'react'
import LenovoStore from './_components/LenovoStore'
import { LENOVO_COUPONS } from './_components/lenovoCoupons'

const TITLE = 'Lenovo Coupon Code: Save 54% on ThinkPad E14 Ryzen 7 | Dec 2026'
const DESCRIPTION = 'Use a Lenovo coupon code and Lenovo discount code to save 54% on the ThinkPad E14 Ryzen 7 or get up to ₹20,000 cashback with YEARENDSALE. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/lenovo-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/lenovo-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Lenovo Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const lenovoOffers = LENOVO_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Lenovo ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/lenovo-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/lenovo-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/lenovo-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Lenovo Coupon Code', item: 'https://www.couponscrew.com/stores/lenovo-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/lenovo-coupon-code#brand', name: 'Lenovo', url: 'https://www.lenovo.com/in/en/', sameAs: ['https://www.lenovo.com/in/en/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/lenovo-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Lenovo coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: "We could not verify one. Lenovo India's homepage shows none, and the student discount is the one offer Lenovo itself describes. Codes on coupon sites are unconfirmed." } },
      { '@type': 'Question', name: 'How much is the Lenovo student discount in India?', acceptedAnswer: { '@type': 'Answer', text: "Lenovo's homepage says 5%. Some store product pages say 3% above ₹65,000, and coupon sites say up to 10%. Register and check your cart." } },
      { '@type': 'Question', name: 'Is there a discount code for the ThinkPad X1 Carbon?', acceptedAnswer: { '@type': 'Answer', text: 'We found no verified one. The price depends on the generation and configuration, from ₹1,24,043 to ₹2,95,491 in our research, so compare the live price on Lenovo.com first.' } },
      { '@type': 'Question', name: 'Will cashback still work if I use a Lenovo promo code?', acceptedAnswer: { '@type': 'Answer', text: "PaisaWapas says cashback applies only to codes listed on its site and not to purchases in the Lenovo India mobile app. Read your cashback site's conditions before you pay." } },
      { '@type': 'Question', name: 'Is the Lenovo Outlet Store the same as new stock?', acceptedAnswer: { '@type': 'Answer', text: "Lenovo's homepage describes it as new and certified refurbished items with limited stock. Check the listing and its warranty." } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/lenovo-coupon-code#offerlist', name: 'Lenovo Coupon Codes & Offers', numberOfItems: lenovoOffers.length, itemListElement: lenovoOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...lenovoOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><LenovoStore /></Suspense>
    </>
  )
}
