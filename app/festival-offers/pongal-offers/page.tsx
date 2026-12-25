import type { Metadata } from 'next';
import PongalOffers from './_components/PongalOffers';

export const metadata: Metadata = {
  title: 'Pongal Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Pongal deals, coupon codes and discounts for 2026. Verified festive offers on ethnic wear, groceries, food delivery and more from Amazon, Flipkart, Myntra, BigBasket, Swiggy and 500+ stores.',
  keywords: ['pongal offers 2026', 'pongal sale', 'pongal festival deals', 'pongal coupon codes', 'pongal discounts', 'thai pongal deals', 'pongal shopping offers'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/pongal-offers' },
  openGraph: {
    title: 'Pongal Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Pongal deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra, BigBasket and 500+ top stores.',
    url: 'https://www.couponscrew.com/festival-offers/pongal-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520210/Pongal_bteo5o.webp', width: 1200, height: 630, alt: 'Pongal Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pongal Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Pongal deals, coupon codes and discounts for 2026 from Amazon, Flipkart, BigBasket and 500+ stores.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520210/Pongal_bteo5o.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/pongal-offers#webpage',
      url: 'https://www.couponscrew.com/festival-offers/pongal-offers',
      name: 'Pongal Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
      description: 'Find the best Pongal deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
      datePublished: '2026-01-14',
      dateModified: '2026-01-14',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/pongal-offers#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/pongal-offers',
      name: 'Pongal Offers 2026',
      description: 'Verified Pongal coupon codes and festive sale offers from top Indian brands.',
      datePublished: '2026-01-14',
      dateModified: '2026-01-14',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/pongal-offers#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: 'Pongal Offers', item: 'https://www.couponscrew.com/festival-offers/pongal-offers' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/pongal-offers#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'When is Pongal 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Thai Pongal 2027 is on Friday, January 15, 2027. The four-day festival runs from Bhogi on January 14 to Kaanum Pongal on January 17, 2027.' } },
        { '@type': 'Question', name: 'Is Pongal the same day as Makar Sankranti?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Thai Pongal falls on the day the Sun enters Makara, which is also Makar Sankranti. The two are observed on the same day in 2027, under different names in different states.' } },
        { '@type': 'Question', name: 'Why is Pongal sometimes on January 14 and sometimes on January 15?', acceptedAnswer: { '@type': 'Answer', text: 'The festival is set by the Sun\'s entry into Capricorn, which falls on January 14 or 15, depending on the year and the time zone. In 2027, the India panchang gives January 15.' } },
        { '@type': 'Question', name: 'When do Pongal 2027 sales start?', acceptedAnswer: { '@type': 'Answer', text: 'Most offers begin in late December or early January and build through the days before January 14. Food, dining, and gifting offers continue during the festival.' } },
        { '@type': 'Question', name: 'Is Pongal a public holiday?', acceptedAnswer: { '@type': 'Answer', text: 'It is a regional holiday in Tamil Nadu and Puducherry, and Pongal-related days are also holidays in some other states. It is not a national holiday, so check your state\'s holiday list.' } },
        { '@type': 'Question', name: 'Which categories have the best Pongal deals?', acceptedAnswer: { '@type': 'Answer', text: 'New clothes, kitchenware and cookware, groceries and gifting, appliances, and travel bookings see the most common offers.' } },
        { '@type': 'Question', name: 'How do I know if a Pongal coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
      ],
    },
  ],
};

export default function PongalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PongalOffers />
    </>
  );
}
