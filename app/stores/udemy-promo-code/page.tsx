import type { Metadata } from 'next'
import { Suspense } from 'react'
import UdemyStore from './_components/UdemyStore'
import { UDEMY_COUPONS } from './_components/udemyCoupons'

const TITLE = 'Udemy Promo Code: Up to 86% OFF Course Bundles | Dec 2026'
const DESCRIPTION = 'Grab the latest Udemy promo code and discount code to save up to 86% on Angular & React bundles or 85% on AI courses. Verified Dec 2026 deals.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/udemy-promo-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/udemy-promo-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Udemy Promo Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const udemyOffers = UDEMY_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Udemy ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/udemy-promo-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/udemy-promo-code/#webpage', url: 'https://www.couponscrew.com/stores/udemy-promo-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Udemy Promo Code', item: 'https://www.couponscrew.com/stores/udemy-promo-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/udemy-promo-code#brand', name: 'Udemy', url: 'https://www.udemy.com/', sameAs: ['https://www.udemy.com/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/udemy-promo-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working Udemy code today?', acceptedAnswer: { '@type': 'Answer', text: 'Udemy codes expire, and instructor coupons often run for a short window. Check the dates on the offer cards on this page and then test the code in your cart.' } },
      { '@type': 'Question', name: 'Where do I enter a Udemy coupon code?', acceptedAnswer: { '@type': 'Answer', text: 'In the shopping cart, in the box labelled Enter Coupon, then click Apply. Use the website, not the mobile app.' } },
      { '@type': 'Question', name: 'Why is my Udemy code not working?', acceptedAnswer: { '@type': 'Answer', text: 'The most common reasons are that the code has expired, the course is not part of the promotion, or the code needs to be applied through the link the instructor shared.' } },
      { '@type': 'Question', name: 'Is a Udemy voucher code the same as a coupon?', acceptedAnswer: { '@type': 'Answer', text: 'No. A gift code or credit is redeemed to your account, and an exam voucher is for a certification exam, while a coupon lowers the price of a course.' } },
      { '@type': 'Question', name: 'How much does Udemy Business cost?', acceptedAnswer: { '@type': 'Answer', text: 'Udemy lists its Team plan at $30 per user per month, billed annually, and prices the Enterprise plan through sales. Check the current page, because the group size and price vary by region.' } },
      { '@type': 'Question', name: 'Can I use a personal Udemy code on my company\'s Udemy account?', acceptedAnswer: { '@type': 'Answer', text: 'Generally no. Employer accounts are managed by your company\'s administrator and are separate from the consumer site.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/udemy-promo-code#offerlist', name: 'Udemy Promo Codes & Offers', numberOfItems: udemyOffers.length, itemListElement: udemyOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...udemyOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><UdemyStore /></Suspense>
    </>
  )
}
