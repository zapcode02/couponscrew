import type { Metadata } from 'next'
import { Suspense } from 'react'
import BurgerKingStore from './_components/BurgerKingStore'
import { BURGERKING_COUPONS } from './_components/burgerkingCoupons'

const TITLE = 'Burger King Coupon Code: Up to 38% Off Super Saver Meals | Dec 2026'
const DESCRIPTION = 'Use the latest Burger King coupon code and Burger King discount code to save up to 38% on Super Saver Meals and get free Large Fries in Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/burgerking-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/burgerking-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Burger King Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const burgerkingOffers = BURGERKING_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Burger King ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/burgerking-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/burgerking-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/burgerking-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Burger King Coupon Code', item: 'https://www.couponscrew.com/stores/burgerking-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/burgerking-coupon-code#brand', name: 'Burger King', url: 'https://www.burgerking.in/', sameAs: ['https://www.burgerking.in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/burgerking-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working code today?', acceptedAnswer: { '@type': 'Answer', text: 'Burger King India mixes app deals with some code-based offers, and validity changes often. Check the dates on each offer card on this page against your cart.' } },
      { '@type': 'Question', name: 'Where do I apply a Burger King offer?', acceptedAnswer: { '@type': 'Answer', text: 'In the cart of the Burger King India app, under the offers or coupons section. Select the offer or enter its code, then check the total.' } },
      { '@type': 'Question', name: 'Does a Burger King gift card work in India?', acceptedAnswer: { '@type': 'Answer', text: 'Gift cards sold online to Indian buyers are commonly US cards, meant for restaurants in the United States and Canada. Confirm the country of use before buying.' } },
      { '@type': 'Question', name: 'Why does my voucher not work on delivery?', acceptedAnswer: { '@type': 'Answer', text: 'Some Burger King India vouchers are limited to dine-in and takeaway. A past voucher said so in its terms, and the same limit could apply to yours.' } },
      { '@type': 'Question', name: 'Is Burger King Camp in Pune the same as the Burger King chain?', acceptedAnswer: { '@type': 'Answer', text: 'No. It is a separate Pune restaurant that has used the name since the early 1990s. The chain\'s app and codes do not apply there.' } },
      { '@type': 'Question', name: 'Can I use Burger King offers at a BK Café?', acceptedAnswer: { '@type': 'Answer', text: 'BK Café sits inside Burger King restaurants, but offers can be item-specific. Check whether the offer includes beverages before you order.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/burgerking-coupon-code#offerlist', name: 'Burger King Coupon Codes & Offers', numberOfItems: burgerkingOffers.length, itemListElement: burgerkingOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...burgerkingOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><BurgerKingStore /></Suspense>
    </>
  )
}
