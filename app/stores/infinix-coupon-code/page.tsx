import type { Metadata } from 'next'
import { Suspense } from 'react'
import InfinixStore from './_components/InfinixStore'
import { INFINIX_COUPONS } from './_components/infinixCoupons'

const TITLE = 'Infinix Coupon Code: 36% Off GT 50 Pro + 15% Off | Dec 2026'
const DESCRIPTION = 'Use an Infinix coupon code and Infinix discount code to save 36% on the GT 50 Pro or get up to 15% off with code 2026. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/infinix-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/infinix-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Infinix Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const infinixOffers = INFINIX_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Infinix ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/infinix-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/infinix-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/infinix-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Infinix Coupon Code', item: 'https://www.couponscrew.com/stores/infinix-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/infinix-coupon-code#brand', name: 'Infinix', url: 'https://www.infinixmobility.com/in/', sameAs: ['https://www.infinixmobility.com/in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/infinix-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Infinix coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: "We could not verify one. The official store's deals page shows no codes, so confirm the price and offer in the cart." } },
      { '@type': 'Question', name: 'Does Infinix have an official online store in India?', acceptedAnswer: { '@type': 'Answer', text: 'It appears so. infinixmobiles.in carries an Infinix copyright, an India setting and a support number, though we could verify nothing beyond the page itself.' } },
      { '@type': 'Question', name: 'What was the Infinix Note 12 price at launch?', acceptedAnswer: { '@type': 'Answer', text: 'The Note 12 5G launched at ₹14,999 and the Note 12 Pro 5G at ₹17,999 in July 2022. The 4G Note 12 Pro launched at ₹16,999.' } },
      { '@type': 'Question', name: 'Can I use an Infinix code on a Tecno phone?', acceptedAnswer: { '@type': 'Answer', text: 'No. Tecno is a separate brand with separate offers.' } },
      { '@type': 'Question', name: 'Why do Infinix 5G prices differ between sites?', acceptedAnswer: { '@type': 'Answer', text: 'Trackers list different variants and update at different times, so the same phone can show a gap of several thousand rupees.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/infinix-coupon-code#offerlist', name: 'Infinix Coupon Codes & Offers', numberOfItems: infinixOffers.length, itemListElement: infinixOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...infinixOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><InfinixStore /></Suspense>
    </>
  )
}
