import type { Metadata } from 'next';
import AmazonPrimeDayOffers from './_components/AmazonPrimeDayOffers';

export const metadata: Metadata = {
  title: 'Amazon Prime Day Offers 2026 — Best Deals, Coupon Codes & Exclusive Discounts | CouponsCrew',
  description: 'Find the best Amazon Prime Day 2026 offers, deals and coupon codes. Up to 70% off on mobiles, electronics, fashion and more. Exclusive Prime Day deals and verified promo codes from CouponsCrew.',
  keywords: ['amazon prime day 2026', 'prime day offers', 'prime day deals india', 'amazon prime day coupon codes', 'prime day sale 2026', 'amazon prime day discounts', 'prime day electronics deals'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers' },
  openGraph: {
    title: 'Amazon Prime Day Offers 2026 — Best Deals, Coupon Codes & Exclusive Discounts',
    description: 'Find the best Amazon Prime Day 2026 offers, deals and coupon codes. Up to 70% off on mobiles, electronics and fashion. Verified promo codes from CouponsCrew.',
    url: 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520025/Amazon_Prime_Day_gfexjo.webp', width: 1200, height: 630, alt: 'Amazon Prime Day Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amazon Prime Day Offers 2026 — Best Deals, Coupon Codes & Exclusive Discounts',
    description: 'Find the best Amazon Prime Day 2026 offers, deals and coupon codes. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520025/Amazon_Prime_Day_gfexjo.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function AmazonPrimeDayOffersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers#webpage',
        url: 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers',
        name: 'Amazon Prime Day Offers 2026 — Best Deals, Coupon Codes & Exclusive Discounts | CouponsCrew',
        description: 'Find the best Amazon Prime Day 2026 offers, deals and coupon codes. Up to 70% off on mobiles, electronics and fashion.',
        datePublished: '2026-07-15',
        dateModified: '2026-07-15',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers#collection',
        name: 'Amazon Prime Day Offers 2026',
        description: 'A curated collection of the best Amazon Prime Day 2026 deals and coupon codes from Amazon, Flipkart, Myntra, boAt and Puma.',
        url: 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Amazon Prime Day Offers 2026', item: 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/amazonprimeday-offers#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is Amazon Prime Day 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon has not announced the dates. In 2026, India\'s Prime Day ran from July 4 to July 6, and the US event ran from June 23 to June 26. Check this page and Amazon\'s announcements for updates.' } },
            { '@type': 'Question', name: 'Do I need a Prime membership for Prime Day?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Prime Day is an event for Prime members. Check Amazon\'s terms for the membership options available in your country.' } },
            { '@type': 'Question', name: 'How long does Prime Day last?', acceptedAnswer: { '@type': 'Answer', text: 'It varies. India\'s 2026 event ran for 72 hours, and the US event in 2026 ran for four days. Amazon announces the length with the dates.' } },
            { '@type': 'Question', name: 'Are Prime Day deals really the cheapest prices of the year?', acceptedAnswer: { '@type': 'Answer', text: 'Not always. Some are, but others match prices from other sales. Compare the price against its usual price and against other stores before buying.' } },
            { '@type': 'Question', name: 'Do bank offers apply during Prime Day?', acceptedAnswer: { '@type': 'Answer', text: 'Amazon commonly partners with banks for extra discounts during the event. Eligible cards, limits, and minimum orders change each year, so check the offer terms at checkout.' } },
            { '@type': 'Question', name: 'Is Prime Day the same in every country?', acceptedAnswer: { '@type': 'Answer', text: 'No. Amazon runs the event in many countries, but dates and offers differ by market. In 2026, some countries held it in June and others, including India, in July.' } },
            { '@type': 'Question', name: 'How do I know if an Amazon coupon on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupons before listing them. A coupon shown as active was working when it was checked. Coupons and deals can end quickly, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AmazonPrimeDayOffers />
    </>
  );
}
