import type { Metadata } from 'next'
import { Suspense } from 'react'
import NetflixStore from './_components/NetflixStore'
import { NETFLIX_COUPONS } from './_components/netflixCoupons'

const TITLE = 'Netflix Promo Code: Plans from ₹149/Month | Dec 2026'
const DESCRIPTION = 'Get the latest Netflix promo code offers with plans from ₹149/month, Standard at ₹499, and Premium at ₹649. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/netflix-promo-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/netflix-promo-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Netflix Promo Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const netflixOffers = NETFLIX_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Netflix ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/netflix-promo-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/netflix-promo-code/#webpage', url: 'https://www.couponscrew.com/stores/netflix-promo-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Netflix Promo Code', item: 'https://www.couponscrew.com/stores/netflix-promo-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/netflix-promo-code#brand', name: 'Netflix', url: 'https://www.netflix.com/in/', sameAs: ['https://www.netflix.com/in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/netflix-promo-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Does Netflix have a coupon code right now?', acceptedAnswer: { '@type': 'Answer', text: 'Netflix promo codes come through promotions and partners, so which ones are active depends on your account and region. Check the offer cards on this page against the Netflix redeem page.' } },
      { '@type': 'Question', name: 'Why is my Netflix promo code not working?', acceptedAnswer: { '@type': 'Answer', text: 'The usual reasons are an expired offer, a code meant for new members only, a partner link pasted into the code box, or a gift card that has not been activated yet. Redeem at netflix.com/redeem and read the message it shows.' } },
      { '@type': 'Question', name: 'Can I get a Netflix membership free with Jio, Airtel or Vi?', acceptedAnswer: { '@type': 'Answer', text: 'Some plans from these operators include a Netflix subscription at no extra charge, usually on the Mobile or Basic tier. It lasts only while the plan is active, so check the plan details on the operator\'s page.' } },
      { '@type': 'Question', name: 'Does Netflix have a yearly plan in India?', acceptedAnswer: { '@type': 'Answer', text: 'No. Netflix bills monthly in India. Telecom packs with 84-day validity bundle Netflix for that period, which is the closest thing to a longer term.' } },
      { '@type': 'Question', name: 'Which Netflix plan do I need to watch in 4K?', acceptedAnswer: { '@type': 'Answer', text: 'Premium is the plan with 4K and HDR. Standard is Full HD, and Basic is 720p.' } },
      { '@type': 'Question', name: 'Is Stranger Things still being made?', acceptedAnswer: { '@type': 'Answer', text: 'No. Season 5 was the final season, and every episode is now on Netflix.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/netflix-promo-code#offerlist', name: 'Netflix Promo Codes & Subscription Deals', numberOfItems: netflixOffers.length, itemListElement: netflixOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...netflixOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><NetflixStore /></Suspense>
    </>
  )
}
