import type { Metadata } from 'next'
import { Suspense } from 'react'
import HuaweiStore from './_components/HuaweiStore'
import { HUAWEI_COUPONS } from './_components/huaweiCoupons'

const TITLE = 'Huawei Coupon Code: Save RM 1,100 on Pura 70 Pro | Dec 2026'
const DESCRIPTION = 'Grab a Huawei coupon code and Huawei discount code to save RM 1,100 on the Pura 70 Pro or get an extra 10% off selected products. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/huawei-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/huawei-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Huawei Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const huaweiOffers = HUAWEI_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Huawei ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/huawei-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/huawei-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/huawei-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Huawei Coupon Code', item: 'https://www.couponscrew.com/stores/huawei-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/huawei-coupon-code#brand', name: 'Huawei', url: 'https://consumer.huawei.com/in/', sameAs: ['https://consumer.huawei.com/in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/huawei-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Huawei coupon code for India?', acceptedAnswer: { '@type': 'Answer', text: "We could not verify one. Offers usually come as sale prices, bank discounts and coupon cards on the seller's page, so confirm the final price in the cart." } },
      { '@type': 'Question', name: 'Does Huawei sell phones in India?', acceptedAnswer: { '@type': 'Answer', text: 'Not new ones. Huawei has not launched smartphones in India since 2020, and its current Indian range is earbuds, bands, watches and tablets.' } },
      { '@type': 'Question', name: 'Where does Huawei sell in India?', acceptedAnswer: { '@type': 'Answer', text: 'The recent launches, such as the MatePad SE 11 and MatePad 11.5, were exclusive to Flipkart.' } },
      { '@type': 'Question', name: 'Can I use a Huawei coupon from a UK or South African site in India?', acceptedAnswer: { '@type': 'Answer', text: "No. Official Huawei vouchers are tied to a specific country's store and dates." } },
      { '@type': 'Question', name: 'How much are Huawei FreeBuds in India?', acceptedAnswer: { '@type': 'Answer', text: 'Price trackers list the FreeBuds SE 4 at ₹4,799 and the FreeBuds 7i at ₹8,799 (June 2026), so compare those with the live listing.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/huawei-coupon-code#offerlist', name: 'Huawei Coupon Codes & Offers', numberOfItems: huaweiOffers.length, itemListElement: huaweiOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...huaweiOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><HuaweiStore /></Suspense>
    </>
  )
}
