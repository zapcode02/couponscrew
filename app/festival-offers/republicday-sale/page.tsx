import type { Metadata } from 'next';
import RepublicDayOffers from './_components/RepublicDayOffers';

export const metadata: Metadata = {
  title: 'Republic Day Sale 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Republic Day sale deals, coupon codes and discounts for 2026. Verified offers on mobiles, electronics, fashion and more from Amazon, Flipkart, Myntra, Nykaa, Puma and 500+ stores.',
  keywords: ['republic day sale 2026', 'republic day offers', 'republic day deals', 'republic day coupon codes', 'republic day discounts', 'january 26 sale', 'republic day shopping'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/republicday-sale' },
  openGraph: {
    title: 'Republic Day Sale 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Republic Day sale deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
    url: 'https://www.couponscrew.com/festival-offers/republicday-sale',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520795/repiblic_Day_obyc7y.webp', width: 1200, height: 630, alt: 'Republic Day Sale 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Republic Day Sale 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Republic Day sale deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ stores.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520795/repiblic_Day_obyc7y.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/republicday-sale#webpage',
      url: 'https://www.couponscrew.com/festival-offers/republicday-sale',
      name: 'Republic Day Sale 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
      description: 'Find the best Republic Day sale deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
      datePublished: '2026-01-26',
      dateModified: '2026-01-26',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/republicday-sale#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/republicday-sale',
      name: 'Republic Day Sale 2026',
      description: 'Verified Republic Day coupon codes and sale offers from top Indian brands.',
      datePublished: '2026-01-26',
      dateModified: '2026-01-26',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/republicday-sale#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: 'Republic Day Sale', item: 'https://www.couponscrew.com/festival-offers/republicday-sale' },
      ],
    },
    
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/republicday-sale#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'When is Republic Day 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Republic Day 2027 is on Tuesday, January 26, 2027. The date is the same every year.' } },
        { '@type': 'Question', name: 'When does the Republic Day 2027 sale start?', acceptedAnswer: { '@type': 'Answer', text: 'Most platforms start their sales in the week before January 26, and some begin earlier with early access. Each store announces its own dates, so check the store page.' } },
        { '@type': 'Question', name: 'Is Republic Day a national holiday?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Republic Day is a national holiday in India, and government offices, schools, and banks are closed. Many stores stay open, and online stores run as normal.' } },
        { '@type': 'Question', name: 'Which categories have the best Republic Day deals?', acceptedAnswer: { '@type': 'Answer', text: 'Mobiles and electronics, home appliances, fashion, and home and furniture are the most common. Beauty, grocery, and travel offers also run across the sale.' } },
        { '@type': 'Question', name: 'Are Republic Day sales the same on every platform?', acceptedAnswer: { '@type': 'Answer', text: 'No. Each platform sets its own dates, discounts, and terms, and bank offers differ between stores. Compare the final price before you buy.' } },
        { '@type': 'Question', name: 'Do Republic Day coupon codes expire?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Many codes are valid for a few days or until stock runs out. Check the validity dates listed with each code before you pay.' } },
        { '@type': 'Question', name: 'How do I know if a Republic Day coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
      ],
    },
  ],
};

export default function RepublicDayPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RepublicDayOffers />
    </>
  );
}
