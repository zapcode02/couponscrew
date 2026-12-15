import type { Metadata } from 'next'
import { Suspense } from 'react'
import HonorStore from './_components/HonorStore'
import { HONOR_COUPONS } from './_components/honorCoupons'

const TITLE = 'Honor Coupon Code: Up to 60% Off Smart Bands | Dec 2026'
const DESCRIPTION = 'Save with a Honor Coupon Code and Honor Discount Code to get up to 60% off Smart Bands and 50% off Honor Watch Magic. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/honor-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/honor-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'HONOR Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const honorOffers = HONOR_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `HONOR ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/honor-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/honor-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/honor-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'HONOR Coupon Code', item: 'https://www.couponscrew.com/stores/honor-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/honor-coupon-code#brand', name: 'HONOR', url: 'https://www.honor.com/in/', sameAs: ['https://www.honor.com/in/'] },
    
    
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/honor-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working HONOR coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'We could not verify a public HONOR coupon code for India. Offers usually come as marketplace coupons, bank discounts and launch pricing, so confirm the final price in the cart.' } },
      { '@type': 'Question', name: 'Does HONOR have a student discount?', acceptedAnswer: { '@type': 'Answer', text: "Honor's UK and Malaysia stores list student offers. We did not find a confirmed Indian student program." } },
      { '@type': 'Question', name: 'Can I use an HONOR promo code from a UK site on an Indian order?', acceptedAnswer: { '@type': 'Answer', text: 'No. Those codes are for the UK store and priced in pounds.' } },
      { '@type': 'Question', name: 'How much did the Honor 90 cost in India?', acceptedAnswer: { '@type': 'Answer', text: 'It launched at ₹37,999 and ₹39,999, and the launch coupon and bank offer brought those to ₹29,999 and ₹31,999.' } },
      { '@type': 'Question', name: 'Is the Honor Watch GT 2 a Honor product?', acceptedAnswer: { '@type': 'Answer', text: 'No. The Watch GT 2 and GT 2 Pro are Huawei watches.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/honor-coupon-code#offerlist', name: 'HONOR Coupon Codes & Offers', numberOfItems: honorOffers.length, itemListElement: honorOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...honorOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><HonorStore /></Suspense>
    </>
  )
}
