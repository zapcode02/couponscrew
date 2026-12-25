import type { Metadata } from 'next';
import ValentinesDayOffers from './_components/ValentinesDayOffers';

export const metadata: Metadata = {
  title: "Valentine's Day Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew",
  description: "Find the best Valentine's Day deals, coupon codes and discounts for 2026. Verified offers on gifts, jewellery, perfumes, fashion and flowers from Amazon, Flipkart, Myntra, Nykaa, FNP and 500+ stores.",
  keywords: ["valentine's day offers 2026", "valentine's day sale", "valentine's day deals india", "valentine's day coupon codes", "valentine's day discounts", "valentines day gifts india", "february 14 sale"],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/valentines-day-offers' },
  openGraph: {
    title: "Valentine's Day Offers 2026 — Best Deals & Coupon Codes | CouponsCrew",
    description: "Find the best Valentine's Day deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra, Nykaa and 500+ top stores.",
    url: 'https://www.couponscrew.com/festival-offers/valentines-day-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520336/Valentine_s_Day_o83qso.webp', width: 1200, height: 630, alt: "Valentine's Day Offers 2026" }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Valentine's Day Offers 2026 — Best Deals & Coupon Codes | CouponsCrew",
    description: "Find the best Valentine's Day deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ stores.",
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520336/Valentine_s_Day_o83qso.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/valentines-day-offers#webpage',
      url: 'https://www.couponscrew.com/festival-offers/valentines-day-offers',
      name: "Valentine's Day Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew",
      description: "Find the best Valentine's Day deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.",
      datePublished: '2026-02-14',
      dateModified: '2026-02-14',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/valentines-day-offers#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/valentines-day-offers',
      name: "Valentine's Day Offers 2026",
      description: "Verified Valentine's Day coupon codes and sale offers from top Indian brands.",
      datePublished: '2026-02-14',
      dateModified: '2026-02-14',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/valentines-day-offers#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: "Valentine's Day Offers", item: 'https://www.couponscrew.com/festival-offers/valentines-day-offers' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/valentines-day-offers#faqpage',
      mainEntity: [
        { '@type': 'Question', name: "When is Valentine's Day 2027?", acceptedAnswer: { '@type': 'Answer', text: "Valentine's Day 2027 is on Sunday, February 14, 2027. The date is the same every year." } },
        { '@type': 'Question', name: "When does Valentine's Week start in 2027?", acceptedAnswer: { '@type': 'Answer', text: "Valentine's Week begins with Rose Day on Sunday, February 7, 2027, and ends with Valentine's Day on February 14. Each day has its own theme, and many brands tie offers to those themes." } },
        { '@type': 'Question', name: "When do Valentine's Day 2027 sales start?", acceptedAnswer: { '@type': 'Answer', text: "Most sales open in the first week of February, with some early offers appearing in late January. The heaviest promotions run from February 8 to February 14, 2027." } },
        { '@type': 'Question', name: "What are the most popular Valentine's Day gifts?", acceptedAnswer: { '@type': 'Answer', text: "Flowers, chocolates, jewellery, perfume, personalised gifts, and dinner bookings are among the most common choices. Fashion and electronics also see steady demand." } },
        { '@type': 'Question', name: "Is Valentine's Day a public holiday?", acceptedAnswer: { '@type': 'Answer', text: "No. Valentine's Day is not a public holiday in India, the US, the UK, or most other countries. In 2027 it falls on a Sunday." } },
        { '@type': 'Question', name: "Are Valentine's Day coupon codes valid for the whole week?", acceptedAnswer: { '@type': 'Answer', text: "Some codes cover the whole of Valentine's Week and others are limited to one themed day. Check the validity dates listed with each code before checkout." } },
        { '@type': 'Question', name: "How do I know if a Valentine's Day coupon code on CouponsCrew is still valid?", acceptedAnswer: { '@type': 'Answer', text: "CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order." } },
      ],
    },
  ],
};

export default function ValentinesDayPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ValentinesDayOffers />
    </>
  );
}
