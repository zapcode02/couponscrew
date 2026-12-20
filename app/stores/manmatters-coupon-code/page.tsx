import type { Metadata } from 'next'
import { Suspense } from 'react'
import ManMattersStore from './_components/ManMattersStore'
import { MANMATTERS_COUPONS } from './_components/manmattersCoupons'

const TITLE = 'Man Matters Coupon Code: Up to 30% Off Hair Care | Dec 2026'
const DESCRIPTION = 'Use the latest Man Matters coupon code and Man Matters promo code to save up to 30% on hair care kits and Biotin Hair Gummies. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/manmatters-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/manmatters-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Man Matters Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const manmattersOffers = MANMATTERS_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Man Matters ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/manmatters-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/manmatters-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/manmatters-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Man Matters Coupon Code', item: 'https://www.couponscrew.com/stores/manmatters-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/manmatters-coupon-code#brand', name: 'Man Matters', url: 'https://manmatters.com/', sameAs: ['https://manmatters.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/manmatters-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Manmatters promo code today?', acceptedAnswer: { '@type': 'Answer', text: 'Offers expire quickly. Check the dates on the offer cards on this page, then apply the code in your cart and see whether the total drops.' } },
      { '@type': 'Question', name: 'Where do I enter a Man Matters discount code?', acceptedAnswer: { '@type': 'Answer', text: 'Enter it in the coupon box at the cart or checkout page, then apply it and check the total.' } },
      { '@type': 'Question', name: 'Does a coupon work on prescription products?', acceptedAnswer: { '@type': 'Answer', text: 'Sometimes it does and sometimes it does not. Read the offer terms, since many percentage offers leave out prescription items.' } },
      { '@type': 'Question', name: 'Is minoxidil safe to use without a doctor?', acceptedAnswer: { '@type': 'Answer', text: "Man Matters sells minoxidil solutions as prescription items, so a doctor should decide whether and how to use them. Do not use it on someone else's advice or on a friend's bottle." } },
      { '@type': 'Question', name: 'Is the hair tonic the same as minoxidil?', acceptedAnswer: { '@type': 'Answer', text: 'No. The hair tonic is a cosmetic product, and minoxidil is a medicine, so they are different and should not be swapped.' } },
      { '@type': 'Question', name: 'Who owns Man Matters?', acceptedAnswer: { '@type': 'Answer', text: 'Mosaic Wellness owns the brand, along with Be Bodywise and Little Joys.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/manmatters-coupon-code#offerlist', name: 'Man Matters Coupon Codes & Offers', numberOfItems: manmattersOffers.length, itemListElement: manmattersOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...manmattersOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><ManMattersStore /></Suspense>
    </>
  )
}
