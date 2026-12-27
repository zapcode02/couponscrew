import type { Metadata } from 'next';
import HoliOffers from './_components/HoliOffers';

export const metadata: Metadata = {
  title: 'Holi Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Holi 2026 offers, deals and coupon codes. Holi is on March 4, 2026. Up to 65% off on fashion, beauty, home and electronics from Amazon, Flipkart, Myntra and Nykaa.',
  keywords: ['holi offers 2026', 'holi deals', 'holi sale 2026', 'holi coupon codes', 'holi discounts india', 'holi festival offers', 'holi shopping deals'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/holi-offers' },
  openGraph: {
    title: 'Holi Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Holi 2026 offers, deals and coupon codes. Holi is on March 4, 2026. Up to 65% off from Amazon, Flipkart, Myntra and Nykaa.',
    url: 'https://www.couponscrew.com/festival-offers/holi-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520141/Holi_wajmif.webp', width: 1200, height: 630, alt: 'Holi Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Holi Offers 2026 — Best Deals, Coupon Codes & Discounts',
    description: 'Find the best Holi 2026 offers, deals and coupon codes. Holi is on March 4, 2026. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520141/Holi_wajmif.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function HoliOffersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/holi-offers#webpage',
        url: 'https://www.couponscrew.com/festival-offers/holi-offers',
        name: 'Holi Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
        description: 'Find the best Holi 2026 offers, deals and coupon codes. Holi is on March 4, 2026.',
        datePublished: '2026-03-04',
        dateModified: '2026-03-04',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/holi-offers#collection',
        name: 'Holi Offers 2026',
        description: 'A curated collection of the best Holi 2026 deals and coupon codes from Amazon, Flipkart, Myntra, Nykaa and Puma.',
        url: 'https://www.couponscrew.com/festival-offers/holi-offers',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/holi-offers#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Holi Offers 2026', item: 'https://www.couponscrew.com/festival-offers/holi-offers' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/holi-offers#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is Holi 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Rangwali Holi is expected on Monday, March 22, 2027, with Holika Dahan on the evening of Sunday, March 21, 2027.' } },
            { '@type': 'Question', name: 'Why do some websites show a different date?', acceptedAnswer: { '@type': 'Answer', text: 'Holi follows the Hindu lunar calendar, and the full moon covers parts of two days in 2027. Panchangs for different cities can place Holika Dahan and Holi a day apart. Check your local panchang for the exact date.' } },
            { '@type': 'Question', name: 'What is the difference between Holika Dahan and Holi?', acceptedAnswer: { '@type': 'Answer', text: 'Holika Dahan is the bonfire held on the evening before Holi. Rangwali Holi, also called Dhulandi, is the next day, when people play with colours.' } },
            { '@type': 'Question', name: 'When do Holi 2027 sales start?', acceptedAnswer: { '@type': 'Answer', text: 'Most offers begin in late February or early March and build through the final week. Travel and delivery offers peak in the days before March 21.' } },
            { '@type': 'Question', name: 'Is Holi a public holiday?', acceptedAnswer: { '@type': 'Answer', text: 'Holi is a public holiday in most Indian states, and Holika Dahan is a regional holiday in some. Check your state\'s holiday list.' } },
            { '@type': 'Question', name: 'Which categories have the best Holi deals?', acceptedAnswer: { '@type': 'Answer', text: 'Colours and festive essentials, sweets and gifting, skin and hair care, food delivery, and travel see the most common offers.' } },
            { '@type': 'Question', name: 'How do I know if a Holi coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HoliOffers />
    </>
  );
}
