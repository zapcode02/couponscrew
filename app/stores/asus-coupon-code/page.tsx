import type { Metadata } from 'next'
import { Suspense } from 'react'
import AsusStore from './_components/AsusStore'
import { ASUS_COUPONS } from './_components/asusCoupons'

const TITLE = 'ASUS Coupon Code: Up to 20% Off Sitewide | Dec 2026'
const DESCRIPTION = 'Get the latest ASUS Coupon Code and Discount Code with up to 20% off sitewide, 20% off the TUF Gaming A16, and 10% off selected products. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/asus-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/asus-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'ASUS Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const asusOffers = ASUS_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `ASUS ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/asus-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/asus-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/asus-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'ASUS Coupon Code', item: 'https://www.couponscrew.com/stores/asus-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/asus-coupon-code#brand', name: 'ASUS', url: 'https://www.asus.com/in/', sameAs: ['https://www.asus.com/in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/asus-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working ASUS coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'We could not verify one for India. ASUS mainly uses direct offers, student pricing and bank offers, so confirm the final price in the cart.' } },
      { '@type': 'Question', name: 'Does ASUS give a student discount in India?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. ASUS Campus Connect says students with an academic email address are entitled to a student discount.' } },
      { '@type': 'Question', name: 'Can I use two ASUS codes together?', acceptedAnswer: { '@type': 'Answer', text: "Trackers say ASUS generally allows only one coupon per order, so read each offer's terms." } },
      { '@type': 'Question', name: 'How much is the ASUS Zenbook 14 OLED in India?', acceptedAnswer: { '@type': 'Answer', text: 'The 2026 model starts at ₹1,15,990 at launch. An earlier model started at ₹89,990.' } },
      { '@type': 'Question', name: 'Is the ASUS ROG Phone sold in India?', acceptedAnswer: { '@type': 'Answer', text: 'Not every model. The ROG Phone 9 Pro is listed as not released in India, so check the specific model and whether the seller is official.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/asus-coupon-code#offerlist', name: 'ASUS Coupon Codes & Offers', numberOfItems: asusOffers.length, itemListElement: asusOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...asusOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><AsusStore /></Suspense>
    </>
  )
}
