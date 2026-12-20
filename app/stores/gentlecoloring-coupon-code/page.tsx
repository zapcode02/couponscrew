import type { Metadata } from 'next'
import { Suspense } from 'react'
import GentlecoloringStore from './_components/GentlecoloringStore'
import { GENTLECOLORING_COUPONS } from './_components/gentlecoloringCoupons'

const TITLE = 'Gentle Coloring Promo Code: Save 21% on Coloring Books | Dec 2026'
const DESCRIPTION = 'Use the latest Gentle Coloring promo code and Gentle Coloring discount code to save up to 21% on coloring books and 20% on printable PDFs. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Gentlecoloring Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const gentlecoloringOffers = GENTLECOLORING_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Gentlecoloring ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/gentlecoloring-coupon-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code/#webpage', url: 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Gentlecoloring Coupon Code', item: 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code#brand', name: 'Gentlecoloring', url: 'https://www.gentlecoloring.com/', sameAs: ['https://www.gentlecoloring.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Gentlecoloring promo code today?', acceptedAnswer: { '@type': 'Answer', text: 'None is listed on the store. The only saving we found is the Winter Sale price, which applies on the book pages without a code. Offers can change, so check the book page again before you pay.' } },
      { '@type': 'Question', name: 'Where do I enter a Gentlecoloring discount code?', acceptedAnswer: { '@type': 'Answer', text: 'If a code box appears at checkout, enter the code there and apply it. If no box appears, no code can be used on that order.' } },
      { '@type': 'Question', name: 'Does Gentle Coloring have a subscription?', acceptedAnswer: { '@type': 'Answer', text: 'No subscription plan is mentioned on the store. You buy each book once.' } },
      { '@type': 'Question', name: 'Can I get a refund on a PDF?', acceptedAnswer: { '@type': 'Answer', text: 'You can cancel a PDF within 14 calendar days if you have not downloaded it. After download, a change-of-mind refund is not available, but a faulty file is covered.' } },
      { '@type': 'Question', name: 'Is the Winter Sale permanent?', acceptedAnswer: { '@type': 'Answer', text: 'It is described as a Winter Sale, so assume it is temporary and check the regular prices in the table above if it ends.' } },
      { '@type': 'Question', name: 'Does Gentle Coloring ship paperbacks to India?', acceptedAnswer: { '@type': 'Answer', text: 'The store does not confirm India in its shipping policy, so look at the delivery cost at checkout before ordering.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/gentlecoloring-coupon-code#offerlist', name: 'Gentlecoloring Coupon Codes & Offers', numberOfItems: gentlecoloringOffers.length, itemListElement: gentlecoloringOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...gentlecoloringOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><GentlecoloringStore /></Suspense>
    </>
  )
}
