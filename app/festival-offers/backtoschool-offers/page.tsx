import type { Metadata } from 'next';
import BackToSchoolOffers from './_components/BackToSchoolOffers';

export const metadata: Metadata = {
  title: 'Back to School Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best Back to School deals, coupon codes and discounts for 2026. Verified offers on school supplies, laptops, stationery, bags, uniforms and more from Amazon, Flipkart, Myntra and 500+ stores.',
  keywords: ['back to school offers 2026', 'back to school sale', 'school supplies deals', 'back to school coupon codes', 'school shopping discounts', 'back to school promo codes'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/backtoschool-offers' },
  openGraph: {
    title: 'Back to School Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Back to School deals, coupon codes and discounts for 2026. Verified offers from Amazon, Flipkart, Myntra and 500+ top stores.',
    url: 'https://www.couponscrew.com/festival-offers/backtoschool-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520209/back_to_school_yruetn.webp', width: 1200, height: 630, alt: 'Back to School Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Back to School Offers 2026 — Best Deals & Coupon Codes | CouponsCrew',
    description: 'Find the best Back to School deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ stores.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520209/back_to_school_yruetn.webp'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  other: { 'geo.region': 'IN', 'geo.placename': 'India' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.couponscrew.com/festival-offers/backtoschool-offers#webpage',
      url: 'https://www.couponscrew.com/festival-offers/backtoschool-offers',
      name: 'Back to School Offers 2026 — Best Deals, Coupon Codes & Discounts | CouponsCrew',
      description: 'Find the best Back to School deals, coupon codes and discounts for 2026 from Amazon, Flipkart, Myntra and 500+ top stores.',
      datePublished: '2026-08-15',
      dateModified: '2026-08-15',
      inLanguage: 'en-IN',
      isPartOf: { '@id': 'https://www.couponscrew.com/#website' },
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.couponscrew.com/festival-offers/backtoschool-offers#collectionpage',
      url: 'https://www.couponscrew.com/festival-offers/backtoschool-offers',
      name: 'Back to School Offers 2026',
      description: 'Verified Back to School coupon codes and sale offers from top Indian and international brands.',
      datePublished: '2026-08-15',
      dateModified: '2026-08-15',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.couponscrew.com/festival-offers/backtoschool-offers#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
        { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
        { '@type': 'ListItem', position: 3, name: 'Back to School Offers', item: 'https://www.couponscrew.com/festival-offers/backtoschool-offers' },
      ],
    },
      {
      '@type': 'FAQPage',
      '@id': 'https://www.couponscrew.com/festival-offers/backtoschool-offers#faqpage',
      mainEntity: [
        { '@type': 'Question', name: 'When do Back to School sales start in 2027?', acceptedAnswer: { '@type': 'Answer', text: 'In India, offers begin around March and April and peak in May and June as schools reopen. In the US and Canada, sales start in late June and July, with the heaviest offers in August 2027.' } },
        { '@type': 'Question', name: 'When do schools reopen in 2027?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the country, state, and board. In India, many schools begin the new session between April and June. In the US and Canada, most schools open in late August or early September. Check your school\'s calendar for the exact date.' } },
        { '@type': 'Question', name: 'What are the best categories to buy during Back to School sales?', acceptedAnswer: { '@type': 'Answer', text: 'Stationery bundles, school bags, shoes, and student laptops all see strong offers. Dorm and home items are often discounted as the term approaches.' } },
        { '@type': 'Question', name: 'Are there tax-free shopping days for Back to School?', acceptedAnswer: { '@type': 'Answer', text: 'Some US states run sales tax holidays on school items, usually in late July or August. Dates and eligible items are set by each state and can change year to year, so check your state\'s official announcement.' } },
        { '@type': 'Question', name: 'Can I use a student discount with a Back to School coupon code?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the store. Some allow both, others do not allow stacking. Read the offer terms before checkout.' } },
        { '@type': 'Question', name: 'Do Back to School coupon codes expire?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Many codes are valid for a few days or until a stated date. Check the validity dates listed with each code before you pay.' } },
        { '@type': 'Question', name: 'How do I know if a Back to School coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
      ],
    },
  ],
};

export default function BackToSchoolPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BackToSchoolOffers />
    </>
  );
}
