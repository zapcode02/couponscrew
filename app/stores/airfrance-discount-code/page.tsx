import type { Metadata } from 'next'
import { Suspense } from 'react'
import AirFranceStore from './_components/AirFranceStore'
import { AIR_FRANCE_COUPONS } from './_components/airFranceCoupons'

const TITLE = 'Air France Promo Code – Get Up to 20% Off Flight Bookings  | Dec 2026'
const DESCRIPTION = 'Book with an Air France Promo Code and Air France Discount Code to save up to 25% on flight tickets or $55 off eligible bookings. Verified deals for Dec 2026.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/airfrance-discount-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/airfrance-discount-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Air France Discount Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const airFranceOffers = AIR_FRANCE_COUPONS.map((coupon) => ({
  '@type': 'Offer', name: `Air France ${titleCase(coupon.type)} ${coupon.badge}`, description: coupon.description,
  url: `https://www.couponscrew.com/stores/airfrance-discount-code#${coupon.id}`,
  priceCurrency: 'INR', availability: 'https://schema.org/InStock', validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': 'https://www.couponscrew.com/stores/airfrance-discount-code/#webpage', url: 'https://www.couponscrew.com/stores/airfrance-discount-code', name: TITLE, description: DESCRIPTION, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' }, breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' }, { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' }, { '@type': 'ListItem', position: 3, name: 'Air France Discount Code', item: 'https://www.couponscrew.com/stores/airfrance-discount-code' } ] } },
    { '@type': 'Organization', '@id': 'https://www.couponscrew.com/stores/airfrance-discount-code#brand', name: 'Air France', url: 'https://www.airfrance.co.in/', sameAs: ['https://www.airfrance.co.in/'] },
    { '@type': 'FAQPage', '@id': 'https://www.couponscrew.com/stores/airfrance-discount-code#faqpage', mainEntity: [
      { '@type': 'Question', name: 'Is there a working code today?', acceptedAnswer: { '@type': 'Answer', text: 'Air France issues time-limited codes, and each one has its own booking and travel dates. Check the offer cards on this page against the dates on your own search.' } },
      { '@type': 'Question', name: 'Where do I enter an Air France promo code?', acceptedAnswer: { '@type': 'Answer', text: 'Enter it on the payment page, in the field for a discount code, voucher or gift card, then press Apply. Do this before you pay.' } },
      { '@type': 'Question', name: 'Can I use a code on a ticket bought with miles?', acceptedAnswer: { '@type': 'Answer', text: 'No. Air France\'s terms for past codes excluded reward tickets.' } },
      { '@type': 'Question', name: 'Is there an Air France student discount code?', acceptedAnswer: { '@type': 'Answer', text: 'No. Air France offers Youth fares for ages 12 to 24 and Student fares for ages 18 to 29, both chosen as the passenger type when you search.' } },
      { '@type': 'Question', name: 'Does Air France have a low-cost airline?', acceptedAnswer: { '@type': 'Answer', text: 'Not under its own name. Its group sister Transavia France is the low-cost brand, and the Joon airline closed in 2019.' } },
      { '@type': 'Question', name: 'Can I use an Air France code on a Delta flight?', acceptedAnswer: { '@type': 'Answer', text: 'Past codes covered flights operated by Air France and KLM, so a Delta-operated segment may not qualify. Read the terms of the specific offer.' } },
    ] },
    { '@type': 'ItemList', '@id': 'https://www.couponscrew.com/stores/airfrance-discount-code#offerlist', name: 'Air France Discount Codes & Flight Deals', numberOfItems: airFranceOffers.length, itemListElement: airFranceOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })) },
    ...airFranceOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><AirFranceStore /></Suspense>
    </>
  )
}
