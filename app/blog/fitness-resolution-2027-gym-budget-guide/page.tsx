import type { Metadata } from 'next'
import FitnessResolution from './_components/FitnessResolution'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: 'Fitness Resolution 2027: Gym Budget Guide for Beginners',
  description:
    'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
  keywords: [
    'fitness resolution 2027',
    'gym budget guide',
    'gym fees in India',
    'how to start gym for beginners',
    'home workout vs gym',
    'is protein powder necessary',
  ],
  alternates: {
    canonical: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
    languages: {
      'x-default': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
      'en-IN': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
    },
  },
  openGraph: {
    title: 'Fitness Resolution 2027: Gym Budget Guide for Beginners',
    description:
      'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
    url: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
    siteName: 'CouponsCrew',
    type: 'article',
    locale: 'en_IN',
    images: [
      {
        url: '/blog/fitness-resolution-2027-gym-budget-guide.webp',
        width: 1200,
        height: 630,
        alt: 'Fitness Resolution 2027: Gym Budget Guide — CouponsCrew',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fitness Resolution 2027: Gym Budget Guide for Beginners',
    description:
      'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['/blog/fitness-resolution-2027-gym-budget-guide.webp'],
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
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide#webpage',
      url: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
      name: 'Fitness Resolution 2027: Gym Budget Guide for Beginners',
      description:
        'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
      inLanguage: 'en-IN',
      isPartOf: {
        '@type': 'WebSite',
        '@id': 'https://www.couponscrew.com/#website',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
      },
      datePublished: '2026-12-31',
      dateModified: '2026-12-31',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.couponscrew.com/blog' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Fitness Resolution 2027',
            item: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
          },
        ],
      },
    },
    {
      '@type': 'BlogPosting',
      '@id': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide#blogposting',
      headline: 'Fitness Resolution 2027: A Budget Guide to Starting the Gym',
      description:
        'Start the gym in 2027 without overspending. Compare gym fees in India, home workout options, a beginner week plan, gear to buy and ways to save money.',
      image: {
        '@type': 'ImageObject',
        url: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide.webp',
        width: 1200,
        height: 630,
      },
      datePublished: '2026-12-31',
      dateModified: '2026-12-31',
      url: 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide',
      inLanguage: 'en-IN',
      about: {
        '@type': 'Thing',
        name: 'Gym Budget Guide India 2027',
      },
      author: {
        '@type': 'Organization',
        '@id': 'https://www.couponscrew.com/#organization',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://www.couponscrew.com/#organization',
        name: 'CouponsCrew',
        url: 'https://www.couponscrew.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.couponscrew.com/logo.png',
          width: 200,
          height: 60,
        },
      },
      isPartOf: {
        '@type': 'Blog',
        '@id': 'https://www.couponscrew.com/blog#blog',
        name: 'CouponsCrew Blog',
        url: 'https://www.couponscrew.com/blog',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide#webpage',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/blog/fitness-resolution-2027-gym-budget-guide#faqpage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How can I start the gym on a low budget?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Take a trial, pick a nearby budget gym with a short plan, and buy only shoes and basic clothes at first.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many days a week should a beginner go to the gym?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Two or three strength days with rest between them is a good start, with walking or other activity on other days.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much is a gym membership in India per month?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Budget neighbourhood gyms were listed at about ₹999 to ₹2,000 a month in a December 2026 survey, and chain plans cost more.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is home workout as good as the gym?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Home workouts can help you meet weekly activity goals. A gym makes it easier to add weight as you get stronger.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do beginners need protein powder?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most healthy beginners do not. ICMR-NIN advises getting protein from food.',
          },
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FitnessResolution />
    </>
  )
}
