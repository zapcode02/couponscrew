import type { Metadata } from 'next';
import OnamOffers from './_components/OnamOffers';

export const metadata: Metadata = {
  title: 'Onam Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Onam 2026 offers, deals and coupon codes. Onam Thiruvonam is on August 26, 2026. Up to 70% off on electronics, traditional wear and home products from Amazon, Flipkart and Myntra.',
  keywords: ['onam offers 2026', 'onam sale', 'onam deals india', 'onam coupon codes', 'onam shopping 2026', 'amazon onam sale', 'flipkart onam sale', 'onam thiruvonam 2026'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/onam-offers' },
  openGraph: {
    title: 'Onam Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Onam 2026 offers, deals and coupon codes. Onam Thiruvonam is on August 26, 2026. Up to 70% off from Amazon, Flipkart and Myntra.',
    url: 'https://www.couponscrew.com/festival-offers/onam-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520025/Onam_utol17.webp', width: 1200, height: 630, alt: 'Onam Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Onam Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Onam 2026 offers, deals and coupon codes. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520025/Onam_utol17.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function OnamOffersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/onam-offers#webpage',
        url: 'https://www.couponscrew.com/festival-offers/onam-offers',
        name: 'Onam Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
        description: 'Find the best Onam 2026 offers, deals and coupon codes. Onam Thiruvonam is on August 26, 2026.',
        datePublished: '2026-08-26',
        dateModified: '2026-08-26',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/onam-offers#collection',
        name: 'Onam Offers 2026',
        description: 'A curated collection of the best Onam 2026 deals and coupon codes from Amazon, Flipkart, Myntra, Nykaa and Puma.',
        url: 'https://www.couponscrew.com/festival-offers/onam-offers',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/onam-offers#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Onam Offers 2026', item: 'https://www.couponscrew.com/festival-offers/onam-offers' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/onam-offers#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is Onam 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Thiruvonam, the main day of Onam, falls on Sunday, September 12, 2027. The ten-day festival begins with Atham around September 3.' } },
            { '@type': 'Question', name: 'What are Third Onam and Fourth Onam?', acceptedAnswer: { '@type': 'Answer', text: 'They are the days after Thiruvonam. In 2027, Third Onam is on Monday, September 13, and Fourth Onam is on Tuesday, September 14. Both are regional holidays in Kerala.' } },
            { '@type': 'Question', name: 'Why does the date change every year?', acceptedAnswer: { '@type': 'Answer', text: 'Onam follows the Malayalam calendar and the Thiruvonam nakshatra in the month of Chingam, so the date moves between August and September. Some websites list different dates for 2027, so check the official Kerala government holiday notice.' } },
            { '@type': 'Question', name: 'When do Onam 2027 sales start?', acceptedAnswer: { '@type': 'Answer', text: 'Most offers begin in mid or late August and build through the days before Thiruvonam. Many stores keep offers running through the Onam days.' } },
            { '@type': 'Question', name: 'Is Onam a public holiday?', acceptedAnswer: { '@type': 'Answer', text: 'Thiruvonam and the days around it are regional holidays in Kerala. It is not a national holiday, and the exact holidays are announced by the Kerala government.' } },
            { '@type': 'Question', name: 'Which categories have the best Onam deals?', acceptedAnswer: { '@type': 'Answer', text: 'Festive wear, sadya groceries, gold and jewellery, electronics and appliances, and travel are the most common. Home and kitchen items also see offers.' } },
            { '@type': 'Question', name: 'How do I know if an Onam coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <OnamOffers />
    </>
  );
}
