import type { Metadata } from 'next';
import RamzanOffers from './_components/RamzanOffers';

export const metadata: Metadata = {
  title: 'Ramzan Offers 2026 — Best Eid & Ramadan Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Ramzan and Eid deals, coupon codes and discounts for 2026. Verified festive offers on ethnic wear, food delivery, dry fruits, perfumes and more from Amazon, Flipkart, Myntra, Swiggy and 500+ stores.',
  keywords: ['ramzan offers 2026', 'eid sale 2026', 'ramadan deals', 'ramzan coupon codes', 'eid al-fitr offers', 'ramzan discounts', 'eid shopping deals india'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/ramzan-offers' },
  openGraph: {
    title: 'Ramzan Offers 2026 — Best Eid & Ramadan Deals | CouponsCrew',
    description: 'Find the best Ramzan and Eid deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra, Swiggy and 500+ top stores.',
    url: 'https://www.couponscrew.com/festival-offers/ramzan-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520143/Ramzan_fgof3i.webp', width: 1200, height: 630, alt: 'Ramzan Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ramzan Offers 2026 — Best Eid & Ramadan Deals | CouponsCrew',
    description: 'Find the best Ramzan and Eid deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ stores.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520143/Ramzan_fgof3i.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ramzan-offers#webpage',
      url: 'https://www.couponscrew.com/festival-offers/ramzan-offers',
      name: 'Ramzan Offers 2026 — Best Eid & Ramadan Deals, Coupon Codes & Discounts | CouponsCrew',
      description: 'Find the best Ramzan and Eid deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
      datePublished: '2026-03-21',
      dateModified: '2026-03-21',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ramzan-offers#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/ramzan-offers',
      name: 'Ramzan Offers 2026',
      description: 'Verified Ramzan and Eid coupon codes and festive sale offers from top Indian brands.',
      datePublished: '2026-03-21',
      dateModified: '2026-03-21',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/ramzan-offers#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: 'Ramzan Offers', item: 'https://www.couponscrew.com/festival-offers/ramzan-offers' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ramzan-offers#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'When is Ramzan 2026 in India?', acceptedAnswer: { '@type': 'Answer', text: 'Ramzan 2026 in India is expected to begin on approximately March 1, 2026, and end with Eid al-Fitr around March 31, 2026. The exact dates depend on the sighting of the moon.' } },
        { '@type': 'Question', name: 'What is the difference between Ramzan and Ramadan?', acceptedAnswer: { '@type': 'Answer', text: 'Ramzan and Ramadan are two names for the same holy month. Ramadan is the Arabic name used globally; Ramzan is the Persian/Urdu pronunciation commonly used in India, Pakistan and Bangladesh.' } },
        { '@type': 'Question', name: 'What food is typically ordered during Ramzan Iftar?', acceptedAnswer: { '@type': 'Answer', text: 'During Ramzan Iftar in India, popular food orders include biryani, haleem, kebabs, nihari, korma, sheer khurma, falooda, dates and various fried snacks. Swiggy and Zomato feature special Ramzan menus.' } },
        { '@type': 'Question', name: 'What are the best Eid fashion deals on Myntra?', acceptedAnswer: { '@type': 'Answer', text: 'Myntra runs a dedicated Eid Edit sale with up to 60% off on ethnic wear including kurtas, sherwanis, salwar suits, sarees and lehengas. CouponsCrew lists verified Eid promo codes for extra savings.' } },
        { '@type': 'Question', name: 'Where can I find verified Ramzan coupon codes?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew maintains tested and verified Ramzan and Eid coupon codes for Amazon, Flipkart, Myntra, Nykaa, Swiggy, Zomato and 500+ brands. Check our individual store pages before every Ramzan purchase.' } },
      ],
    },
  ],
};

export default function RamzanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RamzanOffers />
    </>
  );
}
