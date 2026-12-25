import type { Metadata } from 'next';
import UgadiOffers from './_components/UgadiOffers';

export const metadata: Metadata = {
  title: 'Ugadi Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Ugadi deals, coupon codes and discounts for 2026. Verified festive offers on ethnic wear, food, home decor and more from Amazon, Flipkart, Myntra, Nykaa, Zomato and 500+ stores.',
  keywords: ['ugadi offers 2026', 'ugadi sale', 'ugadi festival deals', 'ugadi coupon codes', 'ugadi discounts', 'telugu new year offers', 'kannada new year deals'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/ugadi-offers' },
  openGraph: {
    title: 'Ugadi Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Ugadi deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra, Nykaa and 500+ top stores.',
    url: 'https://www.couponscrew.com/festival-offers/ugadi-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520276/Ugadi_v1jjlz.webp', width: 1200, height: 630, alt: 'Ugadi Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ugadi Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Ugadi deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ stores.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520276/Ugadi_v1jjlz.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ugadi-offers#webpage',
      url: 'https://www.couponscrew.com/festival-offers/ugadi-offers',
      name: 'Ugadi Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
      description: 'Find the best Ugadi deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
      datePublished: '2026-03-19',
      dateModified: '2026-03-19',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ugadi-offers#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/ugadi-offers',
      name: 'Ugadi Offers 2026',
      description: 'Verified Ugadi coupon codes and festive sale offers from top Indian brands.',
      datePublished: '2026-03-19',
      dateModified: '2026-03-19',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/ugadi-offers#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: 'Ugadi Offers', item: 'https://www.couponscrew.com/festival-offers/ugadi-offers' },
      ],
    },
   {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/ugadi-offers#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'When is Ugadi 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Ugadi 2027 is on Wednesday, April 7, 2027. It falls on the first day of the Chaitra month, on Chaitra Shukla Pratipada.' } },
        { '@type': 'Question', name: 'Is Ugadi the same day as Gudi Padwa?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Both festivals fall on the first day of Chaitra, so they are celebrated on the same date, Wednesday, April 7, 2027. Karnataka, Andhra Pradesh, and Telangana call it Ugadi, while Maharashtra and Goa call it Gudi Padwa.' } },
        { '@type': 'Question', name: 'Why does the date change every year?', acceptedAnswer: { '@type': 'Answer', text: 'Ugadi follows the Hindu lunar calendar, so it moves between late March and mid-April on the standard calendar. In 2026 it fell on March 19 or 20, and in 2027 it moves to April 7. Local panchangs can differ slightly, so check the date for your region.' } },
        { '@type': 'Question', name: 'When do Ugadi 2027 sales start?', acceptedAnswer: { '@type': 'Answer', text: 'Most offers begin in mid to late March and build through the days before April 7. Gifting and ethnic wear offers continue for a few days after.' } },
        { '@type': 'Question', name: 'Is Ugadi a public holiday?', acceptedAnswer: { '@type': 'Answer', text: 'It is a regional holiday in states including Andhra Pradesh and Karnataka. It is not a national holiday, so check your state\'s holiday list.' } },
        { '@type': 'Question', name: 'Which categories have the best Ugadi deals?', acceptedAnswer: { '@type': 'Answer', text: 'Ethnic wear, gold and jewellery, sweets and gifting, home and kitchen items, and electronics are among the most common. Decor and pooja items also see offers.' } },
        { '@type': 'Question', name: 'How do I know if an Ugadi coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
      ],
    },
  ],
};

export default function UgadiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <UgadiOffers />
    </>
  );
}
