import type { Metadata } from 'next'
import { Suspense } from 'react'
import PlumGoodnessStore from './_components/PlumGoodnessStore'
import { PLUMGOODNESS_COUPONS } from './_components/plumgoodnessCoupons'

const TITLE = 'Plum Goodness Coupon Code: Flat 40% OFF | Dec 2026'
const DESCRIPTION = "Find the latest Plum Goodness coupon code and discount code offers with flat 40% OFF on BodyLovin' & CeraSense kits, plus free gifts. Verified Dec 2026."
export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.couponscrew.com/stores/plumgoodness-coupon-code' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.couponscrew.com/stores/plumgoodness-coupon-code', siteName: 'CouponsCrew', type: 'website', locale: 'en_IN', images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Plum Goodness Coupon Code — CouponsCrew' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, site: '@couponscrew', creator: '@couponscrew', images: ['https://www.couponscrew.com/og-image.jpg'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const titleCase = (s: string) => s.toLowerCase().split(' ').map((w) => w === '&' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

const plumGoodnessOffers = PLUMGOODNESS_COUPONS.map((coupon) => ({
  '@type': 'Offer',
  name: `Plum Goodness ${titleCase(coupon.type)} ${coupon.badge}`,
  description: coupon.description,
  url: `https://www.couponscrew.com/stores/plumgoodness-coupon-code#${coupon.id}`,
  priceCurrency: 'INR',
  availability: 'https://schema.org/InStock',
  validThrough: '2026-12-31',
}))

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/stores/plumgoodness-coupon-code/#webpage',
      url: 'https://www.couponscrew.com/stores/plumgoodness-coupon-code',
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Stores', item: 'https://www.couponscrew.com/stores' },
          { '@type': 'ListItem', position: 3, name: 'Plum Goodness Coupon Code', item: 'https://www.couponscrew.com/stores/plumgoodness-coupon-code' },
        ],
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.couponscrew.com/stores/plumgoodness-coupon-code#brand',
      name: 'Plum Goodness',
      url: 'https://plumgoodness.com/',
      sameAs: ['https://plumgoodness.com/'],
    },
   {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/stores/plumgoodness-coupon-code#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'Is there a working Plum Goodness promo code today?', acceptedAnswer: { '@type': 'Answer', text: 'Offers change often. Check the dates on the offer cards on this page, then apply the code in your cart and see whether the total drops.' } },
        { '@type': 'Question', name: 'Does Plum Goodness have a Buy 2 Get 2 offer?', acceptedAnswer: { '@type': 'Answer', text: 'It has run Buy 2 Get 2 sales during major sale periods and anniversary events, but the offer is not permanent. Check the validity date before you build a cart.' } },
        { '@type': 'Question', name: 'Is Plum Goodness vegan and cruelty-free?', acceptedAnswer: { '@type': 'Answer', text: 'Plum says all its products are 100% vegan and 100% cruelty-free, and that it is PETA approved. Read each product page for the details.' } },
        { '@type': 'Question', name: 'Which Plum body wash suits dry skin?', acceptedAnswer: { '@type': 'Answer', text: "A cream-type shower wash such as the BodyLovin' range is a reasonable place to start, followed by a body lotion after the shower. Patch test first if your skin is sensitive." } },
        { '@type': 'Question', name: 'Can I use a code with free gifts?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the offer terms. Some free-gift offers apply on top of a code, and others do not.' } },
        { '@type': 'Question', name: 'Who owns Plum Goodness?', acceptedAnswer: { '@type': 'Answer', text: 'The brand is owned by Pureplay Skin Sciences (India) Pvt. Ltd, which also owns Phy.' } },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.couponscrew.com/stores/plumgoodness-coupon-code#offerlist',
      name: 'Plum Goodness Coupon Codes & Offers',
      numberOfItems: plumGoodnessOffers.length,
      itemListElement: plumGoodnessOffers.map((offer, index) => ({ '@type': 'ListItem', position: index + 1, item: offer })),
    },
    ...plumGoodnessOffers,
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}><PlumGoodnessStore /></Suspense>
    </>
  )
}
