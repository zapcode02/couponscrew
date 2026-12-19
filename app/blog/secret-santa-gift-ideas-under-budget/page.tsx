import type { Metadata } from 'next'
import SecretSantaBlog from './_components/SecretSantaBlog'

const TITLE = 'Secret Santa Gift Ideas Under Budget in 2026 | CouponsCrew'
const DESCRIPTION = 'Budget Secret Santa gift ideas for colleagues, friends and family in India. See what to buy, what to avoid, and how to save with coupons before Christmas.'
const CANONICAL = 'https://www.couponscrew.com/blog/secret-santa-gift-ideas-under-budget'
const OG_IMAGE = 'https://res.cloudinary.com/dqjlffxja/image/upload/v1797698586/Secret_Santa_Gifts_Under_Budget_ahphky.webp'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'secret santa gift ideas under budget',
    'secret santa gifts for colleagues',
    'budget secret santa gifts India',
    'last minute secret santa gifts',
    'funny secret santa gifts',
    'secret santa gifts for him',
    'secret santa gifts for her',
  ],
  alternates: {
    canonical: CANONICAL,
    languages: {
      'x-default': CANONICAL,
      'en-IN': CANONICAL,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'CouponsCrew',
    type: 'article',
    locale: 'en_IN',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Small wrapped Secret Santa gifts with a handwritten note on a table' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@couponscrew',
    creator: '@couponscrew',
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'IN',
    'geo.country': 'IN',
    language: 'en-IN',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      headline: 'Secret Santa Gift Ideas Under Budget in 2026',
      description: DESCRIPTION,
      datePublished: '2026-12-19',
      dateModified: '2026-12-19',
      url: CANONICAL,
      image: OG_IMAGE,
      inLanguage: 'en-IN',
      author: {
        '@type': 'Organization',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
      },
      publisher: {
        '@type': 'Organization',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.couponscrew.com/og-image.jpg',
        },
      },
      isPartOf: {
        '@type': 'Blog',
        '@id': 'https://www.couponscrew.com/blog',
        name: 'CouponsCrew Blog',
        url: 'https://www.couponscrew.com/blog',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.couponscrew.com/blog' },
        { '@type': 'ListItem', position: 3, name: 'Secret Santa Gift Ideas Under Budget in 2026', item: CANONICAL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is a good budget for a Secret Santa gift in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'There is no fixed amount. The organiser or group sets it, so ask before you shop and count delivery and wrapping inside it. Everyone usually follows the same limit, which keeps the exchange fair.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is a safe Secret Santa gift for someone you do not know?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A mug, a notebook, a snack box, a small desk plant or a mildly scented candle. These suit almost anyone and rarely cause awkward moments.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are some funny Secret Santa gifts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Quirky stationery, a funny mug, a card game or a stress ball. Keep the humour about shared situations, like Monday meetings or exam week, not about the person.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use coupons to buy Secret Santa gifts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Check the store\'s coupon page before checkout, such as Amazon or Flipkart, and confirm the final price at the payment step, since offers can change or carry conditions.',
          },
        },
        {
          '@type': 'Question',
          name: 'When is Secret Santa usually held?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Around Christmas, often in the last working days before it. Christmas falls on a Friday in 2026, so check with your organiser whether the exchange is earlier in the week.',
          },
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SecretSantaBlog />
    </>
  )
}
