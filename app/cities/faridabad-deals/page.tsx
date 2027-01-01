import type { Metadata } from 'next'
import FaridabadOffers from './_components/FaridabadOffers'

const siteUrl = 'https://www.couponscrew.com'
const url = `${siteUrl}/cities/faridabad-deals`
const title = 'Coupons and Offers in Faridabad | CouponsCrew'
const description =
  'Find coupons and offers in Faridabad. Check if a code covers your area and save smartly on food, grocery, rides, shopping and travel.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: title },
  description,
  alternates: {
    canonical: url,
    languages: { 'en-IN': url, 'x-default': url },
  },
  openGraph: {
    type: 'website',
    url,
    siteName: 'CouponsCrew',
    locale: 'en_IN',
    title,
    description,
  },
  twitter: {
    card: 'summary',
    title,
    description,
    site: '@couponscrew',
    creator: '@couponscrew',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

// Ye FAQs page par bhi exactly yahi dikhne chahiye
const faqs = [
  {
    q: 'Do online coupon codes work in Faridabad?',
    a: 'Many codes that are valid across India also work in Faridabad. Food, grocery, ride and home service offers can depend on your exact address, so check the terms and enter your pincode first.',
  },
  {
    q: 'Why does an offer show in Delhi but not in Faridabad?',
    a: 'Brands can limit an offer to certain cities, outlets or delivery zones. Being part of the Delhi NCR region does not guarantee that a Delhi offer applies in Faridabad.',
  },
  {
    q: 'Can I use offers in Greater Faridabad and Ballabgarh?',
    a: "It depends on the brand's service coverage. Enter the exact delivery or pickup address on the app or website and see whether the offer still applies at checkout.",
  },
  {
    q: 'What should I check before using a coupon?',
    a: 'Read the expiry, minimum order value, user eligibility, payment method, excluded items and location conditions. Then compare the final payable amount.',
  },
  {
    q: 'Why is my coupon code not working?',
    a: 'The code may have expired, your cart may be below the minimum value, the offer may be for new users, or your area or product may be excluded.',
  },
  {
    q: 'What if I find an expired or incorrect offer?',
    a: 'Tell us through the feedback page. Mention the code, your area and the message shown at checkout.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Coupons and offers in Faridabad',
      description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'CouponsCrew',
        url: siteUrl,
      },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      about: { '@type': 'City', name: 'Faridabad' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Cities', item: `${siteUrl}/cities` },
        { '@type': 'ListItem', position: 3, name: 'Faridabad', item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <FaridabadOffers />
    </>
  )
}