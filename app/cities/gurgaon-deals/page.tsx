import type { Metadata } from 'next'
import GurgaonOffers from './_components/GurgaonOffers'

const siteUrl = 'https://www.couponscrew.com'
const url = `${siteUrl}/cities/gurgaon-deals`
const title = 'Gurgaon Coupons and Offers (Gurugram) | CouponsCrew'
const description =
  'Find coupons and offers in Gurgaon. Check if a code works in your sector and save smartly on food, rides, grocery, fitness, shopping and travel.'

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
    q: 'Are offers for Gurgaon and Gurugram the same?',
    a: 'Yes, both names refer to the same city. Some apps and offer terms use Gurugram and others use Gurgaon, so check for either name.',
  },
  {
    q: 'Do Delhi offers work in Gurgaon?',
    a: 'Not always. A brand may treat Delhi, Delhi NCR and Gurgaon differently. Read the location terms and confirm that the code applies to your address.',
  },
  {
    q: 'Why does a code work at my office but not at home?',
    a: 'Some offers depend on the delivery address, outlet or service zone. Your office and home may fall in different zones, so check the offer again after changing the address.',
  },
  {
    q: 'Can I use these offers in Sohna Road, New Gurgaon or Manesar?',
    a: "It depends on each brand's coverage. Enter the exact address or pincode on the app or website before you count on a discount.",
  },
  {
    q: 'Is a bigger discount always the better deal?',
    a: 'No. Compare the final amount after delivery, platform, surge and convenience charges. A smaller discount with lower fees can cost less.',
  },
  {
    q: 'How do I report an offer that does not work?',
    a: 'Use the feedback page and share the code, your sector or area and the checkout message.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Coupons and offers in Gurgaon (Gurugram)',
      description,
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'CouponsCrew',
        url: siteUrl,
      },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      about: { '@type': 'City', name: 'Gurugram', alternateName: 'Gurgaon' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Cities', item: `${siteUrl}/cities` },
        { '@type': 'ListItem', position: 3, name: 'Gurgaon', item: url },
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
      <GurgaonOffers />
    </>
  )
}