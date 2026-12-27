import type { Metadata } from 'next'
import { Suspense } from 'react'
import PartnerWithUs from './_components/PartnerWithUs'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.couponscrew.com'),
  title: 'Partner With Us | List Your Brand on CouponsCrew',
  description: 'Work with CouponsCrew to put your coupons and offers in front of shoppers in India who are looking for ways to save. Send us your partnership enquiry.',
  alternates: {
    canonical: 'https://www.couponscrew.com/partner-with-us',
  },
  openGraph: {
    title: 'Partner With Us | List Your Brand on CouponsCrew',
    description: 'Work with CouponsCrew to put your coupons and offers in front of shoppers in India who are looking for ways to save. Send us your partnership enquiry.',
    url: 'https://www.couponscrew.com/partner-with-us',
    siteName: 'CouponsCrew',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://www.couponscrew.com/og-image.jpg', width: 1200, height: 630, alt: 'Partner With Us — CouponsCrew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Partner With Us | List Your Brand on CouponsCrew',
    description: 'Work with CouponsCrew to put your coupons and offers in front of shoppers in India who are looking for ways to save. Send us your partnership enquiry.',
    site: '@couponscrew',
    creator: '@couponscrew',
    images: ['https://www.couponscrew.com/og-image.jpg'],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  other: { 'geo.region': 'IN', 'geo.country': 'IN', language: 'en-IN' },
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/partner-with-us/#webpage',
      url: 'https://www.couponscrew.com/partner-with-us',
      name: 'Partner With Us | List Your Brand on CouponsCrew',
      description: 'Work with CouponsCrew to put your coupons and offers in front of shoppers in India who are looking for ways to save. Send us your partnership enquiry.',
      isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website', name: 'CouponsCrew', url: 'https://www.couponscrew.com' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Partner With Us', item: 'https://www.couponscrew.com/partner-with-us' },
        ],
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Suspense fallback={null}>
        <PartnerWithUs />
      </Suspense>
    </>
  )
}
