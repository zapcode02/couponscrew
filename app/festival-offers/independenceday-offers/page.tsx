import type { Metadata } from 'next';
import IndependenceDayOffers from './_components/IndependenceDayOffers';

export const metadata: Metadata = {
  title: 'Independence Day Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Independence Day 2026 offers, deals and coupon codes. August 15, 2026. Up to 75% off on electronics, fashion and beauty from Amazon, Flipkart, Myntra and Nykaa.',
  keywords: ['independence day offers 2026', 'independence day sale', 'august 15 sale 2026', 'independence day coupon codes', 'freedom sale amazon', 'independence day discounts india'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/independenceday-offers' },
  openGraph: {
    title: 'Independence Day Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Independence Day 2026 offers, deals and coupon codes. August 15, 2026. Up to 75% off from Amazon, Flipkart, Myntra and Nykaa.',
    url: 'https://www.couponscrew.com/festival-offers/independenceday-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520026/Independence_Day_n26s4q.webp', width: 1200, height: 630, alt: 'Independence Day Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Independence Day Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Independence Day 2026 offers, deals and coupon codes. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520026/Independence_Day_n26s4q.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function IndependenceDayOffersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/independenceday-offers#webpage',
        url: 'https://www.couponscrew.com/festival-offers/independenceday-offers',
        name: 'Independence Day Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
        description: 'Find the best Independence Day 2026 offers, deals and coupon codes. August 15, 2026.',
        datePublished: '2026-08-15',
        dateModified: '2026-08-15',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/independenceday-offers#collection',
        name: 'Independence Day Offers 2026',
        description: 'A curated collection of the best Independence Day 2026 deals and coupon codes from Amazon, Flipkart, Myntra, Nykaa and Puma.',
        url: 'https://www.couponscrew.com/festival-offers/independenceday-offers',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/independenceday-offers#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Independence Day Offers 2026', item: 'https://www.couponscrew.com/festival-offers/independenceday-offers' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/independenceday-offers#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is Independence Day 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Independence Day in India falls on Sunday, August 15, 2027. The date is the same every year.' } },
            { '@type': 'Question', name: 'When does the Independence Day 2027 sale start?', acceptedAnswer: { '@type': 'Answer', text: 'Most platforms start their sales in the week before August 15, and some begin earlier with early access. Each store announces its own dates, so check the store page.' } },
            { '@type': 'Question', name: 'What is the Freedom Sale?', acceptedAnswer: { '@type': 'Answer', text: 'Freedom Sale is a common name for the sales that stores run around Independence Day. It is not a single event, and each store sets its own dates and terms.' } },
            { '@type': 'Question', name: 'Is Independence Day a national holiday?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. August 15 is a national holiday in India, and government offices, schools, and banks are closed. In 2027 it falls on a Sunday.' } },
            { '@type': 'Question', name: 'Is Independence Day the same as the US 4th of July?', acceptedAnswer: { '@type': 'Answer', text: 'No. India celebrates its Independence Day on August 15, and the United States celebrates its Independence Day on July 4. They are separate occasions with separate sales.' } },
            { '@type': 'Question', name: 'Which categories have the best Independence Day deals?', acceptedAnswer: { '@type': 'Answer', text: 'Mobiles and electronics, home appliances, fashion, and home and furniture are the most common. Beauty, travel, and grocery offers also run across the sale.' } },
            { '@type': 'Question', name: 'How do I know if an Independence Day coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IndependenceDayOffers />
    </>
  );
}
