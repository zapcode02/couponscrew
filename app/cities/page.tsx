import type { Metadata } from 'next'
import CitiesHub from './_components/CitiesHub'

const siteUrl = 'https://www.couponscrew.com'
const url = `${siteUrl}/cities`
const title = 'City-Wise Coupons & Offers in India | CouponsCrew'
const description =
  'Find coupons and offers by city in India. Check where a code works, compare terms and save on food, grocery, rides, travel and fashion.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: title },
  description,
  alternates: { canonical: url },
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

// Page par jo cities dikh rahi hain, wahi yahan rakho
const cities = [
  'Ahmedabad', 'Bengaluru', 'Bhopal', 'Chandigarh', 'Chennai', 'Coimbatore',
  'Delhi', 'Goa', 'Gurugram', 'Guwahati', 'Hyderabad', 'Kolkata', 'Lucknow',
  'Madurai', 'Mumbai', 'Mysuru', 'Pondicherry', 'Pune', 'Rajkot',
  'Thiruvananthapuram', 'Visakhapatnam',
]

// Ye text page par dikhne wale FAQs se same hona chahiye
const faqs = [
  {
    q: 'Are the coupons on CouponsCrew different for every city?',
    a: 'Not always. Many online codes work across India. City limits usually apply to food, grocery, rides, broadband, dining and movie bookings, where the service depends on your location. The offer terms tell you where it is valid.',
  },
  {
    q: 'How do I know if an offer works in my city?',
    a: "Set your delivery address or pickup point on the brand's app or website, then apply the code at checkout. If the platform rejects it, read the terms for location, minimum order and user eligibility.",
  },
  {
    q: 'Why is my promo code not working?',
    a: 'Common reasons are an expired offer, a cart below the minimum value, a new-user-only condition, an unsupported payment method, excluded products or an area the offer does not cover.',
  },
  {
    q: 'Does CouponsCrew charge for using coupons?',
    a: 'Browsing offers on CouponsCrew is free. You pay the brand or seller for what you buy, at the price shown on their checkout page.',
  },
  {
    q: 'Can I use two coupons on the same order?',
    a: 'Most checkouts accept one promo code per order. A bank or wallet offer may sometimes apply along with a code, if the terms of both allow it.',
  },
  {
    q: 'My city is not listed. Can I still use the offers?',
    a: "Yes, for online offers that deliver to or serve your address. Open the store page, check the terms and confirm your pincode on the brand's platform.",
  },
  {
    q: 'Can I use a city offer while travelling?',
    a: 'Location-based offers usually follow the address or booking city you select. Change the location on the app and check whether the same offer still appears.',
  },
  {
    q: 'How can I report an expired or incorrect offer?',
    a: 'Use the feedback page and mention the store, the code, your city and the message you saw at checkout.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Coupons and offers by city in India',
      description,
      inLanguage: 'en-IN',
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#cities` },
    },
    {
      '@type': 'ItemList',
      '@id': `${url}#cities`,
      numberOfItems: cities.length,
      itemListElement: cities.map((name, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Cities', item: url },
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
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />
      <CitiesHub />
    </>
  )
}